// The glossary at the end of the 金史: what the book says, and who ties a word to Jurchen script.
import { foldQuery, foldReading } from './reading.js'

/** @typedef {{ part: string, spelling?: string, reading?: string, gloss?: string, attested?: string, source: string, page: string, uncertain?: boolean }} Identification */
/** @typedef {{ n: number, section: string, leaf: string, head: string, text: string, note?: string, variants: [string, string][], identifications: Identification[] }} GlossaryEntry */

export const SECTIONS = ['官稱', '人事', '物象', '物類', '姓氏']

/** The entry's text cut at its headword, to set that apart. @param {GlossaryEntry} entry */
export function cutAtHead({ head, text }) {
  const at = text.indexOf(head)
  return [text.slice(0, at), head, text.slice(at + head.length)]
}

/** Letters as they are typed: no star, no length mark. @param {string} text */
const plain = text => text.normalize('NFC').replace(/[ūü]/g, 'u').replaceAll('*', '')

/** A source writes j for /j/, so a typed j or y finds it. @param {string} reading @param {string} folded */
const readsAs = (reading, folded) => foldQuery(plain(reading)).includes(folded) || foldReading(plain(reading)).includes(folded)

/** @param {GlossaryEntry[]} entries @param {string} query @param {string} [section] @param {boolean} [identified] */
export function searchGlossary(entries, query, section = '', identified = false) {
  const q = query.trim()
  const folded = /[a-zà-ʯ]/i.test(q) ? foldQuery(plain(q)) : ''
  return entries.filter(entry => (!section || entry.section === section) && (!identified || entry.identifications.length)
    && (!q || entry.text.includes(q) || entry.note?.includes(q) || entry.variants.some(([, other]) => other.includes(q))
      || entry.identifications.some(item => item.spelling?.includes(q) || item.gloss?.includes(q) || (folded && item.reading && readsAs(item.reading, folded)))))
}

/** The identifications of an entry, with those that give one word the same spelling together. @param {GlossaryEntry} entry */
export function groupIdentifications(entry) {
  /** @type {{ part: string, spelling: string, by: Identification[] }[]} */
  const groups = []
  for (const item of entry.identifications) {
    const group = groups.find(g => g.part === item.part && g.spelling === (item.spelling ?? ''))
    if (group) group.by.push(item)
    else groups.push({ part: item.part, spelling: item.spelling ?? '', by: [item] })
  }
  return groups
}
