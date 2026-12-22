<script>
  // What the Jurchen script took from the Khitan large script, as far as a cited source goes: all
  // cited Khitan–Jurchen correspondences from the shared table, Kiyose's nine-character figure,
  // and the four directions his other figure gives.
  import { db } from '../lib/db.svelte.js'
  import { ix, khitanLink, readingOf } from '../lib/index.js'
  import { codePoint } from '../lib/script.js'
  import { choose } from '../lib/ui.svelte.js'
  import { t } from '../lib/i18n.svelte.js'

  const ready = $derived(db.status === 'ready')
  const pairs = $derived(ready ? ix.khitanPairs : [])
  const nine = $derived(pairs.filter(pair => pair.items.some(item => item.work === 'kiyose')))

  const WORKS = /** @type {Record<string, { label: string, url: string }>} */ ({
    kiyose: { label: 'card.origin.cite.kiyose', url: 'https://www.chikyukotobamura.org/muse/wr_easia_9.html' },
    jinjin1980_p57: { label: 'card.origin.cite.jinjin1980_p57', url: 'https://archive.org/download/Khitan-et-Jurchen-languages/%E5%A5%B3%E7%9C%9F%E8%AF%AD%E8%A8%80%E6%96%87%E5%AD%97%E7%A0%94%E7%A9%B6.pdf#page=68' },
    jinjin1980_p58: { label: 'card.origin.cite.jinjin1980_p58', url: 'https://archive.org/download/Khitan-et-Jurchen-languages/%E5%A5%B3%E7%9C%9F%E8%AF%AD%E8%A8%80%E6%96%87%E5%AD%97%E7%A0%94%E7%A9%B6.pdf#page=69' },
  })

  /** The four directions as Kiyose writes them: a stem and a suffix, two characters in all. */
  const DIRECTIONS = [
    { gloss: '東', form: 'jule-ši' },
    { gloss: '西', form: 'fuli-ši' },
    { gloss: '南', form: 'fan-ti' },
    { gloss: '北', form: 'uli-ti' },
  ]
</script>

<article class="ui-page khitan" data-width="wide">
  <header class="ui-page-head">
    <h1 class="ui-page-title">{t('khitan.title')}</h1>
    <p class="ui-page-intro">{t('khitan.lead')}</p>
  </header>

  <section class="ui-section">
    <h2 class="ui-label">{t('khitan.pairsTitle')}</h2>
    <div class="ui-table-wrap"><table class="ui-table pairs-table">
      <thead>
        <tr>
          <th>{t('khitan.gloss')}</th>
          <th>{t('khitan.khitan')}</th>
          <th>{t('khitan.jurchen')}</th>
          <th>{t('khitan.relation')}</th>
        </tr>
      </thead>
      <tbody>
        {#each pairs as pair (`${pair.char}:${pair.pua}`)}
          <tr>
            <th scope="row" class="gloss ui-serif">{pair.gloss}</th>
            <td>
              {#if pair.counterpart}
                <div class="pair-cell">
                  <a class="glyph-link khitan-glyph" href={khitanLink(pair.counterpart, pair.liuWang)} target="_blank" rel="noreferrer" title={`${codePoint(pair.counterpart)}${pair.khitanReading ? ` (${pair.khitanReading})` : ''} · ${t('khitan.onKhitanSite')}`}>
                    {pair.counterpart}
                  </a>
                  <span class="pair-meta">
                    <span class="ui-mono cp">U+{pair.pua}{#if pair.liuWang} · #{pair.liuWang}{/if}</span>
                    {#if pair.khitanReading}<span class="reading-cell">{pair.khitanReading}</span>{/if}
                  </span>
                </div>
              {:else}
                <span class="ui-hint">—</span>
              {/if}
            </td>
            <td>
              <div class="pair-cell">
                <button class="glyph-link jurchen-glyph ui-script" type="button" lang="juc" onclick={() => choose(pair.char)} title={codePoint(pair.char)}>
                  {pair.char}
                </button>
                <span class="pair-meta">
                  <span class="ui-mono cp">{codePoint(pair.char)}</span>
                  <span class="reading-cell">{readingOf(pair.char)}</span>
                </span>
              </div>
            </td>
            <td>
              <ul class="rel-list">
                {#each pair.items as item (`${item.relation}:${item.work}`)}
                  <li>
                    <span class="rel-kind">{t(`khitan.rel.${item.relation}`)}</span>
                    <a href={WORKS[item.work].url}>{t(WORKS[item.work].label)}</a>
                  </li>
                {/each}
              </ul>
            </td>
          </tr>
        {/each}
      </tbody>
    </table></div>
    <p class="ui-hint">
      {t('khitan.readingNote')}
      <a href="https://khitan.mkpo.li/jurchen" target="_blank" rel="noreferrer">{t('khitan.onKhitanSite')} ↗</a>
    </p>
  </section>

  <section class="ui-section">
    <h2 class="ui-label">{t('khitan.nineTitle')}</h2>
    <p class="ui-prose">{t('khitan.nineLead')}</p>

    <figure class="plate">
      <span class="paper">
        <img src="/figures/kiyose-khitan-nine.png" width="1552" height="280" loading="lazy" decoding="async"
          alt={t('khitan.nineAlt')} />
      </span>
      <figcaption>{t('khitan.nineCaption')} <a href="https://www.chikyukotobamura.org/muse/wr_easia_9.html">Kiyose 2022</a></figcaption>
    </figure>

    <ul class="nine">
      {#each nine as item (item.char)}
        <li class="tile">
          <span class="gloss ui-serif" lang="zh-Hant">{item.gloss}</span>
          <button class="tile-btn glyph ui-script" type="button" lang="juc" onclick={() => choose(item.char)} title={codePoint(item.char)}>{item.char}</button>
          <span class="reading">{readingOf(item.char)}</span>
        </li>
      {/each}
    </ul>
  </section>

  <section class="ui-section">
    <h2 class="ui-label">{t('khitan.directionsTitle')}</h2>
    <p class="ui-prose">{t('khitan.directionsLead')}</p>

    <figure class="plate narrow">
      <span class="paper">
        <img src="/figures/kiyose-directions.png" width="728" height="372" loading="lazy" decoding="async"
          alt={t('khitan.directionsAlt')} />
      </span>
      <figcaption>{t('khitan.directionsCaption')} <a href="https://www.chikyukotobamura.org/muse/wr_easia_9.html">Kiyose 2022</a></figcaption>
    </figure>

    <ul class="directions">
      {#each DIRECTIONS as item (item.gloss)}
        <li>
          <span class="gloss ui-serif" lang="zh-Hant">{item.gloss}</span>
          <span class="form">{item.form}</span>
        </li>
      {/each}
    </ul>
    <p class="ui-prose">{t('khitan.directionsNote')}</p>
  </section>

  <section class="ui-section">
    <h2 class="ui-label">{t('khitan.showsTitle')}</h2>
    <p class="ui-prose">{t('khitan.showsKhitan')}</p>
    <p class="ui-prose">{t('khitan.showsDirections')}</p>
  </section>

  <section class="ui-section">
    <h2 class="ui-label">{t('khitan.sources')}</h2>
    <ul class="sources">
      <li><a href="https://www.chikyukotobamura.org/muse/wr_easia_9.html">Kiyose Gizaburō Norifu, 「女真文字」, 地球ことば村, 2022</a></li>
      <li><a href="https://archive.org/details/Khitan-et-Jurchen-languages">Kane, <cite>The Sino-Jurchen Vocabulary of the Bureau of Interpreters</cite>, 1989, pp. 22–23</a></li>
      <li><a href="https://archive.org/download/Khitan-et-Jurchen-languages/%E5%A5%B3%E7%9C%9F%E8%AF%AD%E8%A8%80%E6%96%87%E5%AD%97%E7%A0%94%E7%A9%B6.pdf#page=67">Jin Guangping and Jin Qizong, 《女真語言文字研究》, 1980, pp. 56–58</a></li>
      <li><a href="https://babelstone.co.uk/Khitan/LiuWang2004.html">Liu Fengzhu and Wang Yunlong, 2004, Appendix I (transcribed by Andrew West)</a></li>
    </ul>
  </section>
</article>

<style>
  .khitan{gap:var(--ui-space-2xl)}
  .khitan p{text-wrap:pretty}
  .plate{display:grid;gap:var(--ui-space-xs);margin:0;max-inline-size:100%}
  .plate.narrow{max-inline-size:640px}
  .paper{display:block;padding:var(--ui-space-sm);border:1px solid var(--ui-color-border);border-radius:var(--ui-radius-sm);background:#fff}
  .paper img{display:block;inline-size:100%;block-size:auto}
  .plate figcaption{font-size:var(--ui-text-xs);line-height:1.5;color:var(--ui-color-ink-muted)}
  .plate figcaption a{color:inherit;text-underline-offset:2px}

  .pairs-table{inline-size:100%}
  .pairs-table th,.pairs-table td{vertical-align:middle}
  .pair-cell{display:flex;align-items:center;gap:var(--ui-space-xs)}
  .pair-meta{display:grid;gap:1px}
  .glyph-link{display:inline-flex;align-items:center;justify-content:center;padding:2px 6px;border:0;border-radius:var(--ui-radius-sm);background:none;color:inherit;text-decoration:none;cursor:pointer}
  .glyph-link:hover{background:var(--ui-color-surface-hover)}
  .khitan-glyph{font-family:'BabelStone Khitan Large',serif;font-size:34px;line-height:1.15}
  .jurchen-glyph{font-size:34px;line-height:1.15}
  .cp{font-size:var(--ui-text-2xs);color:var(--ui-color-ink-muted);white-space:nowrap}
  .reading-cell{font-family:var(--ui-font-mono);font-size:var(--ui-text-xs);color:var(--ui-color-ink-soft)}
  .rel-list{display:grid;gap:2px;margin:0;padding:0;list-style:none;font-size:var(--ui-text-xs);line-height:1.45}
  .rel-list li{display:flex;flex-wrap:wrap;gap:var(--ui-space-2xs)}
  .rel-kind{color:var(--ui-color-ink-soft)}
  .rel-list a{color:var(--ui-color-ink-muted);text-underline-offset:2px}

  .nine{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:var(--ui-space-xs);margin:0;padding:0;list-style:none}
  .tile{display:grid;justify-items:center;gap:1px;padding:var(--ui-space-sm) var(--ui-space-3xs);border:1px solid var(--ui-color-border);border-radius:var(--ui-radius-sm);background:var(--ui-color-surface)}
  .gloss{font-size:var(--ui-text-xs);color:var(--ui-color-ink-soft)}
  .tile-btn{padding:0 4px;border:0;border-radius:var(--ui-radius-sm);background:none;color:inherit;cursor:pointer}
  .tile-btn:hover{background:var(--ui-color-surface-hover)}
  .tile .glyph{font-size:40px;line-height:1.15}
  .reading{font-family:var(--ui-font-mono);font-size:10px;line-height:1.3;color:var(--ui-color-ink-muted);white-space:nowrap}

  .directions{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--ui-space-xs);margin:0;padding:0;list-style:none;max-inline-size:640px}
  .directions li{display:flex;align-items:baseline;gap:var(--ui-space-2xs);padding-block:var(--ui-space-2xs);border-block-start:1px solid var(--ui-color-border)}
  .directions .form{font-family:var(--ui-font-mono);font-size:var(--ui-text-xs)}

  .sources{display:grid;gap:var(--ui-space-xs);margin:0;padding:0;list-style:none;font-size:var(--ui-text-xs);line-height:1.5;color:var(--ui-color-ink-soft)}
  .sources a{color:inherit;text-underline-offset:2px}
  .ui-hint a{color:inherit;text-underline-offset:2px}

  @media (max-width:900px){
    .nine{grid-template-columns:repeat(3,minmax(0,1fr))}
    .directions{grid-template-columns:repeat(2,minmax(0,1fr))}
  }
</style>
