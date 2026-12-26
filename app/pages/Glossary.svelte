<script>
  // The glossary at the end of the 金史: the printed entry, the 1529 reading where it differs, and
  // the Jurchen characters a scholar gives for the word.
  import { SECTIONS, cutAtHead, groupIdentifications, searchGlossary } from '../lib/glossary.js'
  import { codePoint } from '../lib/script.js'
  import { route, setQuery } from '../lib/route.svelte.js'
  import { autofocus, choose, put } from '../lib/ui.svelte.js'
  import { t } from '../lib/i18n.svelte.js'
  import G from '../ui/G.svelte'

  const ARCHIVE = 'https://archive.org/details/Khitan-et-Jurchen-languages'

  let query = $state(route.q)
  let section = $state('')
  let identified = $state(false)
  let failed = $state(false)
  /** @type {import('../lib/glossary.js').GlossaryEntry[] | null} */
  let entries = $state.raw(null)

  fetch('/data/jinshi-glossary.json')
    .then(answer => { if (!answer.ok) throw new Error(String(answer.status)); return answer.json() })
    .then(data => { entries = data }, () => { failed = true })

  const hits = $derived(entries ? searchGlossary(entries, query, section, identified) : [])
  const shown = $derived(SECTIONS.map(name => ({ name, entries: hits.filter(entry => entry.section === name) })).filter(group => group.entries.length))
</script>

<div class="ui-page glossary" data-width="wide">
  <header class="ui-page-head">
    <h1 class="ui-page-title">{t('glossary.title')}</h1>
    <p class="ui-page-intro">{t('glossary.lead')}</p>
  </header>

  <input class="ui-input" type="search" data-primary data-size="lg" value={query} autocomplete="off" spellcheck="false"
    aria-label={t('glossary.label')} placeholder={t('glossary.placeholder')} use:autofocus
    oninput={(/** @type {Event & { currentTarget: HTMLInputElement }} */ event) => { query = event.currentTarget.value; setQuery(query) }} />

  <div class="tools">
    <div class="ui-chip-row" role="group" aria-label={t('glossary.sections')}>
      {#each ['', ...SECTIONS] as name (name)}
        <button type="button" class="ui-chip" aria-pressed={section === name} lang={name ? 'zh-Hant' : undefined} onclick={() => { section = name }}>{name || t('glossary.all')}</button>
      {/each}
    </div>
    <button type="button" class="ui-chip" aria-pressed={identified} onclick={() => { identified = !identified }}>{t('glossary.identified')}</button>
    <span class="ui-count" role="status">{entries ? hits.length : ''}</span>
  </div>

  {#if failed}<p class="ui-empty">{t('app.failed')}</p>
  {:else if entries && !hits.length}<p class="ui-empty">{t('glossary.none')}</p>{/if}

  {#each shown as group (group.name)}
    <section class="group">
      <h2 class="ui-label" lang="zh-Hant">{group.name}</h2>
      <ul class="entries">
        {#each group.entries as entry (entry.n)}
          {@const [before, head, after] = cutAtHead(entry)}
          <li class="entry">
            <div class="said">
              <p class="text" lang="zh-Hant">{before}<b class:first={!before}>{head}</b>{after}{#if entry.note}<span class="note">{entry.note}</span>{/if}</p>
              <p class="ui-hint">
                <span lang="zh-Hant">卷135</span> {t('glossary.leaf', { leaf: entry.leaf })}
                {#each entry.variants as [yuan, other] (yuan)}
                  <span class="variant">{t('glossary.print1529')} <span lang="zh-Hant">{other}</span></span>
                {/each}
              </p>
            </div>
            {#if entry.identifications.length}
              <ul class="identified">
                {#each groupIdentifications(entry) as item (`${item.part}:${item.spelling}`)}
                  <li>
                    <span class="glyphs">
                      {#each [...item.spelling] as char, i (i)}
                          <button type="button" class="glyph" class:open={route.c === char} title={codePoint(char)} onclick={() => choose(char)} ondblclick={() => put(char)}><G {char} /></button>
                        {/each}
                    </span>
                    <ul class="by">
                      {#each item.by as one, i (i)}
                        <li>
                          {#if item.part !== entry.head}<span lang="zh-Hant">{item.part}</span>{/if}
                          {#if one.reading}<span class="reading">{one.reading}</span>{/if}
                          {#if one.gloss}{#if one.source === 'kiyose1977'}<span lang="en">“{one.gloss}”</span>{:else}<span lang="zh-Hant">「{one.gloss}」</span>{/if}{/if}
                          {#if one.uncertain}<span class="uncertain">{t('glossary.uncertain')}</span>{/if}
                          <span class="ui-hint">{t('glossary.cite', { work: t(`glossary.work.${one.source}`), page: one.page })}{#if one.attested}{' · '}<span lang="zh-Hant">{one.attested}</span>{/if}</span>
                        </li>
                      {/each}
                    </ul>
                  </li>
                {/each}
              </ul>
            {/if}
          </li>
        {/each}
      </ul>
    </section>
  {/each}

  <section class="ui-section">
    <h2 class="ui-label">{t('khitan.sources')}</h2>
    <ul class="sources">
      <li><a href="https://commons.wikimedia.org/wiki/File:NTUL-9910005635_%E5%85%83%E8%87%B3%E6%AD%A3%E6%9C%AC%E9%87%91%E5%8F%B2_v.22_no.32.pdf" lang="zh-Hant">『金史』卷135 金國語解，元至正刊本，百衲本影印（國立臺灣大學圖書館）</a></li>
      <li><a href="https://commons.wikimedia.org/wiki/File:CNTS-00068140375_20_%E9%87%91%E5%8F%B2.pdf" lang="zh-Hant">『金史』卷135 金國語解，嘉靖八年（1529）刊本（韓國國立中央圖書館）</a></li>
      <li><a href={ARCHIVE} lang="zh-Hant">道爾吉、和希格《女真譯語研究》，1983</a></li>
      <li><a href={ARCHIVE} lang="zh-Hant">金光平、金啓孮《女真語言文字研究》，1980</a></li>
      <li><a href={ARCHIVE} lang="zh-Hant">金啓孮《女真文辭典》，1984</a></li>
      <li>Kiyose Gisaburo N., <cite>A Study of the Jurchen Language and Script</cite>, 1977</li>
      <li lang="ja">愛新覚羅烏拉熙春『愛新覚羅烏拉熙春女真契丹学研究』松香堂書店，2009（2009a）</li>
      <li lang="ja">愛新覚羅烏拉熙春『明代の女真人―『女真訳語』から『永寧寺記碑』へ―』京都大学学術出版会，2009（2009b）</li>
    </ul>
  </section>
</div>

<style>
  .glossary :global([lang='zh-Hant']){font-family:'Plangothic Jinshi',var(--ui-font-sans)}
  .tools{display:flex;flex-wrap:wrap;align-items:center;gap:var(--ui-space-xs) var(--ui-space-md)}
  .tools .ui-count{margin-inline-start:auto}
  .group{display:grid;gap:var(--ui-space-xs)}
  .entries,.identified,.by,.sources{margin:0;padding:0;list-style:none}
  .entries{border-block-start:1px solid var(--ui-color-border)}
  .entry{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:var(--ui-space-xs) var(--ui-space-xl);padding-block:var(--ui-space-sm);border-block-end:1px solid var(--ui-color-border)}
  .said{display:grid;align-content:start;gap:2px;min-inline-size:0}
  .text{margin:0;font-size:var(--ui-text-md);line-height:1.6;color:var(--ui-color-ink-soft)}
  .text .first{margin-inline-end:.35em}
  .note{margin-inline-start:.7em}
  .text b{font-weight:var(--ui-weight-semibold);color:var(--ui-color-ink)}
  .said .ui-hint{margin:0}
  .variant{margin-inline-start:var(--ui-space-sm)}
  .variant [lang]{color:var(--ui-color-ink)}
  .identified{display:grid;gap:var(--ui-space-xs);min-inline-size:0}
  .identified > li{display:flex;align-items:flex-start;gap:var(--ui-space-sm)}
  .glyphs{flex:none;display:flex;flex-wrap:wrap;min-inline-size:6.5rem;max-inline-size:9rem}
  .glyph{padding:0 2px;border:0;border-radius:var(--ui-radius-sm);background:none;color:inherit;font-size:28px;line-height:1.25;cursor:pointer}
  .glyph:hover,.glyph.open{background:var(--ui-color-surface-hover)}
  .by{display:grid;gap:2px;min-inline-size:0;padding-block-start:var(--ui-space-2xs);font-size:var(--ui-text-sm);line-height:1.5}
  .reading{font-family:var(--ui-font-mono);font-size:var(--ui-text-xs)}
  .uncertain{padding:0 4px;border:1px solid var(--ui-color-border);border-radius:var(--ui-radius-sm);font-size:var(--ui-text-2xs);color:var(--ui-color-ink-muted)}
  .sources{display:grid;gap:var(--ui-space-xs);font-size:var(--ui-text-xs);line-height:1.5;color:var(--ui-color-ink-soft)}
  .sources a{color:inherit;text-underline-offset:2px}
  @media (max-width:1100px){
    .entry{grid-template-columns:minmax(0,1fr)}
  }
</style>
