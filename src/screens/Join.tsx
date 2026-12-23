import { useEffect, useState } from 'react'
import Booth from './Booth'
import Result from './Result'
import { finishSession, getSession, loadPhotos, type Session } from '../lib/session'

function merge(a: HTMLCanvasElement[], b: HTMLCanvasElement[]) {
  return a.map((left, i) => {
    const c = document.createElement('canvas')
    c.width = left.width * 2
    c.height = left.height
    const ctx = c.getContext('2d')
    ctx?.drawImage(left, 0, 0)
    ctx?.drawImage(b[i], left.width, 0)
    return c
  })
}

export default function Join({ id, onExit }: { id: string; onExit: () => void }) {
  const [session, setSession] = useState<Session | null>(null)
  const [guide, setGuide] = useState<HTMLCanvasElement[]>([])
  const [full, setFull] = useState<HTMLCanvasElement[]>([])
  const [started, setStarted] = useState(false)
  const [message, setMessage] = useState('Fetching your strip…')

  useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        const s = await getSession(id)
        if (!s) {
          if (alive) setMessage('This link is wrong or has expired.')
          return
        }
        const a = await loadPhotos(s.a_paths)
        const b = s.b_paths ? await loadPhotos(s.b_paths) : null
        if (!alive) return
        if (b) setFull(merge(a, b))
        setGuide(a)
        setSession(s)
        setMessage('')
      } catch (e) {
        console.error(e)
        if (alive) setMessage('Could not open this link.')
      }
    })()
    return () => {
      alive = false
    }
  }, [id])

  const save = async (shots: HTMLCanvasElement[]) => {
    setMessage('Joining your halves…')
    try {
      await finishSession(id, shots)
      setFull(merge(guide, shots))
      setMessage('')
    } catch (e) {
      console.error(e)
      setMessage('Could not save your half. Please reopen the link.')
    }
  }

  if (full.length) return <Result shots={full} onRestart={onExit} />

  if (message || !session)
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="font-display text-xl italic text-champagne">{message}</p>
        <button type="button" className="font-display text-sm italic text-champagne/70" onClick={onExit}>
          Back to the curtain
        </button>
      </div>
    )
      if (!started)
    return (
      <div className="flex h-full flex-col items-center justify-center gap-5 px-6 text-center">
        <p className="font-label text-[12px] uppercase tracking-[0.45em] text-gold">You’re invited</p>
        <h1 className="font-display text-4xl italic text-champagne">Half a strip is waiting</h1>
        <p className="font-display italic text-cream/80">Four poses from you will complete it.</p>
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="border border-gold bg-velvet px-9 py-3 font-label text-[13px] uppercase tracking-[0.3em] text-cream"
        >
          Let’s do the other half
        </button>
      </div>
    )

  return <Booth half guide={guide} lockedFilter={session.filter} onDone={save} onBack={onExit} />
}