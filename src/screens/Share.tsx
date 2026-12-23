import { useState } from 'react'
import { createSession } from '../lib/session'
import type { FilterId } from '../lib/filters'

interface Props {
  shots: HTMLCanvasElement[]
  filter: FilterId
  onRestart: () => void
}

const BUTTON = 'border border-gold bg-velvet px-9 py-3 font-label text-[13px] uppercase tracking-[0.3em] text-cream'

export default function Share({ shots, filter, onRestart }: Props) {
  const [link, setLink] = useState('')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)

  const create = async () => {
    setBusy(true)
    setNote('')
    try {
      setLink(await createSession(filter, shots))
    } catch (e) {
      console.error(e)
      setNote('Could not create the link. Please try again.')
    }
    setBusy(false)
  }

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: 'Curtain Call', url: link })
      else {
        await navigator.clipboard.writeText(link)
        setNote('Link copied')
      }
    } catch {
      /* share sheet closed */
    }
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 px-6 text-center">
      <h1 className="font-display text-4xl italic text-champagne">Your half is ready</h1>
      {link && (
          <div className="flex w-full max-w-md items-center gap-2 rounded-lg border border-gold/60 bg-black/30 p-2 pl-4">
            <span className="min-w-0 flex-1 truncate text-left font-type text-sm text-cream">{link}</span>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(link)
                  setNote('Link copied')
                } catch {
                  setNote('Could not copy. Please use Share link.')
                }
              }}
              className="rounded-md border border-gold px-3 py-1.5 font-label text-[11px] uppercase tracking-[0.2em] text-champagne transition hover:scale-105 hover:bg-gold hover:text-espresso"
            >
              Copy
            </button>
          </div>
        )}
      <button type="button" className={BUTTON} disabled={busy} onClick={link ? share : create}>
        {link ? 'Share link' : busy ? 'Creating…' : 'Create link'}
      </button>
      <p className="font-display text-sm italic text-champagne">{note}</p>
      <button type="button" className="font-display text-sm italic text-champagne/70" onClick={onRestart}>
        Back to the curtain
      </button>
    </div>
  )
}