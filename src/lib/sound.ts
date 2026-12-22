let ctx: AudioContext | null = null
let muted = false

try {
  muted = localStorage.getItem('cc-muted') === '1'
} catch {
  muted = false
}

export const isMuted = () => muted

export function setMuted(next: boolean) {
  muted = next
  try {
    localStorage.setItem('cc-muted', next ? '1' : '0')
  } catch {
    /* storage can be unavailable; the toggle still works for this visit */
  }
}

export function unlockAudio() {
  try {
    if (!ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      ctx = new AC()
    }
    if (ctx.state === 'suspended') void ctx.resume()
  } catch {
    ctx = null
  }
}

export function beep(freq: number, dur = 0.12, vol = 0.08) {
  if (muted || !ctx) return
  const t = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.value = freq
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  osc.connect(gain).connect(ctx.destination)
  osc.start(t)
  osc.stop(t + dur + 0.02)
}

function noise(dur: number, type: BiquadFilterType, freq: number, q: number, vol: number, delay = 0) {
  if (muted || !ctx) return
  const t = ctx.currentTime + delay
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur))
  const buf = ctx.createBuffer(1, len, ctx.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
  const src = ctx.createBufferSource()
  src.buffer = buf
  const filter = ctx.createBiquadFilter()
  filter.type = type
  filter.frequency.value = freq
  filter.Q.value = q
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(vol, t)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  src.connect(filter).connect(gain).connect(ctx.destination)
  src.start(t)
}

export function shutter() {
  noise(0.05, 'highpass', 2600, 0.7, 0.3)
  noise(0.1, 'lowpass', 900, 0.7, 0.35, 0.07)
}

export function printTick() {
  noise(0.11, 'bandpass', 1500, 2, 0.16)
  beep(160, 0.07, 0.04)
}

export function chime() {
  beep(784, 0.35, 0.06)
  setTimeout(() => beep(1175, 0.5, 0.05), 140)
}