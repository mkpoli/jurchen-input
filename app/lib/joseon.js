// Jurchen lexical records in 《龍飛御天歌》 (1447) and 《朝鮮王朝實錄》, with cross-references to
// attested Jurchen script characters in Unicode 18.0.
import { foldQuery, foldReading } from './reading.js'

/** @typedef {{ part: string, spelling?: string, reading?: string, gloss?: string, attested?: string, source: string, page: string, uncertain?: boolean }} JoseonIdentification */
/** @typedef {{ n: number, source: 'yongbieocheonga' | 'sillok', citation: string, category: string, head: string, hangul?: string, zhAlt?: string, text: string, note?: string, identifications: JoseonIdentification[] }} JoseonEntry */

export const JOSEON_SOURCES = /** @type {const} */ (['yongbieocheonga', 'sillok'])
export const JOSEON_CATEGORIES = /** @type {const} */ (['lexical', 'toponym', 'title_clan', 'person'])

/** The entry's text cut at its headword, to set that apart. @param {JoseonEntry} entry */
export function cutAtHead({ head, text }) {
  const at = text.indexOf(head)
  return [text.slice(0, at), head, text.slice(at + head.length)]
}

/** Letters as they are typed: no star, no length mark. @param {string} text */
const plain = text => text.normalize('NFC').replace(/[ūü]/g, 'u').replaceAll('*', '')

/** A source writes j for /j/, so a typed j or y finds it. @param {string} reading @param {string} folded */
const readsAs = (reading, folded) => foldQuery(plain(reading)).includes(folded) || foldReading(plain(reading)).includes(folded)

/** Strip Middle Korean tone marks and fold old final ᇰ (U+11F0) to modern ᆼ (U+11BC) for Hangul search. @param {string} text */
const normalizeHangul = text => text.normalize('NFD').replace(/[\u302E\u302F]/g, '').replaceAll('\u11F0', '\u11BC').normalize('NFC')

/** @param {JoseonEntry[]} entries @param {string} query @param {string} [source] @param {string} [category] @param {boolean} [identified] */
export function searchJoseon(entries, query, source = '', category = '', identified = false) {
  const q = query.trim()
  const qHangul = normalizeHangul(q)
  const folded = /[a-zà-ʯ]/i.test(q) ? foldQuery(plain(q)) : ''
  return entries.filter(entry =>
    (!source || entry.source === source)
    && (!category || entry.category === category)
    && (!identified || entry.identifications.length > 0)
    && (!q
      || entry.head.includes(q)
      || entry.text.includes(q)
      || entry.citation.includes(q)
      || entry.zhAlt?.includes(q)
      || entry.note?.includes(q)
      || (entry.hangul && (entry.hangul.includes(q) || normalizeHangul(entry.hangul).includes(qHangul)))
      || entry.identifications.some(item =>
        item.spelling?.includes(q)
        || item.gloss?.includes(q)
        || (folded && item.reading && readsAs(item.reading, folded)))))
}

/** The identifications of an entry, grouping those with the same part and Jurchen spelling. @param {JoseonEntry} entry */
export function groupJoseonIdentifications(entry) {
  /** @type {{ part: string, spelling: string, by: JoseonIdentification[] }[]} */
  const groups = []
  for (const item of entry.identifications) {
    const group = groups.find(g => g.part === item.part && g.spelling === (item.spelling ?? ''))
    if (group) group.by.push(item)
    else groups.push({ part: item.part, spelling: item.spelling ?? '', by: [item] })
  }
  return groups
}
