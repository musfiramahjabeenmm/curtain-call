import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useCamera } from '../lib/camera'
import { FILTERS, cssFilter, type FilterId } from '../lib/filters'
import { beep, shutter, unlockAudio } from '../lib/sound'

const TOTAL = 4
const FRAME_W = 900
const FRAME_H = 600

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

function Corner({ className }: { className: string }) {
  return <span aria-hidden className={`absolute h-5 w-5 border-champagne/80 ${className}`} />
}

function Screw({ className }: { className: string }) {
  return <span aria-hidden className={`absolute h-2 w-2 rounded-full bg-gold/40 ${className}`} />
}

interface Props {
   half: boolean
   guide?: HTMLCanvasElement[]
   lockedFilter?: FilterId
   onDone: (shots: HTMLCanvasElement[], filter: FilterId) => void
   onBack: () => void
}

export default function Booth({ half,guide, lockedFilter,onDone, onBack }: Props) {
  const { videoRef, status: camStatus, error: camError, retry: camRetry, capture } = useCamera() 
  const [filterId, setFilterId] = useState<FilterId>(lockedFilter ?? 'noir')    
  const filter = useMemo(() => FILTERS.find((f) => f.id === filterId) ?? FILTERS[0], [filterId])
  const [running, setRunning] = useState(false)
  const [count, setCount] = useState<number | null>(null)
  const [flash, setFlash] = useState(false)
  const [thumbs, setThumbs] = useState<string[]>([])
  const [shotNo, setShotNo] = useState(0)
  const cancelled = useRef(false)

  useEffect(() => {
    cancelled.current = false
    return () => {
      cancelled.current = true
    }
  }, [])

  const run = async () => {
    if (running || camStatus !== 'ready') return
    unlockAudio()
    setRunning(true)
    setThumbs([])
    const shots: HTMLCanvasElement[] = []
    const urls: string[] = []

    for (let i = 0; i < TOTAL; i++) {
      setShotNo(i + 1)
      for (let c = 3; c >= 1; c--) {
        setCount(c)
        beep(c === 1 ? 988 : 660, 0.12, 0.07)
        await wait(950)
        if (cancelled.current) return
      }
      setCount(null)

      const photo = capture(half ? FRAME_W / 2 : FRAME_W, FRAME_H, filter)
      if (!photo) {
        setRunning(false)
        return
      }
      shutter()
      setFlash(true)
      setTimeout(() => setFlash(false), 200)
      shots.push(photo)
      urls.push(photo.toDataURL('image/jpeg', 0.6))
      setThumbs([...urls])

      await wait(i < TOTAL - 1 ? 1400 : 1000)
      if (cancelled.current) return
    }
    onDone(shots, filterId)
  }

  const caption = !running
    ? 'Take the shot'
    : count !== null
      ? `Frame ${shotNo} of ${TOTAL}`
      : 'Hold that pose'

  return (
    <motion.div
      className="mx-auto flex h-full w-full max-w-[640px] flex-col items-center overflow-y-auto px-4 pb-6 pt-[84px]"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20, transition: { duration: 0.35 } }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mb-3 flex w-full items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          disabled={running}
          className="font-label text-[12px] uppercase tracking-[0.3em] text-champagne/80 transition-opacity hover:text-champagne disabled:opacity-30"
        >
          &lsaquo; Back
        </button>
        <span className="font-label text-[12px] uppercase tracking-[0.3em] text-gold">{half ? 'Half & Half' : 'Solo'}</span>
        <span className="w-12" />
      </div>

      <div className="relative w-full rounded-[28px] border border-gold/50 bg-[#1b0709] p-3 shadow-[0_30px_80px_rgba(0,0,0,0.6)] sm:p-4">
        <div aria-hidden className="pointer-events-none absolute inset-[5px] rounded-[24px] border border-gold/20" />
        <Screw className="left-3 top-3" />
        <Screw className="right-3 top-3" />
        <Screw className="bottom-3 left-3" />
        <Screw className="bottom-3 right-3" />

        <div className="mb-3 flex items-center justify-between px-3 pt-1">
          <div className="flex items-center gap-2">
            <motion.span
              className="h-2.5 w-2.5 rounded-full bg-velvet"
              animate={running ? { opacity: [1, 0.3, 1], boxShadow: ['0 0 10px #ff3b3b', '0 0 2px #8E1B2C', '0 0 10px #ff3b3b'] } : { opacity: 0.4 }}
              transition={{ duration: 1, repeat: running ? Infinity : 0 }}
            />
            <span className="font-label text-[10px] uppercase tracking-[0.3em] text-champagne/70">
              {running ? 'On air' : 'Standby'}
            </span>
          </div>
          <span className="font-label text-[10px] uppercase tracking-[0.35em] text-gold/80">Curtain Call &middot; No. 4</span>
        </div>

        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl border-[3px] border-gold/60 bg-black">
          <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`absolute inset-y-0 h-full w-1/2 object-cover ${guide ? 'right-0' : half ? 'left-0' : 'left-0 !w-full'}`}
                style={{ transform: 'scaleX(-1)', filter: cssFilter(filter), transition: 'filter 0.4s ease' }}
              />
              {half && guide && (
                <img
                  src={guide[Math.max(shotNo - 1, 0)].toDataURL()}
                  alt="Their half"
                  className="absolute inset-y-0 left-0 h-full w-1/2 object-cover"
                />
              )}
              {half && !guide && (
                <div className="absolute inset-y-0 right-0 grid w-1/2 place-items-center border-l border-dashed border-gold font-display italic text-champagne/60">
                  Their half
                </div>
              )}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: 'radial-gradient(ellipse at center, transparent 60%, rgba(20,4,6,0.55))' }}
          />
          <Corner className="left-3 top-3 border-l-2 border-t-2" />
          <Corner className="right-3 top-3 border-r-2 border-t-2" />
          <Corner className="bottom-3 left-3 border-b-2 border-l-2" />
          <Corner className="bottom-3 right-3 border-b-2 border-r-2" />

          <AnimatePresence>
            {camStatus !== 'ready' && (
              <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-espresso/90 px-6 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {camStatus === 'starting' ? (
                  <motion.p
                    className="font-display text-lg italic text-champagne"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.6, repeat: Infinity }}
                  >
                    Warming up the lens&hellip;
                  </motion.p>
                ) : (
                  <>
                    <p className="font-display text-base italic text-champagne">{camError}</p>
                    <button
                      type="button"
                      onClick={camRetry}
                      className="border border-gold px-5 py-2 font-label text-[12px] uppercase tracking-[0.25em] text-cream hover:bg-gold hover:text-espresso"
                    >
                      Try again
                    </button>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {running && (
            <div className="absolute left-3 top-3 z-10 bg-espresso/70 px-2 py-0.5 font-type text-xs text-champagne">
              {shotNo}/{TOTAL}
            </div>
          )}

          <AnimatePresence mode="wait">
            {count !== null && (
              <motion.span
                key={count}
                className="absolute inset-0 grid place-items-center font-display text-[min(32vw,150px)] italic leading-none text-champagne"
                style={{ textShadow: '0 0 40px rgba(0,0,0,0.7), 0 0 18px rgba(200,162,74,0.6)' }}
                initial={{ opacity: 0, scale: 1.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
              >
                {count}
              </motion.span>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {flash && (
              <motion.div
                className="absolute inset-0 bg-white"
                initial={{ opacity: 0.95 }}
                animate={{ opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              />
            )}
          </AnimatePresence>
        </div>

        <div className="mt-3 grid grid-cols-4 gap-2">
          {Array.from({ length: TOTAL }, (_, i) => (
            <div
              key={i}
              className="relative aspect-[3/2] overflow-hidden rounded-[3px] border border-dashed border-gold/40 bg-black/30"
            >
              {thumbs[i] ? (
                <motion.img
                  src={thumbs[i]}
                  alt={`Photo ${i + 1}`}
                  className="h-full w-full object-cover"
                  initial={{ scale: 1.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                />
              ) : (
                <span className="absolute inset-0 grid place-items-center font-type text-xs text-gold/50">{i + 1}</span>
              )}
            </div>
          ))}
        </div>

        <div
          role="radiogroup"
          hidden={Boolean(guide)}
          aria-label="Filter"
          className="mt-4 flex items-center justify-between gap-1 rounded-full border border-gold/30 bg-black/30 p-1"
        >
          {FILTERS.map((f) => {
            const active = f.id === filterId
            return (
              <button
                key={f.id}
                type="button"
                role="radio"
                aria-checked={active}
                disabled={running}
                onClick={() => setFilterId(f.id)}
                className={`relative flex-1 rounded-full px-0.5 py-2 font-label text-[10px] uppercase tracking-[0.08em] transition-colors min-[400px]:text-[11px] min-[400px]:tracking-[0.14em] sm:text-[12px] sm:tracking-[0.18em] ${active ? 'text-espresso' : 'text-champagne/80 hover:text-champagne'} disabled:opacity-60`}
              >
                {active && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-gold"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{f.name}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-5 flex flex-col items-center pb-1">
          <motion.button
            type="button"
            onClick={run}
            aria-label="Take the shot"
            disabled={running || camStatus !== 'ready'}
            className="grid h-[76px] w-[76px] place-items-center rounded-full border-[3px] border-gold bg-[#1b0709] disabled:opacity-60"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
          >
            <span className="block h-[56px] w-[56px] rounded-full bg-velvet shadow-[inset_0_-6px_10px_rgba(0,0,0,0.4),inset_0_4px_8px_rgba(255,255,255,0.2)]" />
          </motion.button>
          <p className="mt-2 font-label text-[11px] uppercase tracking-[0.3em] text-champagne/80">{caption}</p>
        </div>
      </div>
    </motion.div>
  )
}