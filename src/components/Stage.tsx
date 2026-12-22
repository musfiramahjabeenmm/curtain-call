import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 0.9  0 0 0 0 0.7  0 0 0 0.5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")"

export default function Stage({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-dvh w-full overflow-hidden bg-espresso">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 28%, rgba(230,211,163,0.20), rgba(230,211,163,0.05) 45%, transparent 70%)',
        }}
        animate={{ opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-screen"
        style={{ backgroundImage: GRAIN }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55))' }}
      />

      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-30">
        <div className="h-11 border-b-2 border-gold bg-burgundy shadow-[0_6px_18px_rgba(0,0,0,0.5)]" />
        <div
          className="h-4"
          style={{
            background:
              'radial-gradient(circle at 50% 0, #5E0B15 0 13px, transparent 14px) 0 0 / 28px 16px repeat-x',
          }}
        />
      </div>

      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}