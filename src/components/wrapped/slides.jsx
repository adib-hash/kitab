// The slides of Wrapped, one component per key from buildWrapped(). They are
// drawn on a 390px-wide stage that Wrapped.jsx scales to the screen, so sizes
// here are design pixels and don't follow the app's type scale.
import { BookCover } from '../books/BookCover'
import { inWords, shortTitle } from '../../lib/wrapped'

// How far a coloured band runs past the stage, to reach the edges of any screen.
const BLEED = 2000
const SERIF = "'Playfair Display', Georgia, serif"
const cap = s => s.charAt(0).toUpperCase() + s.slice(1)
const one = n => n.toFixed(1)
const num = n => n.toLocaleString()
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`

const Title = ({ children, size = 42, style }) => (
  <h1 style={{ margin: 0, fontFamily: SERIF, fontWeight: 600, fontSize: size, lineHeight: 1.05, textWrap: 'balance', ...style }}>{children}</h1>
)
const Big = ({ children, size = 46, style }) => (
  <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: size, lineHeight: 1, ...style }}>{children}</div>
)
const Page = ({ children, style }) => (
  <section className="kw-in" style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '68px 24px 36px', ...style }}>{children}</section>
)
const Cover = ({ book, width, style, size = 'lg' }) => (
  <div style={{ width, flex: 'none', borderRadius: 6, overflow: 'hidden', boxShadow: '0 10px 24px rgba(0,0,0,.4)', ...style }}>
    <BookCover book={book} size={size} className="!w-full !rounded-none block" />
  </div>
)

const COVER_SPINES = [[1.2, 300, '#F59E0B', '#1C1917'], [0.7, 262, '#DCC9AC', '#1C1917'], [1.6, 338, '#1C1917', '#FAF7F2'], [0.9, 284, '#A63A2B', '#FFFFFF'], [1.3, 372, '#99D9CF', '#1C1917'], [0.6, 250, '#F59E0B', '#1C1917'], [1.5, 322, '#134E4A', '#FFFFFF'], [0.9, 356, '#DCC9AC', '#1C1917'], [1.1, 290, '#A63A2B', '#FFFFFF']]

function CoverSlide({ year }) {
  return (
    <Page style={{ padding: '88px 24px 0' }}>
      <Title size={152} style={{ lineHeight: 0.9, letterSpacing: -6, marginLeft: -6 }}>{year}</Title>
      <p style={{ margin: '24px 0 0', fontFamily: SERIF, fontSize: 30, lineHeight: 1.2 }}>Here’s your<br />year in books.</p>
      <p style={{ margin: '12px 0 0' }}>Tap to turn the page.</p>
      <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'flex-end', gap: 3, padding: '0 10px' }}>
        {COVER_SPINES.map(([f, h, bg, ink], i) => (
          <div key={i} className="kw-grow" style={{ flex: `${f} 1 0`, height: h, background: bg, borderRadius: '4px 4px 0 0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '26px 0 40px', boxShadow: 'inset -5px 0 0 rgba(0,0,0,.13), inset 3px 0 0 rgba(255,255,255,.14)' }}>
            <div style={{ height: 10, borderTop: `2px solid ${ink}`, borderBottom: `2px solid ${ink}`, opacity: 0.55 }} />
            <div style={{ height: 4, background: ink, opacity: 0.55 }} />
          </div>
        ))}
      </div>
    </Page>
  )
}

// Splits books into shelves and fits each shelf's spines to its width.
function shelve(spines) {
  const rows = spines.length > 30 ? 3 : 2
  const per = Math.ceil(spines.length / rows)
  return Array.from({ length: rows }, (_, r) => {
    const row = spines.slice(r * per, (r + 1) * per)
    const raw = row.map(s => Math.max(14, Math.round(s.pages * 0.068)))
    const room = 342 - 3 * (row.length - 1)
    const total = raw.reduce((a, b) => a + b, 0)
    const k = total > room ? room / total : 1
    return row.map((s, i) => ({ ...s, width: raw[i] * k }))
  }).filter(r => r.length)
}

function ShelfSlide({ count, spines, record, history, goal }) {
  const rows = shelve(spines)
  const h = rows.length === 3 ? 150 : 208
  const stats = [...history, ...(goal ? [{ label: 'The goal', n: goal }] : [])]
  return (
    <Page>
      <Title size={44}>You finished<br />{count} books</Title>
      {record && <p style={{ margin: '10px 0 0' }}>Your biggest year on record in Kitab.</p>}
      <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {rows.map((row, r) => (
          <div key={r}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: h - 9 }}>
            {row.map(b => (
              <div key={b.id} className="kw-grow" style={{ width: b.width, height: b.height * (h - 9) / 199, background: b.bg, color: b.ink, borderRadius: '2px 2px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', boxShadow: 'inset -3px 0 0 rgba(0,0,0,.12)' }}>
                <span style={{ writingMode: 'vertical-rl', fontSize: rows.length === 3 ? 9 : 11, lineHeight: 1, fontWeight: 600, whiteSpace: 'nowrap' }}>{b.title}</span>
              </div>
            ))}
          </div>
          <div style={{ height: 13, background: 'linear-gradient(#7A4A1E 9px, #5C3513 9px)' }} />
          </div>
        ))}
      </div>
      <div style={{ marginTop: 30, display: 'grid', gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))`, gap: 12 }}>
        {stats.map(s => (
          <div key={s.label} style={{ fontWeight: s.now ? 600 : 400 }}>
            <div style={{ fontFamily: SERIF, fontWeight: s.now ? 700 : 400, fontSize: 30, lineHeight: 1.1 }}>{s.n}</div>
            <div style={{ fontSize: 14 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </Page>
  )
}

function PagesSlide({ pages, perDay, diff, shortest, longest }) {
  const text = num(pages)
  const block = (book, label, colour, width, height) => (
    <div>
      <div aria-hidden="true" style={{ width, height, borderRadius: 3, background: 'repeating-linear-gradient(90deg, #F3EDE3 0 2px, #CDBFA9 2px 3px)', borderLeft: `6px solid ${colour}`, borderRight: `6px solid ${colour}` }} />
      <p style={{ margin: '10px 0 0' }}><strong style={{ fontWeight: 600 }}>{shortTitle(book)}</strong><br /><span style={{ color: '#D6D3D1' }}>{label}, at {book.page_count} pages</span></p>
    </div>
  )
  const compare = !diff ? '' : diff > 0 ? `, and ${num(diff)} more than the year before` : `, and ${num(-diff)} fewer than the year before`
  return (
    <Page>
      <Title>
        <span style={{ display: 'block', fontSize: text.length > 5 ? 108 : 132, lineHeight: 1, letterSpacing: -5, marginLeft: -4, color: '#F59E0B' }}>{text}</span>
        <span style={{ display: 'block', fontSize: 40, marginTop: 8 }}>pages</span>
      </Title>
      <p style={{ margin: '16px 0 0', color: '#D6D3D1' }}>About {perDay} a day{compare}.</p>
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 26 }}>
        {block(shortest, 'Your shortest', '#BE4B36', Math.max(24, 342 * shortest.page_count / longest.page_count), 92)}
        {block(longest, 'Your longest', '#F59E0B', 342, 132)}
      </div>
    </Page>
  )
}

function BigSlide({ line, long, short, low, max, dots }) {
  const floor = Math.min(3, Math.floor(low * 2) / 2)
  const bands = []
  for (let r = 5; r >= floor; r -= 0.5) bands.push(r)
  const step = 340 / bands.length
  const x = p => 38 + p * 294 / Math.max(705, max)
  return (
    <Page>
      <Title>Big books won you over</Title>
      <p style={{ margin: '12px 0 0', color: '#57534E' }}>{line}</p>
      <div style={{ position: 'relative', marginTop: 26, height: 366 }}>
        <div aria-hidden="true" style={{ position: 'absolute', left: x(400), top: 0, bottom: 24, borderLeft: '2px dashed #A63A2B' }} />
        {bands.map((r, i) => (
          <div key={r} style={{ position: 'absolute', left: 0, right: 0, top: i * step, height: step - 10, borderBottom: '1px solid #C9B79C' }}>
            <span style={{ position: 'absolute', left: 0, bottom: 6, fontFamily: SERIF, fontWeight: 600, fontSize: 21, lineHeight: 1 }}>{one(r)}</span>
          </div>
        ))}
        {dots.map(d => (
          <div key={d.id} className="kw-grow" style={{ position: 'absolute', left: x(d.pages), top: (5 - Math.round(d.stars * 2) / 2) * 2 * step + 9, width: 10, height: step - 20, borderRadius: '2px 2px 0 0', background: d.bg, boxShadow: '0 0 0 1px rgba(28,25,23,.25)' }} />
        ))}
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 14, fontSize: 14, lineHeight: 1, color: '#57534E' }}>
          <span style={{ position: 'absolute', left: 40 }}>Shorter</span>
          <span style={{ position: 'absolute', left: x(400) - 40, width: 80, textAlign: 'center', color: '#A63A2B', fontWeight: 600 }}>400 pages</span>
          <span style={{ position: 'absolute', right: 0 }}>Longer</span>
        </div>
      </div>
      <div style={{ marginTop: 'auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, fontSize: 15 }}>
        <div><Big style={{ marginBottom: 4 }}>{one(short)}</Big>stars on average, under 300 pages</div>
        <div><Big style={{ marginBottom: 4, color: '#A63A2B' }}>{one(long)}</Big>stars on average, 400 and up</div>
      </div>
    </Page>
  )
}

function MonthsSlide({ months, top, line }) {
  const k = 360 / Math.max(...months.map(m => m.pages))
  const left = top >= 6
  return (
    <Page>
      <Title size={44}>Then came {months[top].name}</Title>
      <p style={{ margin: '12px 0 0', color: '#CDE7E2' }}>{line}</p>
      <div style={{ position: 'relative', marginTop: 'auto', height: 440 }}>
        <div style={{ position: 'absolute', top: 26, width: left ? top * 28.8 - 14 : (11 - top) * 28.8 - 14, [left ? 'left' : 'right']: 0, textAlign: left ? 'right' : 'left', fontSize: 15, lineHeight: 1.6, color: '#FBBF24' }}>
          {[...months[top].books].sort((a, b) => b.pages - a.pages).slice(0, 5).map(b => <div key={b.id} style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{b.title}</div>)}
        </div>
        <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: 'repeat(12, minmax(0, 1fr))', gap: 4, alignItems: 'end' }}>
          {months.map((m, i) => (
            <div key={m.name} style={{ display: 'flex', flexDirection: 'column', gap: 2, textAlign: 'center', fontSize: 14 }}>
              <span style={{ fontWeight: 600, color: i === top ? '#F59E0B' : m.n ? '#99D9CF' : '#CDE7E2' }}>{m.n}</span>
              {m.books.map(b => <div key={b.id} className="kw-grow" style={{ height: Math.max(4, b.pages * k), background: i === top ? '#F59E0B' : '#99D9CF', borderRadius: 2 }} />)}
              <span aria-label={m.name} style={{ marginTop: 6, borderTop: '1px solid #5E928C', paddingTop: 6, color: i === top ? '#FBBF24' : '#CDE7E2' }}>{m.name[0]}</span>
            </div>
          ))}
        </div>
      </div>
      <p style={{ margin: '14px 0 0', fontSize: 14, color: '#CDE7E2' }}>Each block is a book, sized by its pages.</p>
    </Page>
  )
}

// What a shelf of each tag looks like at a glance; other tags use their name.
const GENRE_NOUNS = { fantasy: ['sword', 'swords'], business: ['term sheet', 'term sheets'], 'sci-fi': ['starship', 'starships'] }
const genreWords = g => `${inWords(g.n)} ${GENRE_NOUNS[g.name]?.[1] || g.name}`

function GenresSlide({ a, b, best }) {
  const half = g => (
    <div style={{ display: 'grid', gridTemplateColumns: '104px minmax(0, 1fr)', gap: 8, alignItems: 'start' }}>
      <div>
        <Big size={104} style={{ lineHeight: 0.8 }}>{g.n}</Big>
        <div style={{ marginTop: 18, fontWeight: 600 }}>{cap(g.name)}</div>
        <div style={{ fontSize: 15 }}>{one(g.avg)} average</div>
      </div>
      <div style={{ fontSize: 15, lineHeight: 1.7 }}>
        {g.books.slice(0, 6).map(t => <div key={t} style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t}</div>)}
      </div>
    </div>
  )
  return (
    <Page style={{ padding: 0 }}>
      <div style={{ padding: '68px 24px 26px', display: 'flex', flexDirection: 'column', gap: 24 }}>
        <Title size={40}>{cap(genreWords(a))},<br />{genreWords(b)}</Title>
        {half(a)}
      </div>
      <div style={{ flex: 1, margin: `0 -${BLEED}px`, background: '#F59E0B', color: '#1C1917', padding: `34px ${BLEED + 24}px 36px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        {half(b)}
        {best && <p style={{ margin: 0, fontFamily: SERIF, fontSize: 21, lineHeight: 1.3 }}>What you rated higher than either: {best.name}, {best.n} books averaging {one(best.avg)}.</p>}
      </div>
    </Page>
  )
}

function PlacesSlide({ trips, n, avg, restN, restAvg }) {
  return (
    <Page>
      <Title>You kept going back in time</Title>
      <div style={{ marginTop: 14 }}>
        {trips.map(t => (
          <div key={t.id} style={{ display: 'grid', gridTemplateColumns: '66px minmax(0, 1fr) 24px', gap: 8, alignItems: 'baseline', padding: '3px 0 4px', borderTop: '1px solid #44403C', lineHeight: 1.2 }}>
            <span style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 21, color: '#F59E0B' }}>{t.when}</span>
            <span>{t.where}<br /><span style={{ fontSize: 14, color: '#D6D3D1' }}>{t.title}</span></span>
            <span style={{ textAlign: 'right' }}>{t.stars}</span>
          </div>
        ))}
      </div>
      {restAvg != null && <p style={{ margin: 'auto 0 0', fontFamily: SERIF, fontSize: 21, lineHeight: 1.25 }}>These {inWords(n)} averaged {one(avg)} stars. The other {restN} averaged {one(restAvg)}.</p>}
    </Page>
  )
}

function AuthorSlide({ name, books, pages, avg, same, quote }) {
  const shown = books.slice(0, 3)
  return (
    <Page>
      <p style={{ margin: 0, fontSize: 18 }}>The author you read most was</p>
      <Title size={name.length > 20 ? 48 : 60} style={{ marginTop: 8, lineHeight: 1 }}>{name}</Title>
      <div style={{ marginTop: 28, display: 'flex', gap: 16 }}>
        {shown.map(b => <Cover key={b.id} book={b} width={shown.length === 3 ? 103 : 163} size="xl" />)}
      </div>
      <p style={{ margin: '18px 0 0' }}>{books.length} books, {num(pages)} pages{avg != null && (same ? `, ${avg} stars each` : `, ${one(avg)} stars on average`)}.</p>
      {quote && (
        <div style={{ marginTop: 'auto' }}>
          <p style={{ margin: '0 0 8px' }}>After finishing {quote.title}, you wrote:</p>
          <blockquote style={{ margin: 0, fontFamily: SERIF, fontSize: 27, lineHeight: 1.25 }}>“{quote.text}”</blockquote>
        </div>
      )}
    </Page>
  )
}

function AuthorsSlide({ returning, total, lower, fresh, fives, freshFives }) {
  const floor = Math.min(3, ...returning.map(r => Math.floor(Math.min(r.was, r.now))))
  const pos = v => 2 + (v - floor) / (5 - floor) * 95
  const dot = (v, size, style) => <i style={{ position: 'absolute', left: `calc(${pos(v)}% - ${size / 2}px)`, top: 9 - size / 2, width: size, height: size, borderRadius: '50%', ...style }} />
  return (
    <Page>
      <Title>{lower * 2 > total ? 'New voices beat old favorites' : 'You went back for more'}</Title>
      <p style={{ margin: '12px 0 0' }}>{cap(inWords(total))} authors came back this year. {cap(inWords(lower))} landed below their earlier average.</p>
      <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 17 }}>
        {returning.map(r => {
          const c = r.now >= r.was ? '#0F766E' : '#A63A2B'
          return (
            <div key={r.name}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 600 }}>{r.name}</span>
                <span>{one(r.was)} to <strong style={{ fontWeight: 600 }}>{one(r.now)}</strong></span>
              </div>
              <div aria-hidden="true" style={{ position: 'relative', height: 18, marginTop: 4 }}>
                <i style={{ position: 'absolute', left: 0, right: 0, top: 8, height: 2, background: '#6DB5A9' }} />
                <i style={{ position: 'absolute', left: `${pos(Math.min(r.was, r.now))}%`, width: `${Math.abs(pos(r.was) - pos(r.now))}%`, top: 6, height: 6, background: c }} />
                {dot(r.was, 14, { border: '2px solid #1C1917', background: '#99D9CF' })}
                {dot(r.now, 16, { background: c })}
              </div>
            </div>
          )
        })}
      </div>
      <div style={{ marginTop: 'auto', display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr)', gap: 18, alignItems: 'center' }}>
        <Big size={92} style={{ lineHeight: 0.9 }}>{fresh}</Big>
        <span style={{ fontSize: 17, lineHeight: 1.4 }}>authors were new to your Kitab{fives > 1 && freshFives > 0 ? `, and they wrote ${inWords(freshFives)} of your ${inWords(fives)} five-star books.` : '.'}</span>
      </div>
    </Page>
  )
}

function WordSlide({ word, uses, quote, reviews, words }) {
  return (
    <Page>
      <p style={{ margin: 0, fontSize: 18, lineHeight: 1.4, paddingRight: 24 }}>You wrote {plural(reviews, 'review')} and {num(words)} words. In {inWords(uses.length)} of them, one word kept turning up.</p>
      <div style={{ marginTop: 30, display: 'flex', flexDirection: 'column', gap: 24 }}>
        {uses.map(u => (
          <div key={u.id}>
            <div style={{ fontFamily: SERIF, fontStyle: 'italic', fontSize: 34, lineHeight: 1 }}>{u.before}</div>
            <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: word.length > 8 ? 62 : 80, lineHeight: 0.95, letterSpacing: -2, marginLeft: -3 }}>{word}</div>
            <div style={{ marginTop: 8, fontSize: 15, fontWeight: 500 }}>{u.title}</div>
          </div>
        ))}
      </div>
      {quote && <p style={{ margin: 'auto 0 0', fontSize: 17, lineHeight: 1.4 }}>“{quote.replace(/[“”"]/g, m => (m === '“' ? '‘' : '’'))}”</p>}
    </Page>
  )
}

const GARAMOND = "'EB Garamond', 'Iowan Old Style', Palatino, Georgia, serif"
function LineSlide({ text, title, author, total, twice, echo }) {
  return (
    <Page>
      <Title size={38} style={{ paddingRight: 24 }}>The line that stuck</Title>
      <p style={{ margin: '12px 0 0', color: '#57534E' }}>You saved {num(total)} highlights from the books you finished.{twice && ' You marked this idea twice.'}</p>
      <div style={{ margin: '24px 4px 0 0', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '30px 28px 26px 34px', borderRadius: '3px 10px 10px 3px', color: '#2B241F', background: 'linear-gradient(to right, rgba(80,55,25,.13) 0, rgba(80,55,25,.04) 3.5%, transparent 9%, transparent 95%, rgba(80,55,25,.05) 100%), #FBF7EE', boxShadow: '1px 0 0 #EFE6D5, 2px 1px 0 #E2D6C1, 3px 2px 0 #EFE6D5, 4px 3px 0 #D9CBB2, 0 12px 28px rgba(28,25,23,.14)', fontFamily: GARAMOND, fontSize: 17 }}>
        <p style={{ margin: 0, textAlign: 'center', fontStyle: 'italic', color: '#6F6254' }}>{title}</p>
        <blockquote style={{ margin: 0, fontSize: text.length > 110 ? 25 : 31, lineHeight: 1.32 }}>
          <span style={{ background: '#FDE08A', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone', padding: '1px 0' }}>{text}</span>
        </blockquote>
        <p style={{ margin: 0, textAlign: 'center', color: '#6F6254' }}>{author}</p>
      </div>
      {echo && <p style={{ margin: '24px 0 0' }}><span style={{ color: '#57534E' }}>Then you put it in your review:</span><br />“{echo}”</p>}
    </Page>
  )
}

function CrowdSlide({ up, down }) {
  const widest = Math.max(...[...up, ...down].map(g => Math.abs(g.gap)))
  const k = 170 / Math.max(1.2, widest)
  const bar = (g, side) => {
    const w = Math.max(48, Math.abs(g.gap) * k)
    return (
      <div key={g.id} style={{ height: 30, display: 'flex', flexDirection: side === 'left' ? 'row' : 'row-reverse', alignItems: 'center', gap: 10, fontSize: 15 }}>
        <span style={{ width: w, height: 30, lineHeight: '30px', flex: 'none', padding: '0 10px', textAlign: side, fontWeight: 600, background: side === 'left' ? '#F59E0B' : '#1C1917', color: side === 'left' ? '#1C1917' : '#FFFFFF', borderRadius: side === 'left' ? '0 3px 3px 0' : '3px 0 0 3px' }}>{g.gap > 0 ? '+' : '−'}{one(Math.abs(g.gap))}</span>
        <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{g.title}</span>
      </div>
    )
  }
  return (
    <Page>
      <Title>Where you split from the crowd</Title>
      <p style={{ margin: '12px 0 0' }}>Your stars against the Goodreads average.</p>
      <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 9 }}>{up.map(g => bar(g, 'left'))}</div>
      <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 9 }}>{down.map(g => bar(g, 'right'))}</div>
      <p style={{ margin: 'auto 0 0', fontSize: 15 }}>Goodreads averages are approximate, checked in December 2026.</p>
    </Page>
  )
}

function FavoritesSlide({ shown, total, best, pick, onPick }) {
  const cur = shown[pick]
  return (
    <Page>
      <Title size={40}>{total === 1 ? 'One book' : `${cap(inWords(total))} books`} got<br />{best === 5 ? 'five' : best} stars</Title>
      {shown.length > 1 && <p style={{ margin: '10px 0 0', color: '#D6D3D1' }}>Pick your book of the year.</p>}
      <Cover book={cur.book} key={cur.book.id} width={212} size="xl" style={{ margin: '22px auto 0' }} />
      <div style={{ marginTop: 18, textAlign: 'center' }}>
        <strong style={{ fontWeight: 600 }}>{cur.title}</strong>
        {cur.quote && <><br /><span style={{ color: '#D6D3D1' }}>“{cur.quote}”</span></>}
      </div>
      {shown.length > 1 && (
        <div style={{ marginTop: 'auto', display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 12 }}>
          {shown.map((f, i) => (
            <button key={f.book.id} type="button" aria-label={f.title} aria-pressed={i === pick} onClick={() => onPick(f.book.id)}
              style={{ padding: 0, borderRadius: 5, overflow: 'hidden', boxShadow: i === pick ? '0 0 0 3px #1C1917, 0 0 0 6px #F59E0B' : '0 0 0 1px #57534E' }}>
              <BookCover book={f.book} size="md" className="!w-full !rounded-none block" />
            </button>
          ))}
        </div>
      )}
    </Page>
  )
}

function CarriedSlide({ books, next, line }) {
  return (
    <Page style={{ paddingBottom: 0 }}>
      <Title size={44}>{books.length === 1 ? 'One bookmark goes' : 'Two bookmarks go'} into {next}</Title>
      <p style={{ margin: '12px 0 0', color: '#CDE7E2' }}>{line}</p>
      <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'flex-end', gap: 14 }}>
        {books.map((b, i) => (
          <div key={b.id} style={{ position: 'relative' }}>
            <Cover book={b} width={i ? 156 : 172} size="xl" style={{ borderRadius: '3px 6px 0 0' }} />
            <i aria-hidden="true" style={{ position: 'absolute', top: -22, right: 24, width: 16, height: 29, background: i ? '#BE4B36' : '#F59E0B', clipPath: 'polygon(0 0,100% 0,100% 100%,50% 84%,0 100%)' }} />
          </div>
        ))}
      </div>
      <div style={{ margin: `0 -${BLEED + 24}px`, minHeight: 180, background: '#B98B5A', color: '#1C1917', borderTop: '12px solid #D1A673', padding: `20px ${BLEED + 24}px`, display: 'flex', gap: 14 }}>
        {books.map((b, i) => <div key={b.id} style={{ width: i ? 156 : 172 }}><strong style={{ fontWeight: 600 }}>{shortTitle(b)}</strong><br />{b.author}{b.page_count && <><br />{b.page_count} pages</>}</div>)}
      </div>
    </Page>
  )
}

function ShareSlide({ year, count, pages, avg, spines, favorites, pick, onShare, sharing, onReplay }) {
  const fav = favorites[pick]
  const k = 314 / spines.reduce((t, s) => t + Math.max(100, s.pages), 0) * 0.86
  const stat = (n, label) => <div><Big size={38}>{n}</Big><div style={{ fontSize: 14, color: '#57534E' }}>{label}</div></div>
  const button = { height: 50, borderRadius: 10, fontSize: 16, fontWeight: 600 }
  return (
    <Page style={{ paddingTop: 72 }}>
      <div style={{ flex: 1, background: '#FAF7F2', color: '#1C1917', borderRadius: 14, overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 18px 40px rgba(0,30,26,.35)' }}>
        <div style={{ padding: '24px 22px 0' }}>
          <Title size={34}>My {year}<br />in books</Title>
          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between' }}>
            {stat(count, 'books')}{stat(num(pages), 'pages')}{avg != null && stat(one(avg), 'avg rating')}
          </div>
          {fav && (
            <div style={{ marginTop: 24, display: 'flex', gap: 16, alignItems: 'center' }}>
              <Cover book={fav.book} key={fav.book.id} width={104} style={{ boxShadow: '0 5px 12px rgba(28,25,23,.3)' }} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 14, color: '#57534E' }}>Book of the year</div>
                <div style={{ marginTop: 4, fontFamily: SERIF, fontWeight: 600, fontSize: 23, lineHeight: 1.15 }}>{fav.title}</div>
                <div style={{ marginTop: 4, fontSize: 15 }}>{fav.book.author}</div>
              </div>
            </div>
          )}
        </div>
        <div aria-hidden="true" style={{ marginTop: 'auto', padding: '0 14px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', borderBottom: '8px solid #B98B5A' }}>
          {spines.map(b => <div key={b.id} style={{ width: Math.max(100, b.pages) * k, height: b.height * 0.9, background: b.bg, borderRadius: '1px 1px 0 0', boxShadow: 'inset 0 0 0 1px rgba(28,25,23,.18)' }} />)}
        </div>
        <div style={{ padding: '12px 22px 14px', fontSize: 14, color: '#57534E' }}>Tracked in Kitab</div>
      </div>
      <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <button type="button" onClick={onShare} disabled={sharing} style={{ ...button, background: '#F59E0B', color: '#1C1917' }}>{sharing ? 'Preparing…' : 'Share'}</button>
        <button type="button" onClick={onReplay} style={{ ...button, border: '1.5px solid #CDE7E2', color: '#FFFFFF' }}>Start over</button>
      </div>
    </Page>
  )
}

// [component, background, text colour]
export const SLIDES = {
  cover: [CoverSlide, '#0F766E', '#FFFFFF'],
  shelf: [ShelfSlide, '#F59E0B', '#1C1917'],
  pages: [PagesSlide, '#1C1917', '#FAF7F2'],
  big: [BigSlide, '#F3EDE3', '#1C1917'],
  months: [MonthsSlide, '#0B4A45', '#FFFFFF'],
  genres: [GenresSlide, '#0F766E', '#FFFFFF'],
  places: [PlacesSlide, '#1C1917', '#FAF7F2'],
  author: [AuthorSlide, '#A63A2B', '#FFFFFF'],
  authors: [AuthorsSlide, '#99D9CF', '#1C1917'],
  word: [WordSlide, '#F59E0B', '#1C1917'],
  line: [LineSlide, '#E8DDD0', '#1C1917'],
  crowd: [CrowdSlide, '#0F766E', '#FFFFFF'],
  favorites: [FavoritesSlide, '#1C1917', '#FAF7F2'],
  carried: [CarriedSlide, '#0B4A45', '#FFFFFF'],
  share: [ShareSlide, '#0F766E', '#FFFFFF'],
}
