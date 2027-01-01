import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Loader2, X } from 'lucide-react'
import { useLibrary } from '../hooks/useLibrary'
import { useAllHighlights } from '../hooks/useHighlights'
import { useReadingGoal } from '../hooks/useTags'
import { useBodyScrollLock } from '../hooks/useBodyScrollLock'
import { buildWrapped, hasWrapped } from '../lib/wrapped'
import { shareWrapped } from '../lib/wrappedShare'
import { impactLight } from '../lib/haptics'
import { SLIDES } from '../components/wrapped/slides'

const EMPTY = []
// Slides are laid out on a stage this wide and at least this tall, then scaled
// as one piece, so a short browser window shrinks them instead of cutting them off.
const STAGE_W = 390
const STAGE_MIN_H = 790
const MAX_SCALE = 1.25

function useStage(ref) {
  const [stage, setStage] = useState(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => {
      const { clientWidth: w, clientHeight: h } = el
      if (!w || !h) return
      const scale = Math.min(w / STAGE_W, h / STAGE_MIN_H, MAX_SCALE)
      setStage({ scale, height: h / scale })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])
  return stage
}

export function Wrapped() {
  const year = parseInt(useParams().year, 10)
  const navigate = useNavigate()
  const { data: books = EMPTY, isLoading, isError } = useLibrary()
  const { data: highlights = EMPTY, isLoading: highlightsLoading } = useAllHighlights()
  const { data: goal, isLoading: goalLoading } = useReadingGoal(year)
  const frame = useRef(null)
  const stage = useStage(frame)
  useBodyScrollLock(true)

  const loading = isLoading || highlightsLoading || goalLoading
  const ready = !loading && hasWrapped(books, year)
  const slides = useMemo(
    () => (ready ? buildWrapped({ books, highlights, goal, year }) : EMPTY),
    [ready, books, highlights, goal, year]
  )

  const [at, setAt] = useState(0)
  const index = Math.min(at, Math.max(0, slides.length - 1))
  const slide = slides[index]

  const pickKey = `kitab-wrapped-pick-${year}`
  const [pickId, setPickId] = useState(() => localStorage.getItem(pickKey))
  const favorites = slides.find(s => s.key === 'favorites')?.shown || EMPTY
  const pick = Math.max(0, favorites.findIndex(f => f.book.id === pickId))
  const [sharing, setSharing] = useState(false)
  const [shareError, setShareError] = useState(false)

  const close = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/', { replace: true }))
  const go = d => {
    const next = Math.min(slides.length - 1, Math.max(0, index + d))
    if (next === index) return
    impactLight()
    setShareError(false)
    setAt(next)
  }

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  async function share() {
    setSharing(true)
    setShareError(false)
    try { await shareWrapped(slide, favorites[pick]) } catch { setShareError(true) }
    setSharing(false)
  }

  const [Slide, bg, fg] = slide ? SLIDES[slide.key] : [null, '#0F766E', '#FFFFFF']

  return (
    <main
      aria-label={`Your ${year} in books`}
      className="fixed inset-0 z-[300] overflow-hidden font-sans select-none"
      style={{ background: bg, color: fg, paddingTop: 'env(safe-area-inset-top)' }}
    >
      <div ref={frame} className="relative w-full h-full overflow-hidden">
        {slide && stage && (
          <div
            key={slide.key}
            // Above the tap zones but transparent to taps, except on its own buttons
            className="z-[4] pointer-events-none [&_*]:pointer-events-none [&_button]:!pointer-events-auto"
            style={{
              position: 'absolute', top: 0, left: '50%', width: STAGE_W, height: stage.height, marginLeft: -STAGE_W / 2,
              transform: `scale(${stage.scale})`, transformOrigin: 'top center',
              fontSize: 16, lineHeight: 1.45, fontVariantNumeric: 'lining-nums',
            }}
          >
            <Slide {...slide} pick={pick}
              onPick={id => { impactLight(); setPickId(id); try { localStorage.setItem(pickKey, id) } catch {} }}
              favorites={favorites} onShare={share} sharing={sharing} onReplay={() => setAt(0)} />
          </div>
        )}

        {slide && (
          <>
            <button type="button" aria-label="Previous" disabled={index === 0} onClick={() => go(-1)} className="absolute inset-y-0 left-0 w-[30%] z-[3] focus-visible:!outline-none" />
            <button type="button" aria-label="Next" disabled={index === slides.length - 1} onClick={() => go(1)} className="absolute inset-y-0 right-0 w-[70%] z-[3] focus-visible:!outline-none" />
            <div aria-hidden="true" className="absolute top-2.5 left-4 right-4 flex gap-1 z-[4]">
              {slides.map((s, i) => <i key={s.key} className="flex-1 h-[3px] rounded-full bg-current" style={{ opacity: i <= index ? 1 : 0.32 }} />)}
            </div>
            <p className="sr-only" aria-live="polite">Page {index + 1} of {slides.length}</p>
          </>
        )}
        <button type="button" onClick={close} aria-label="Close" className="absolute top-4 right-2 w-11 h-11 flex items-center justify-center z-[6]">
          <X size={22} />
        </button>
        {shareError && <p role="alert" className="absolute bottom-1.5 inset-x-0 text-center text-sm z-[6]">Couldn’t open the share sheet. Please try again.</p>}

        {!slide && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-8 text-center">
            {loading ? <Loader2 size={24} className="animate-spin" aria-label="Loading" /> : (
              <>
                <p className="font-serif text-2xl font-semibold">{isError ? 'Your library didn’t load' : 'Nothing to wrap yet'}</p>
                <p className="text-sm">{isError ? 'Check your connection and try again.' : 'A year’s Wrapped opens in December, once you’ve finished ten books.'}</p>
                <Link to="/" className="mt-2 px-4 py-3 rounded-xl bg-white text-teal-800 text-sm font-medium">Back to Kitab</Link>
              </>
            )}
          </div>
        )}
      </div>
    </main>
  )
}
