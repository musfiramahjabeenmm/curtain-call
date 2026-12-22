import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { composeStrip } from '../lib/strip'
import { chime, printTick } from '../lib/sound'

const STEPS = 9
const DURATION = 7.5
const pct = (i: number) => `${-100 + (i * 100) / STEPS}%`

// Stuttering push-and-pause keyframes, like a printer feeding the strip out.
const times: number[] = []
const ys: string[] = []
for (let i = 0; i < STEPS; i++) {
  times.push(i / STEPS)
  ys.push(pct(i))
  times.push(i / STEPS + 0.55 / STEPS)
  ys.push(pct(i + 1))
}
times.push(1)
ys.push('0%')

interface Props {
  shots: HTMLCanvasElement[]
  onRestart: () => void
}

export default function Result({ shots, onRestart }: Props) {
  const [url, setUrl] = useState<string | null>(null)
  const [error, setError] = useState(false)
  const [done, setDone] = useState(false)
  const timers = useRef<number[]>([])

  useEffect(() => {
    let alive = true
    let made: string | null = null
    composeStrip(shots)
      .then(async (blob) => {
        await new Promise((r) => setTimeout(r, 500))
        if (!alive) return
        made = URL.createObjectURL(blob)
        setUrl(made)
      })
      .catch(() => alive && setError(true))
    return () => {
      alive = false
      if (made) URL.revokeObjectURL(made)
    }
  }, [shots])

  useEffect(() => {
    if (!url) return
    timers.current = Array.from({ length: STEPS }, (_, i) =>
      window.setTimeout(printTick, (i / STEPS) * DURATION * 1000),
    )
    return () => timers.current.forEach((t) => window.clearTimeout(t))
  }, [url])

  const download = () => {
    if (!url) return
    const a = document.createElement('a')
    a.href = url
    a.download = 'curtain-call-strip.png'
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  return (
    <motion.div
      className="mx-auto grid h-full w-full max-w-[520px] grid-rows-[auto_minmax(0,1fr)_auto] px-4 pb-5 pt-[84px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
      transition={{ duration: 0.6 }}
    >
      <div className="relative z-10 mx-auto w-[min(420px,92%)]">
        <div className="rounded-t-2xl border border-b-0 border-gold/60 bg-[#1b0709] px-5 pb-3 pt-3 text-center">
          <p className="font-label text-[11px] uppercase tracking-[0.35em] text-champagne/80">
            {done ? 'Your strip is ready' : url ? 'Printing your strip' : 'Developing your photographs'}
          </p>
        </div>
        <div className="relative h-3 rounded-b-md border border-gold/60 bg-black shadow-[0_6px_14px_rgba(0,0,0,0.6)]">
          <motion.span
            aria-hidden
            className="absolute inset-x-3 top-1/2 h-px -translate-y-1/2 bg-champagne"
            animate={{ opacity: url && !done ? [0.3, 1, 0.3] : 0.25 }}
            transition={{ duration: 0.9, repeat: url && !done ? Infinity : 0 }}
          />
        </div>
      </div>

      <div className="relative -mt-0.5 flex min-h-0 justify-center overflow-hidden">
        {url && (
          <motion.div
            className="h-full"
            initial={{ y: '-100%' }}
            animate={{ y: ys }}
            transition={{ duration: DURATION, times, ease: 'easeInOut' }}
            onAnimationComplete={() => {
              setDone(true)
              chime()
            }}
          >
            <img
              src={url}
              alt="Your finished photobooth strip"
              className="h-full w-auto object-contain shadow-[0_24px_50px_rgba(0,0,0,0.55)]"
            />
          </motion.div>
        )}
        {!url && !error && (
          <motion.p
            className="mt-10 font-display text-lg italic text-champagne"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          >
            One moment&hellip;
          </motion.p>
        )}
        {error && (
          <p className="mt-10 font-display text-lg italic text-champagne">
            The strip could not be built. Please try again.
          </p>
        )}
      </div>

      <div className="flex h-[88px] flex-col items-center justify-end gap-2">
        {done && (
          <>
            <motion.button
              type="button"
              onClick={download}
              className="border border-gold bg-velvet px-9 py-3 font-label text-[13px] uppercase tracking-[0.3em] text-cream transition-colors hover:bg-gold hover:text-espresso"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              Download strip
            </motion.button>
            <motion.button
              type="button"
              onClick={onRestart}
              className="font-display text-sm italic text-champagne/70 hover:text-champagne"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Back to the curtain
            </motion.button>
          </>
        )}
      </div>
    </motion.div>
  )
}