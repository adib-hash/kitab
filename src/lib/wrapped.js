// Builds the slides of a year's Wrapped from the library. Pure: no fetching and
// no React. Each slide only appears when the year's books support what it says.
import { isYearTag } from './utils'
import { BOOK_FACTS, YEAR_PICKS, factKey } from './wrappedFacts'

export const FIRST_WRAPPED_YEAR = 2026
const MIN_BOOKS = 10
const LONG = 400   // pages
const SHORT = 300

const finishedYear = b => (b.date_finished ? parseInt(b.date_finished.slice(0, 4), 10) : null)
const finishedMonth = b => parseInt(b.date_finished.slice(5, 7), 10)
const stars = b => (b.rating == null ? null : parseFloat(b.rating))
const sum = (xs, f = x => x) => xs.reduce((t, x) => t + f(x), 0)
const mean = xs => (xs.length ? sum(xs) / xs.length : null)
const avgStars = books => mean(books.map(stars).filter(r => r != null))
const pagesOf = books => sum(books, b => b.page_count || 0)
const byline = author => String(author || '').replace(/\s+/g, ' ').trim()
const authorKey = author => byline(author).toLowerCase().replace(/[^\p{L}]/gu, '')
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']
export const inWords = n => WORDS[n] ?? String(n)
const cap = s => s.charAt(0).toUpperCase() + s.slice(1)
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export const facts = book => BOOK_FACTS[factKey(book.title)] || {}
export const shortTitle = book => facts(book).short || book.title.split(/[:(]/)[0].trim()

const FALLBACK_SPINES = [['#0F766E', '#FFFFFF'], ['#B45309', '#FFFFFF'], ['#A63A2B', '#FFFFFF'], ['#134E4A', '#FFFFFF'], ['#DCC9AC', '#1C1917'], ['#1D4E89', '#FFFFFF']]
const hash = s => [...String(s)].reduce((h, c) => (h * 31 + c.codePointAt(0)) >>> 0, 7)
const spineOf = book => facts(book).spine || FALLBACK_SPINES[hash(book.title) % FALLBACK_SPINES.length]

/** Books finished in a year, in the order they were finished. */
export function booksOfYear(books, year) {
  return books
    .filter(b => b.status === 'read' && finishedYear(b) === year)
    .sort((a, b) => a.date_finished.localeCompare(b.date_finished) || String(a.created_at).localeCompare(String(b.created_at)))
}

/** The year whose Wrapped is in season: this year in December, last year in January. */
export function wrappedSeason(now = new Date()) {
  if (now.getMonth() === 11) return now.getFullYear()
  if (now.getMonth() === 0) return now.getFullYear() - 1
  return null
}

/** True once a year is over (or nearly) and has enough books to say something. */
export function hasWrapped(books, year, now = new Date()) {
  const over = year < now.getFullYear() || (year === now.getFullYear() && now.getMonth() === 11)
  return year >= FIRST_WRAPPED_YEAR && over && booksOfYear(books, year).length >= MIN_BOOKS
}

const sentences = review => String(review || '').split(/(?<=[.!?…])\s+|\n+/).map(s => s.trim()).filter(Boolean)

// A quotable piece of a review: a long sentence ends at its first natural pause.
function excerpt(sentence, max = 88) {
  if (!sentence || sentence.length <= max) return sentence || null
  const comma = sentence.indexOf(',', 30)
  const end = comma > 0 && comma <= max ? comma : sentence.lastIndexOf(' ', max)
  return sentence.slice(0, end) + '…'
}

function quoteFrom(book) {
  const all = sentences(book.review)
  const match = facts(book).quote && all.find(s => facts(book).quote.test(s))
  return excerpt(match || all.find(s => s.length >= 25 && s.length <= 88))
}

export function buildWrapped({ books, highlights = [], goal, year, now = new Date() }) {
  const mine = booksOfYear(books, year)
  const rated = mine.filter(b => stars(b) != null)
  const pages = pagesOf(mine)
  const slides = [{ key: 'cover', year }]

  // ── The shelf ──
  const counts = {}
  books.forEach(b => {
    const y = b.status === 'read' && finishedYear(b)
    if (y) counts[y] = (counts[y] || 0) + 1
  })
  const spines = mine.map(b => {
    const [bg, ink] = spineOf(b)
    const full = shortTitle(b)
    const title = full.length > 33 ? full.slice(0, 32).trim() + '…' : full
    const p = b.page_count || 250
    return { id: b.id, title, bg, ink, pages: p, height: Math.min(199, Math.max(146 + (hash(b.title) % 50), title.length * 6 + 10)) }
  })
  slides.push({
    key: 'shelf', count: mine.length, spines,
    record: Object.entries(counts).every(([y, n]) => +y >= year || n < mine.length),
    history: [year - 2, year - 1, year].filter(y => counts[y]).map(y => ({ label: String(y), n: counts[y], now: y === year })),
    goal: goal?.target || null,
  })

  // ── Pages ──
  const withPages = mine.filter(b => b.page_count)
  if (withPages.length > 1) {
    const last = pagesOf(booksOfYear(books, year - 1))
    const days = year === now.getFullYear()
      ? Math.ceil((now - new Date(year, 0, 1)) / 864e5)
      : (new Date(year, 1, 29).getMonth() === 1 ? 366 : 365)
    const sorted = [...withPages].sort((a, b) => a.page_count - b.page_count)
    slides.push({ key: 'pages', pages, perDay: Math.round(pages / days), diff: last ? pages - last : null, shortest: sorted[0], longest: sorted[sorted.length - 1] })
  }

  // ── Length against rating ──
  const sized = rated.filter(b => b.page_count)
  const long = sized.filter(b => b.page_count >= LONG)
  const short = sized.filter(b => b.page_count < SHORT)
  if (long.length >= 4 && short.length >= 4 && avgStars(long) - avgStars(short) >= 0.3) {
    const fives = sized.filter(b => stars(b) === 5)
    const longFives = fives.filter(b => b.page_count >= LONG).length
    const bestShort = Math.max(...short.map(stars))
    const line = []
    if (fives.length > 1) line.push(longFives === fives.length
      ? `All ${inWords(fives.length)} of your five-star books ran to ${LONG} pages or more.`
      : `${cap(inWords(longFives))} of your ${inWords(fives.length)} five-star books ran to ${LONG} pages or more.`)
    if (bestShort < 5) line.push(`Nothing under ${SHORT} got more than ${bestShort}.`)
    slides.push({
      key: 'big', line: line.join(' '), long: avgStars(long), short: avgStars(short),
      low: Math.min(...sized.map(stars)),
      max: Math.max(...sized.map(b => b.page_count)),
      dots: sized.map(b => ({ id: b.id, pages: b.page_count, stars: stars(b), bg: spineOf(b)[0] })),
    })
  }

  // ── Months ──
  const months = MONTHS.map((name, i) => {
    const list = mine.filter(b => finishedMonth(b) === i + 1)
    return { name, n: list.length, pages: pagesOf(list), books: list.map(b => ({ id: b.id, pages: b.page_count || 250, title: shortTitle(b) })) }
  })
  const ranked = [...months].sort((a, b) => b.n - a.n || b.pages - a.pages)
  const [top, second] = ranked
  if (top.n >= 2) {
    const share = top.pages / (pages || 1)
    const shareText = share >= 0.22 && share < 0.25 ? 'nearly a quarter of your year' : share >= 0.15 ? `${Math.round(share * 100)}% of your year` : 'your busiest month'
    slides.push({
      key: 'months', months, top: months.indexOf(top),
      line: `${cap(inWords(top.n))} books and ${top.pages.toLocaleString()} pages, ${shareText}.${second.n > 1 && second.n < top.n ? ` ${second.name} had ${inWords(second.n)}.` : ''}`,
    })
  }

  // ── Genres ──
  const tagged = {}
  mine.forEach(b => (b.tags || []).filter(t => !isYearTag(t.name)).forEach(t => { (tagged[t.name] ||= []).push(b) }))
  const genres = Object.entries(tagged)
    .map(([name, list]) => ({ name, n: list.length, avg: avgStars(list), books: [...list].sort((a, b) => stars(b) - stars(a)).map(shortTitle) }))
    .sort((a, b) => b.n - a.n)
  if (genres.length >= 2 && genres[1].n >= 3) {
    const [a, b] = genres
    const best = genres.slice(2).filter(g => g.n >= 3 && g.avg > Math.max(a.avg, b.avg)).sort((x, y) => y.avg - x.avg)[0]
    slides.push({ key: 'genres', a, b, best })
  }

  // ── Places and times ──
  const set = mine.filter(b => facts(b).when && facts(b).where).sort((a, b) => facts(a).when[0] - facts(b).when[0]).slice(0, 10)
  if (set.length >= 5) {
    const seen = new Set()
    const rest = rated.filter(b => !set.includes(b))
    slides.push({
      key: 'places',
      trips: set.map(b => {
        const { when, where } = facts(b)
        const again = seen.has(where)
        seen.add(where)
        return { id: b.id, when: when[1], where: again ? `${where} again` : where, title: shortTitle(b), stars: stars(b) }
      }),
      n: set.length, avg: avgStars(set), restN: rest.length, restAvg: avgStars(rest),
    })
  }

  // ── Top author ──
  const byAuthor = {}
  mine.forEach(b => { if (b.author) (byAuthor[authorKey(b.author)] ||= []).push(b) })
  const topAuthor = Object.values(byAuthor).sort((a, b) => b.length - a.length || pagesOf(b) - pagesOf(a))[0]
  if (topAuthor?.length >= 2) {
    const quoted = [...topAuthor].reverse().find(b => quoteFrom(b))
    slides.push({
      key: 'author', name: byline(topAuthor[0].author), books: topAuthor, pages: pagesOf(topAuthor), avg: avgStars(topAuthor),
      same: new Set(topAuthor.map(stars)).size === 1,
      quote: quoted && { title: shortTitle(quoted), text: quoteFrom(quoted) },
    })
  }

  // ── Returning and new authors ──
  const before = {}
  books.forEach(b => {
    if (b.status !== 'read' || !b.author || (finishedYear(b) ?? 0) >= year) return
    (before[authorKey(b.author)] ||= []).push(b)
  })
  const returning = Object.entries(byAuthor)
    .filter(([k]) => before[k])
    .map(([k, list]) => ({ name: byline(list[0].author), was: avgStars(before[k]), now: avgStars(list) }))
    .filter(r => r.was != null && r.now != null)
    .sort((a, b) => (a.now - a.was) - (b.now - b.was))
  const fresh = Object.keys(byAuthor).filter(k => !before[k])
  if (returning.length >= 2 && fresh.length >= 2) {
    const lower = returning.filter(r => r.now < r.was).length
    const fives = rated.filter(b => stars(b) === 5)
    slides.push({
      key: 'authors', returning: returning.slice(0, 5), total: returning.length, lower, fresh: fresh.length,
      fives: fives.length, freshFives: fives.filter(b => fresh.includes(authorKey(b.author))).length,
    })
  }

  // ── One word from the reviews ──
  const picks = YEAR_PICKS[year] || {}
  const reviewed = mine.filter(b => b.review?.trim())
  if (picks.word) {
    const re = new RegExp(`([\\p{L}-]+)\\s+${picks.word}\\b`, 'iu')
    const uses = reviewed.map(b => ({ m: b.review.match(re), b })).filter(x => x.m)
      .map(({ m, b }) => ({ id: b.id, before: m[1].toLowerCase(), title: shortTitle(b) }))
    if (uses.length >= 3) {
      const quote = reviewed.flatMap(b => sentences(b.review)).find(s => picks.wordQuote?.test(s))
      slides.push({
        key: 'word', word: picks.word, uses: uses.slice(0, 3), quote,
        reviews: reviewed.length, words: sum(reviewed, b => b.review.trim().split(/\s+/).length),
      })
    }
  }

  // ── One highlight ──
  const ids = new Set(mine.map(b => b.id))
  const marked = highlights.filter(h => ids.has(h.book_id))
  if (picks.line) {
    const book = mine.find(b => factKey(b.title) === picks.line.book)
    const hits = book ? marked.filter(h => h.book_id === book.id && picks.line.highlight.test(h.text)) : []
    const text = hits.map(h => h.text).sort((a, b) => a.length - b.length)[0]
    if (text && text.length <= 160) {
      slides.push({
        key: 'line', text, title: shortTitle(book), author: byline(book.author), total: marked.length, twice: hits.length === 2,
        echo: sentences(book.review).find(s => picks.line.review.test(s)),
      })
    }
  }

  // ── Against Goodreads ──
  const gaps = rated.filter(b => facts(b).gr).map(b => ({ id: b.id, title: facts(b).brief || shortTitle(b), gap: stars(b) - facts(b).gr }))
  const up = gaps.filter(g => g.gap >= 0.25).sort((a, b) => b.gap - a.gap).slice(0, 6)
  const down = gaps.filter(g => g.gap <= -0.25).sort((a, b) => a.gap - b.gap).slice(0, 6)
  if (up.length >= 3 && down.length >= 3) slides.push({ key: 'crowd', up, down })

  // ── Favorites ──
  const best = Math.max(...rated.map(stars))
  const favorites = rated.filter(b => stars(b) === best)
  const shown = favorites.slice(0, 5).map(b => ({ book: b, title: shortTitle(b), quote: quoteFrom(b) }))
  if (shown.length) slides.push({ key: 'favorites', shown, total: favorites.length, best })

  // ── Carried into next year ──
  const end = `${year}-12-31`
  const started = b => (b.date_started || b.created_at || '').slice(0, 10)
  const carried = books.filter(b => {
    if (!started(b) || started(b) > end) return false
    return b.status === 'reading' || (b.status === 'read' && b.date_started && finishedYear(b) === year + 1)
  }).slice(0, 2)
  if (carried.length && year >= now.getFullYear() - 1) {
    const known = new Set([...Object.keys(before), ...Object.keys(byAuthor)])
    const fives = rated.filter(b => stars(b) === 5)
    const recipe = b => b.page_count >= LONG && !known.has(authorKey(b.author))
    const fits = fives.filter(b => b.page_count >= LONG && fresh.includes(authorKey(b.author))).length
    slides.push({
      key: 'carried', books: carried, next: year + 1,
      line: carried.length === 2 && carried.every(recipe) && fits >= 2
        ? `Both run past ${LONG} pages, by authors new to your Kitab. So did ${inWords(fits)} of your ${inWords(fives.length)} five-star books.`
        : `That’s ${pagesOf(carried).toLocaleString()} pages already on the nightstand.`,
    })
  }

  slides.push({ key: 'share', year, count: mine.length, pages, avg: avgStars(rated), spines, favorites: shown })
  return slides
}
