<script>
  // Jurchen lexical records, toponyms, and titles preserved in 《龍飛御天歌》 (1447) and
  // 《朝鮮王朝實錄》, cross-referenced with attested Jurchen characters in Unicode 18.0.
  import { JOSEON_CATEGORIES, JOSEON_SOURCES, cutAtHead, groupJoseonIdentifications, searchJoseon } from '../lib/joseon.js'
  import { codePoint } from '../lib/script.js'
  import { route, setQuery } from '../lib/route.svelte.js'
  import { autofocus, choose, put } from '../lib/ui.svelte.js'
  import { t } from '../lib/i18n.svelte.js'
  import G from '../ui/G.svelte'

  const ARCHIVE = 'https://archive.org/details/Khitan-et-Jurchen-languages'

  let query = $state(route.q)
  let source = $state('')
  let category = $state('')
  let identified = $state(false)
  let failed = $state(false)
  /** @type {import('../lib/joseon.js').JoseonEntry[] | null} */
  let entries = $state.raw(null)

  fetch('/data/joseon-records.json')
    .then(answer => { if (!answer.ok) throw new Error(String(answer.status)); return answer.json() })
    .then(data => { entries = data }, () => { failed = true })

  const hits = $derived(entries ? searchJoseon(entries, query, source, category, identified) : [])
  const shown = $derived(
    JOSEON_SOURCES
      .map(id => ({ id, entries: hits.filter(entry => entry.source === id) }))
      .filter(group => group.entries.length),
  )
</script>

<div class="ui-page joseon" data-width="wide">
  <header class="ui-page-head">
    <h1 class="ui-page-title">{t('joseon.title')}</h1>
    <p class="ui-page-intro">{t('joseon.lead')}</p>
  </header>

  <input class="ui-input" type="search" data-primary data-size="lg" value={query} autocomplete="off" spellcheck="false"
    aria-label={t('joseon.label')} placeholder={t('joseon.placeholder')} use:autofocus
    oninput={(/** @type {Event & { currentTarget: HTMLInputElement }} */ event) => { query = event.currentTarget.value; setQuery(query) }} />

  <div class="tools">
    <div class="ui-chip-row" role="group" aria-label={t('joseon.sources')}>
      <button type="button" class="ui-chip" aria-pressed={source === ''} onclick={() => { source = '' }}>{t('joseon.all')}</button>
      {#each JOSEON_SOURCES as id (id)}
        <button type="button" class="ui-chip" aria-pressed={source === id} onclick={() => { source = id }}>{t(`joseon.source.${id}`)}</button>
      {/each}
    </div>
    <div class="ui-chip-row" role="group" aria-label={t('joseon.categories')}>
      <button type="button" class="ui-chip" aria-pressed={category === ''} onclick={() => { category = '' }}>{t('joseon.all')}</button>
      {#each JOSEON_CATEGORIES as name (name)}
        <button type="button" class="ui-chip" aria-pressed={category === name} onclick={() => { category = name }}>{t(`joseon.cat.${name}`)}</button>
      {/each}
    </div>
    <button type="button" class="ui-chip" aria-pressed={identified} onclick={() => { identified = !identified }}>{t('joseon.identified')}</button>
    <span class="ui-count" role="status">{entries ? hits.length : ''}</span>
  </div>

  {#if failed}<p class="ui-empty">{t('app.failed')}</p>
  {:else if entries && !hits.length}<p class="ui-empty">{t('joseon.none')}</p>{/if}

  {#each shown as group (group.id)}
    <section class="group">
      <h2 class="ui-label">{t(`joseon.source.${group.id}`)}</h2>
      <ul class="entries">
        {#each group.entries as entry (entry.n)}
          {@const [before, head, after] = cutAtHead(entry)}
          <li class="entry">
            <div class="said">
              <p class="text" lang="zh-Hant">{before}<b class:first={!before}>{head}</b>{after}{#if entry.hangul}<span class="hangul" lang="ko">{entry.hangul}</span>{/if}</p>
              <p class="ui-hint">
                <span lang="zh-Hant">{entry.citation}</span>
                <span class="cat">{t(`joseon.cat.${entry.category}`)}</span>
                {#if entry.zhAlt}<span class="zh-alt">{t('joseon.zhAlt')} <span lang="zh-Hant">{entry.zhAlt}</span></span>{/if}
                {#if entry.note}<span class="note" lang="zh-Hant">{entry.note}</span>{/if}
              </p>
            </div>
            {#if entry.identifications.length}
              <ul class="identified">
                {#each groupJoseonIdentifications(entry) as item (`${item.part}:${item.spelling}`)}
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
                          {#if one.gloss}<span lang="zh-Hant">「{one.gloss}」</span>{/if}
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
      <li><a href="https://zh.wikisource.org/wiki/%E9%BE%8D%E9%A3%9B%E5%BE%A1%E5%A4%A9%E6%AD%8C/%E5%8D%B7%E7%AC%AC%E4%B8%80" lang="zh-Hant">『龍飛御天歌』卷第一（1447年刊，附訓民正音注音與漢文注釋，維基文庫）</a></li>
      <li><a href="https://zh.wikisource.org/wiki/%E6%9C%9D%E9%AE%AE%E7%8E%8B%E6%9C%9D%E5%AF%A6%E9%8C%84" lang="zh-Hant">『朝鮮王朝實錄』（太祖實錄總序・四年、世宗實錄地理志・咸吉道、世祖・成宗・燕山君・中宗・宣祖實錄，維基文庫／國史編纂委員會本）</a></li>
      <li><a href="https://www.unicode.org/Public/18.0.0/ucd/JurchenSources.txt">Unicode 18.0 JurchenSources.txt</a></li>
      <li><a href={ARCHIVE} lang="zh-Hant">金啓孮《女真文辭典》，1984</a></li>
      <li lang="ja">愛新覚羅烏拉熙春『明代の女真人―『女真訳語』から『永寧寺記碑』へ―』京都大学学術出版会，2009（2009b）</li>
    </ul>
  </section>
</div>

<style>
  .tools{display:flex;flex-wrap:wrap;align-items:center;gap:var(--ui-space-xs) var(--ui-space-md)}
  .tools .ui-count{margin-inline-start:auto}
  .group{display:grid;gap:var(--ui-space-xs)}
  .entries,.identified,.by,.sources{margin:0;padding:0;list-style:none}
  .entries{border-block-start:1px solid var(--ui-color-border)}
  .entry{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:var(--ui-space-xs) var(--ui-space-xl);padding-block:var(--ui-space-sm);border-block-end:1px solid var(--ui-color-border)}
  .said{display:grid;align-content:start;gap:2px;min-inline-size:0}
  .text{margin:0;font-size:var(--ui-text-md);line-height:1.6;color:var(--ui-color-ink-soft)}
  .text .first{margin-inline-end:.2em}
  .text b{font-weight:var(--ui-weight-semibold);color:var(--ui-color-ink)}
  .hangul{display:inline-block;white-space:nowrap;margin-inline-start:.5em;padding:0 5px;border:1px solid var(--ui-color-border);border-radius:var(--ui-radius-sm);font-size:var(--ui-text-sm);color:var(--ui-color-ink)}
  .said .ui-hint{margin:0;display:flex;flex-wrap:wrap;gap:0 var(--ui-space-sm)}
  .cat{color:var(--ui-color-ink-muted)}
  .zh-alt [lang]{color:var(--ui-color-ink)}
  .note{color:var(--ui-color-ink-soft)}
  .identified{display:grid;gap:var(--ui-space-xs);min-inline-size:0}
  .identified > li{display:flex;align-items:flex-start;gap:var(--ui-space-sm)}
  .glyphs{flex:none;display:flex;flex-wrap:wrap;min-inline-size:4.5rem;max-inline-size:9rem}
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
