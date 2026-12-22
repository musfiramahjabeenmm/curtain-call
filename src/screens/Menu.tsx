import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

interface Props {
  onSolo: () => void
}

const NOTCH = {
  WebkitMask:
    'radial-gradient(circle 14px at 0 50%, #0000 98%, #000) left / 51% 100% no-repeat, radial-gradient(circle 14px at 100% 50%, #0000 98%, #000) right / 51% 100% no-repeat',
  mask: 'radial-gradient(circle 14px at 0 50%, #0000 98%, #000) left / 51% 100% no-repeat, radial-gradient(circle 14px at 100% 50%, #0000 98%, #000) right / 51% 100% no-repeat',
} as const

function Ticket({
  number,
  title,
  line,
  foot,
  tilt,
  index,
  onClick,
  stamp,
  shake,
}: {
  number: string
  title: string
  line: string
  foot: string
  tilt: number
  index: number
  onClick: () => void
  stamp?: string
  shake?: number
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="relative block w-full text-left"
      initial={{ opacity: 0, y: 40, rotate: tilt * 3 }}
      animate={
        shake
          ? { opacity: 1, y: 0, rotate: [tilt, tilt - 1.6, tilt + 1.6, tilt - 1, tilt] }
          : { opacity: 1, y: 0, rotate: tilt }
      }
      transition={shake ? { duration: 0.45 } : { delay: 0.25 + index * 0.18, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, rotate: 0, transition: { duration: 0.25 } }}
      whileTap={{ scale: 0.98 }}
      key={shake}
    >
      <div className="bg-cream px-7 py-6 text-ink shadow-[0_18px_40px_rgba(0,0,0,0.5)]" style={NOTCH}>
        <div className="flex items-center justify-between font-label text-[11px] uppercase tracking-[0.3em] text-velvet">
          <span>Admit one</span>
          <span className="font-type tracking-normal text-ink/70">No. {number}</span>
        </div>
        <h2 className="mt-3 font-display text-[40px] leading-none text-burgundy">{title}</h2>
        <p className="mt-2 font-display text-[15px] italic text-ink/80">{line}</p>
        <div className="my-4 border-t-2 border-dashed border-gold" />
        <p className="font-label text-[11px] uppercase tracking-[0.25em] text-ink/70">{foot}</p>
      </div>
      {stamp && (
        <span className="absolute right-4 top-[62px] rotate-6 border-2 border-velvet px-2 py-0.5 font-label text-[10px] uppercase tracking-[0.25em] text-velvet">
          {stamp}
        </span>
      )}
    </motion.button>
  )
}

export default function Menu({ onSolo }: Props) {
  const [halfTaps, setHalfTaps] = useState(0)

  return (
    <motion.div
      className="mx-auto flex h-full max-w-3xl flex-col items-center justify-center overflow-y-auto px-6 pb-8 pt-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20, transition: { duration: 0.35 } }}
      transition={{ duration: 0.6 }}
    >
      <motion.p
        className="font-label text-[12px] uppercase tracking-[0.45em] text-gold"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        Tonight&rsquo;s programme
      </motion.p>
      <motion.h1
        className="mb-8 mt-2 text-center font-display text-4xl italic text-champagne sm:text-5xl"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Choose your act
      </motion.h1>

      <div className="grid w-full gap-6 sm:grid-cols-2">
        <Ticket
          index={0}
          number="01"
          title="Solo"
          line="one chair, four frames"
          foot="Download your strip"
          tilt={-1.2}
          onClick={onSolo}
        />
        <Ticket
          index={1}
          number="02"
          title="Half & Half"
          line="two of you, one strip"
          foot="Share a link, finish it together"
          tilt={1.2}
          stamp="Next act"
          shake={halfTaps}
          onClick={() => setHalfTaps((n) => n + 1)}
        />
      </div>

      <div className="mt-6 h-6 text-center">
        <AnimatePresence>
          {halfTaps > 0 && (
            <motion.p
              className="font-display text-sm italic text-champagne/80"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              Half &amp; Half opens once the link backend is connected. Solo is ready now.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}