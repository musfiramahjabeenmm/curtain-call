import { motion } from 'framer-motion'

interface Props {
  onSolo: () => void
  onHalf: () => void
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
}: {
  number: string
  title: string
  line: string
  foot: string
  tilt: number
  index: number
  onClick: () => void
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="relative block w-full text-left"
      initial={{ opacity: 0, y: 40, rotate: tilt * 3 }}
      animate={{ opacity: 1, y: 0, rotate: tilt }}
      transition={{ delay: 0.25 + index * 0.18, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, rotate: 0, transition: { duration: 0.25 } }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="bg-cream px-6 py-4 text-ink shadow-[0_18px_40px_rgba(0,0,0,0.5)] sm:px-7 sm:py-6" style={NOTCH}>
        <div className="flex items-center justify-between font-label text-[10px] uppercase tracking-[0.3em] text-velvet sm:text-[11px]">
          <span>Admit one</span>
          <span className="font-type tracking-normal text-ink/70">No. {number}</span>
        </div>
        <h2 className="mt-2 font-display text-[30px] leading-none text-burgundy sm:mt-3 sm:text-[40px]">{title}</h2>
        <p className="mt-1 font-display text-[13px] italic text-ink/80 sm:mt-2 sm:text-[15px]">{line}</p>
        <div className="my-3 border-t-2 border-dashed border-gold sm:my-4" />
        <p className="font-label text-[10px] uppercase tracking-[0.2em] text-ink/70 sm:text-[11px] sm:tracking-[0.25em]">{foot}</p>
      </div>
    </motion.button>
  )
}

export default function Menu({ onSolo, onHalf }: Props) {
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
        Your booth awaits
      </motion.p>
      <motion.h1
        className="mb-6 mt-2 text-center font-display text-4xl italic text-champagne sm:mb-8 sm:text-5xl"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Choose your act
      </motion.h1>

      <div className="grid w-full max-w-[300px] gap-4 sm:max-w-none sm:grid-cols-2 sm:gap-6">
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
          onClick={onHalf}
        />
      </div>
    </motion.div>
  )
}