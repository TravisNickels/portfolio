// Site search reads the site's own pages, so whatever a page says can be
// found and there is no second copy of the words to keep in step. The first
// time someone opens search, every page reachable from the home page is
// fetched once, and each one is split into sections at its headings.

export interface SearchSection {
  page: string
  path: string
  heading: string
  /** True for the part above the page's first section heading. */
  top: boolean
  text: string
  /** Heading and text together, lower-cased and without accents, for matching. */
  norm: string
}

export interface SnippetPart {
  text: string
  hit: boolean
}

export interface SearchHit {
  heading: string
  top: boolean
  parts: SnippetPart[]
}

export interface SearchPage {
  path: string
  title: string
  mentions: number
  hits: SearchHit[]
}

const MAX_PAGES = 60
const HITS_PER_PAGE = 4
const SKIP = new Set(['SCRIPT', 'STYLE', 'SVG', 'svg', 'NOSCRIPT', 'TEMPLATE', 'BUTTON'])
const BLOCK = /^(P|LI|DIV|DT|DD|H[4-6]|TD|TH|FIGCAPTION|BLOCKQUOTE|SECTION|ARTICLE|UL|OL|DL|TR)$/

/**
 * Lower-case and strip accents ("Éxito" finds "exito"), one character at a
 * time and keeping each one's length, so positions in the result line up with
 * the original text. Only combining marks are stripped: punctuation the
 * Unicode tables also call diacritic, such as "·", stays.
 */
export function normalizeForSearch(s: string): string {
  let out = ''
  for (const ch of s) {
    const folded = ch.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    const lower = ch.toLowerCase()
    out += folded.length === ch.length ? folded : lower.length === ch.length ? lower : ch
  }
  return out
}

const WORD_CHAR = /[\p{L}\p{N}]/u

/**
 * Where a search word occurs in already-normalized text, counting only matches
 * at the start of a word: "ai" finds "AI" and "AI-assisted" but not "email",
 * and "test" still finds "testing". A word that starts with a symbol (".net")
 * matches anywhere, so it still finds "VB.NET".
 */
export function wordStarts(hay: string, word: string): number[] {
  const out: number[] = []
  const anywhere = !WORD_CHAR.test(word.charAt(0))
  for (let i = hay.indexOf(word); i !== -1; i = hay.indexOf(word, i + 1)) {
    if (anywhere || i === 0 || !WORD_CHAR.test(hay.charAt(i - 1))) out.push(i)
  }
  return out
}

const clean = (s: string | null | undefined) => (s ?? '').replace(/\s+/g, ' ').trim()

/** The app path a link points at, or null if it leaves the site or isn't a page. */
function toPagePath(href: string | null, root: string, origin: string): string | null {
  if (!href || href.startsWith('#') || /^(mailto|tel):/i.test(href)) return null
  let url: URL
  try {
    url = new URL(href, origin + root + '/')
  } catch {
    return null
  }
  if (url.origin !== origin) return null
  let path = url.pathname
  if (root && !path.startsWith(root + '/') && path !== root) return null
  path = path.slice(root.length) || '/'
  if (/\.[a-z0-9]+$/i.test(path)) return null
  return path.length > 1 ? path.replace(/\/$/, '') : '/'
}

/** The part of a page a heading heads: the largest element around it that holds no other heading. */
export function sectionRegion(heading: Element, main: Element): Element {
  let region = heading
  while (region.parentElement && region.parentElement !== main && region.parentElement.querySelectorAll('h1, h2, h3').length === 1) {
    region = region.parentElement
  }
  return region
}

// Marks where one line of the page ends, so a snippet can show separate lines apart.
const LINE = '\u001F'

/**
 * A page's sections: one for its title and one for each h2 and h3. Each heading
 * gets its whole region, so a label above a title (a project's kind) belongs to
 * that title, not to the section before it.
 */
function sectionsOf(doc: Document, path: string): SearchSection[] {
  const main = doc.querySelector('main')
  const h1 = main?.querySelector('h1')
  if (!main || !h1) return []
  // The home page's heading is a name, so it's listed by what it is.
  const page = path === '/' ? 'Home' : clean(h1.textContent)
  const regions = new Map<Element, Element>()
  for (const h of Array.from(main.querySelectorAll('h1, h2, h3'))) regions.set(sectionRegion(h, main), h)

  const out: SearchSection[] = []
  let current: Element | null = null
  let seenTitle = false
  let buf: string[] = []

  const flush = () => {
    const text = buf.join('').split(LINE).map(clean).filter(Boolean).join(' · ')
    if (current && text) {
      const heading = clean(current.textContent)
      out.push({ page, path, heading, top: current === h1, text, norm: normalizeForSearch(heading + ' ' + text) })
    }
    buf = []
  }
  const enter = (h: Element) => {
    if (h === current) return
    flush()
    current = h
  }

  const walk = (el: Element) => {
    for (const node of Array.from(el.childNodes)) {
      if (node.nodeType === 3) {
        if (current) buf.push(node.textContent ?? '')
        continue
      }
      if (node.nodeType !== 1) continue
      const e = node as Element
      if (SKIP.has(e.tagName) || e.getAttribute('aria-hidden') === 'true') continue
      // Above the title, a link is the way back ("All projects"), not the page's content.
      if (!seenTitle && e.tagName === 'A') continue
      const heads = regions.get(e)
      if (heads && (heads === h1 || seenTitle)) enter(heads)
      if (/^H[1-3]$/.test(e.tagName)) {
        if (e === h1) seenTitle = true
        if (seenTitle) enter(e)
        buf.push(LINE)
        continue
      }
      const block = BLOCK.test(e.tagName)
      if (block) buf.push(LINE)
      walk(e)
      if (block) buf.push(LINE)
    }
  }

  walk(main)
  flush()
  return out
}

/** Fetch every page reachable from the home page and split each into sections. */
export async function buildSiteIndex(baseURL: string): Promise<SearchSection[]> {
  const root = baseURL.replace(/\/$/, '')
  const origin = window.location.origin
  const queued = new Set<string>(['/'])
  const done = new Set<string>()
  const sections: SearchSection[] = []
  let queue = ['/']

  const read = async (path: string) => {
    const res = await fetch(root + path, { headers: { accept: 'text/html' } }).catch(() => null)
    if (!res?.ok || !res.headers.get('content-type')?.includes('text/html')) return null
    // A redirect (an old address, or a folder's missing slash) lands on its real path.
    const finalPath = toPagePath(res.url, root, origin) ?? path
    return { finalPath, doc: new DOMParser().parseFromString(await res.text(), 'text/html') }
  }

  while (queue.length && done.size < MAX_PAGES) {
    // Each round's pages load together, then are taken in link order, so results
    // with the same number of mentions always list in the same order.
    const pages = await Promise.all(queue.map(read))
    queue = []
    for (const page of pages) {
      if (!page || done.has(page.finalPath)) continue
      done.add(page.finalPath)
      sections.push(...sectionsOf(page.doc, page.finalPath))
      for (const a of Array.from(page.doc.querySelectorAll('a[href]'))) {
        const next = toPagePath(a.getAttribute('href'), root, origin)
        if (next && !queued.has(next)) {
          queued.add(next)
          queue.push(next)
        }
      }
    }
  }
  return sections
}

/** A short piece of the text around the first match, with every match marked. */
function snippet(text: string, words: string[]): SnippetPart[] {
  const norm = normalizeForSearch(text)
  const first = Math.min(...words.flatMap((w) => wordStarts(norm, w).slice(0, 1)))
  if (!Number.isFinite(first)) return [{ text: text.length > 160 ? text.slice(0, 160).replace(/\s+\S*$/, '') + '…' : text, hit: false }]
  let start = Math.max(0, first - 60)
  let end = Math.min(text.length, first + 110)
  if (start > 0) start = text.indexOf(' ', start) + 1 || start
  if (end < text.length) end = text.lastIndexOf(' ', end) > first ? text.lastIndexOf(' ', end) : end
  const slice = text.slice(start, end)
  const sliceNorm = norm.slice(start, end)

  const marks: [number, number][] = []
  for (const w of words) {
    for (const i of wordStarts(sliceNorm, w)) marks.push([i, i + w.length])
  }
  marks.sort((a, b) => a[0] - b[0])
  const parts: SnippetPart[] = []
  let at = 0
  for (const [s, e] of marks) {
    if (s < at) continue
    if (s > at) parts.push({ text: slice.slice(at, s), hit: false })
    parts.push({ text: slice.slice(s, e), hit: true })
    at = e
  }
  if (at < slice.length) parts.push({ text: slice.slice(at), hit: false })
  if (start > 0) parts.unshift({ text: '…', hit: false })
  if (end < text.length) parts.push({ text: '…', hit: false })
  return parts
}

/** Every page that mentions all the words, most mentions first, each with its matching sections. */
export function searchSite(sections: SearchSection[], query: string): SearchPage[] {
  const words = normalizeForSearch(query).split(/\s+/).filter(Boolean)
  const phrase = words.join(' ')
  if (!words.length || words.join('').length < 2) return []
  const pages = new Map<string, SearchPage>()
  for (const s of sections) {
    if (!words.every((w) => wordStarts(s.norm, w).length)) continue
    const page = pages.get(s.path) ?? { path: s.path, title: s.page, mentions: 0, hits: [] }
    // The whole phrase where it appears; otherwise how often every word shows up together.
    page.mentions += wordStarts(s.norm, phrase).length || Math.min(...words.map((w) => wordStarts(s.norm, w).length))
    const inText = words.some((w) => wordStarts(normalizeForSearch(s.text), w).length)
    page.hits.push({ heading: s.heading, top: s.top, parts: snippet(inText ? s.text : s.heading, words) })
    pages.set(s.path, page)
  }
  return [...pages.values()].map((p) => ({ ...p, hits: p.hits.slice(0, HITS_PER_PAGE) })).sort((a, b) => b.mentions - a.mentions)
}
