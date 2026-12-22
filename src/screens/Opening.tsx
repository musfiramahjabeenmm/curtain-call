import { motion } from 'framer-motion'

const FOLDS =
  'repeating-linear-gradient(90deg,#3d060e 0px,#5E0B15 10px,#8E1B2C 24px,#6B0F1A 36px,#3d060e 50px)'

const OPEN = { delay: 0.9, duration: 2.1, ease: [0.65, 0, 0.25, 1] as const }

function Curtain({ side }: { side: 'left' | 'right' }) {
  const left = side === 'left'
  return (
    <motion.div
      aria-hidden
      className={`fixed bottom-0 top-0 z-20 ${left ? 'left-0' : 'right-0'}`}
      style={{
        width: '50.5%',
        backgroundImage: FOLDS,
        transformOrigin: left ? 'left center' : 'right center',
      }}
      initial={{ scaleX: 1 }}
      animate={{ scaleX: 0.15 }}
      transition={OPEN}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.4), transparent 22%, transparent 68%, rgba(0,0,0,0.5))',
        }}
      />
    </motion.div>
  )
}

export default function Opening({ onEnter }: { onEnter: () => void }) {
  return (
    <motion.div
      className="relative grid h-full place-items-center px-6"
      exit={{ opacity: 0, y: -24, transition: { duration: 0.45 } }}
    >
      <Curtain side="left" />
      <Curtain side="right" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.p
          className="font-label text-[12px] uppercase tracking-[0.45em] text-gold"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.8 }}
        >
          Now showing
        </motion.p>

        <motion.h1
          className="mt-2 font-script text-[clamp(54px,14vw,140px)] leading-[1.05] text-champagne"
          style={{ textShadow: '0 0 40px rgba(200,162,74,0.45)' }}
          initial={{ opacity: 0, filter: 'blur(14px)', scale: 0.94 }}
          animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
          transition={{ delay: 2.1, duration: 1.3, ease: 'easeOut' }}
        >
          Curtain Call
        </motion.h1>

        <motion.div
          aria-hidden
          className="mt-1 flex items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.9, duration: 0.6 }}
        >
          <motion.span
            className="block h-px bg-gold"
            initial={{ width: 0 }}
            animate={{ width: 72 }}
            transition={{ delay: 2.9, duration: 0.9, ease: 'easeOut' }}
          />
          <span className="block h-2 w-2 rotate-45 bg-gold" />
          <motion.span
            className="block h-px bg-gold"
            initial={{ width: 0 }}
            animate={{ width: 72 }}
            transition={{ delay: 2.9, duration: 0.9, ease: 'easeOut' }}
          />
        </motion.div>

        <motion.p
          className="mt-4 font-display text-lg italic text-champagne/90"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.1, duration: 0.8 }}
        >
          Draw the curtain, strike a pose
        </motion.p>

        <motion.button
          type="button"
          onClick={onEnter}
          className="mt-9 border border-gold bg-velvet px-10 py-3 font-label text-[13px] uppercase tracking-[0.3em] text-cream shadow-[0_0_0_4px_rgba(142,27,44,0.35)] transition-colors hover:bg-gold hover:text-espresso"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.7, duration: 0.7 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          Step inside
        </motion.button>
      </div>
    </motion.div>
  )
}