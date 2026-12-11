<script>
  import { route, go } from '../lib/route.svelte.js'
  import { t } from '../lib/i18n.svelte.js'

  /** @param {MouseEvent} event */
  function home(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
    event.preventDefault()
    go('')
  }
</script>

<article class="ui-page not-found" data-width="narrow">
  <header class="ui-page-head">
    <p class="ui-label">404</p>
    <h1 class="ui-page-title">{t('notFound.title')}</h1>
    <p class="ui-page-intro">{t('notFound.body')}</p>
  </header>
  <p class="path"><code>{route.path}</code></p>
  <p class="actions">
    <a href="/" class="ui-button" data-variant="primary" onclick={home}>{t('notFound.home')}</a>
  </p>
</article>

<style>
  .not-found { gap: var(--ui-space-lg); }
  .path { margin: 0; font-family: var(--ui-font-mono); font-size: var(--ui-text-sm); color: var(--ui-color-ink-soft); word-break: break-all; }
  .actions { margin: var(--ui-space-sm) 0 0; }
  .actions a { text-decoration: none; }
</style>
