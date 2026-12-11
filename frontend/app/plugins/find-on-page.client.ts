// When a page opens from a search result (?find=term&in=heading), scroll to
// the first match under that heading and highlight every match on the page.
// Uses the CSS Custom Highlight API, so the page's own markup is never
// touched; a browser without it still scrolls to the match.

const ALL = 'site-search'
const CURRENT = 'site-search-current'

function textNodes(root: Element): Text[] {
  // Only what the page itself hides counts: an open dialog marks the whole
  // page aria-hidden from outside it, and that isn't the page's content.
  const hidden = (n: Node) => {
    const el = n.parentElement?.closest('svg, script, style, [aria-hidden="true"]')
    return !!el && root.contains(el)
  }
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (hidden(n) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  })
  const out: Text[] = []
  for (let n = walker.nextNode(); n; n = walker.nextNode()) out.push(n as Text)
  return out
}

function clearHighlights() {
  if ('highlights' in CSS) {
    CSS.highlights.delete(ALL)
    CSS.highlights.delete(CURRENT)
  }
}

function findOnPage(term: string, under?: string) {
  const main = document.querySelector('main')
  const words = normalizeForSearch(term).split(/\s+/).filter(Boolean)
  if (!main || !words.length) return

  const ranges: Range[] = []
  for (const node of textNodes(main)) {
    const norm = normalizeForSearch(node.data)
    for (const w of words) {
      for (const i of wordStarts(norm, w)) {
        const r = document.createRange()
        r.setStart(node, i)
        r.setEnd(node, i + w.length)
        ranges.push(r)
      }
    }
  }
  if (!ranges.length) return
  ranges.sort((a, b) => a.compareBoundaryPoints(Range.START_TO_START, b))

  const heading = under
    ? Array.from(main.querySelectorAll('h1, h2, h3')).find((h) => h.textContent?.replace(/\s+/g, ' ').trim() === under)
    : undefined
  // The first match in that heading's own region (as search split the page), else the first after it.
  const region = heading && sectionRegion(heading, main)
  const target =
    (region && ranges.find((r) => region.contains(r.startContainer))) ||
    (heading && ranges.find((r) => heading.compareDocumentPosition(r.startContainer) & Node.DOCUMENT_POSITION_FOLLOWING)) ||
    ranges[0]!

  if ('highlights' in CSS) {
    CSS.highlights.set(ALL, new Highlight(...ranges))
    CSS.highlights.set(CURRENT, new Highlight(target))
  }
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.startContainer.parentElement?.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' })
}

export default defineNuxtPlugin((nuxtApp) => {
  const router = useRouter()
  let run = 0

  const apply = () => {
    clearHighlights()
    const mine = ++run
    const { find, in: under } = router.currentRoute.value.query
    if (typeof find !== 'string' || !find.trim()) return
    // Wait for the search dialog to finish closing (it locks scrolling while
    // open), and give up if the reader has already moved on.
    let tries = 40
    const attempt = () => {
      if (mine !== run) return
      if (document.querySelector('[role="dialog"]') && tries-- > 0) return void setTimeout(attempt, 50)
      findOnPage(find, typeof under === 'string' ? under : undefined)
    }
    setTimeout(attempt, 80)
  }

  nuxtApp.hook('page:start', () => {
    run++
    clearHighlights()
  })
  nuxtApp.hook('page:finish', apply)
  // A result on the page already open changes only the query, so no new page renders.
  router.afterEach((to, from) => {
    if (to.path === from.path && to.fullPath !== from.fullPath) nextTick(apply)
  })
})
