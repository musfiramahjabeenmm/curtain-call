export interface Rect {
  x: number
  y: number
  w: number
  h: number
}

export interface StripTemplate {
  id: string
  name: string
  width: number
  height: number
  frames: Rect[]
  paintBackground: (ctx: CanvasRenderingContext2D) => void
  paintForeground: (ctx: CanvasRenderingContext2D) => void
}

const BURGUNDY = '#5E0B15'
const VELVET = '#8E1B2C'
const CREAM = '#F4EAD5'
const INK = '#3B2418'

const W = 840
const FRAME_W = 660
const FRAME_H = 440
const GAP = 22
const FIRST_Y = 350
const FRAME_X = (W - FRAME_W) / 2
const H = 2450

const theatreFrames: Rect[] = Array.from({ length: 4 }, (_, i) => ({
  x: FRAME_X,
  y: FIRST_Y + i * (FRAME_H + GAP),
  w: FRAME_W,
  h: FRAME_H,
}))

function setSpacing(ctx: CanvasRenderingContext2D, px: number) {
  if ('letterSpacing' in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${px}px`
}

function star(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.beginPath()
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.42
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const x = cx + Math.cos(a) * rad
    const y = cy + Math.sin(a) * rad
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
  ctx.fill()
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function ticketInfo() {
  const now = new Date()
  const row = `${'ABCDEFGH'[Math.floor(Math.random() * 8)]}${1 + Math.floor(Math.random() * 9)}`
  const show = String(1 + Math.floor(Math.random() * 24)).padStart(2, '0')
  const date = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
  const time = `${String(now.getHours()).padStart(2, '0')}.${String(now.getMinutes()).padStart(2, '0')}`
  return { row, show, date, time }
}

const theatre: StripTemplate = {
  id: 'theatre',
  name: 'Theatre ticket',
  width: W,
  height: H,
  frames: theatreFrames,

  paintBackground(ctx) {
    ctx.fillStyle = BURGUNDY
    ctx.fillRect(0, 0, W, H)

    const inner = { x: 34, y: 34, w: W - 68, h: H - 68 }
    ctx.fillStyle = CREAM
    roundRect(ctx, inner.x, inner.y, inner.w, inner.h, 22)
    ctx.fill()

    ctx.fillStyle = BURGUNDY
    for (let y = inner.y + 50; y < inner.y + inner.h - 20; y += 64) {
      ctx.beginPath()
      ctx.arc(inner.x, y, 17, 0, Math.PI * 2)
      ctx.arc(inner.x + inner.w, y, 17, 0, Math.PI * 2)
      ctx.fill()
    }

    ctx.strokeStyle = BURGUNDY
    ctx.lineWidth = 4
    roundRect(ctx, inner.x + 22, inner.y + 22, inner.w - 44, inner.h - 44, 14)
    ctx.stroke()

    ctx.fillStyle = VELVET
    star(ctx, W / 2 - 46, 106, 12)
    star(ctx, W / 2, 94, 15)
    star(ctx, W / 2 + 46, 106, 12)

    ctx.textAlign = 'center'
    ctx.textBaseline = 'alphabetic'
    ctx.fillStyle = BURGUNDY
    ctx.font = 'italic 500 92px "Playfair Display", Georgia, serif'
    setSpacing(ctx, 0)
    ctx.fillText('Curtain Call', W / 2, 205)

    const info = ticketInfo()
    const top = 236
    const bottom = 322
    const left = 78
    const right = W - 78
    ctx.lineWidth = 3
    ctx.strokeRect(left, top, right - left, bottom - top)
    ctx.beginPath()
    ctx.moveTo(left + 150, top)
    ctx.lineTo(left + 150, bottom)
    ctx.moveTo(left + 300, top)
    ctx.lineTo(left + 300, bottom)
    ctx.stroke()

    ctx.fillStyle = INK
    ctx.font = '500 20px "Oswald", sans-serif'
    setSpacing(ctx, 3)
    ctx.fillText('ROW', left + 75, top + 28)
    ctx.fillText('SHOW', left + 225, top + 28)
    setSpacing(ctx, 0)

    ctx.fillStyle = BURGUNDY
    ctx.font = '700 46px "Playfair Display", Georgia, serif'
    ctx.fillText(info.row, left + 75, bottom - 14)
    ctx.fillText(info.show, left + 225, bottom - 14)

    const cx = left + 300 + (right - left - 300) / 2
    ctx.font = '700 28px "Playfair Display", Georgia, serif'
    ctx.fillText(info.date, cx, top + 36)
    ctx.font = '400 28px "Special Elite", "Courier New", monospace'
    ctx.fillStyle = INK
    ctx.fillText(info.time, cx, bottom - 12)
  },

  paintForeground(ctx) {
    ctx.strokeStyle = BURGUNDY
    ctx.lineWidth = 6
    for (const r of theatreFrames) ctx.strokeRect(r.x - 3, r.y - 3, r.w + 6, r.h + 6)

    const lastBottom = theatreFrames[theatreFrames.length - 1].y + FRAME_H
    const ruleY = lastBottom + 36
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(FRAME_X, ruleY)
    ctx.lineTo(FRAME_X + FRAME_W, ruleY)
    ctx.moveTo(FRAME_X, ruleY + 52)
    ctx.lineTo(FRAME_X + FRAME_W, ruleY + 52)
    ctx.stroke()

    ctx.textAlign = 'center'
    ctx.fillStyle = BURGUNDY
    ctx.font = '500 21px "Oswald", sans-serif'
    setSpacing(ctx, 2.5)
    ctx.fillText('SAVE THE BEST MOMENT  \u00B7  SAVE THE BEST MOMENT', W / 2, ruleY + 34)
    setSpacing(ctx, 0)

    const baseY = ruleY + 148
    ctx.textAlign = 'left'
    ctx.font = 'italic 400 96px "Playfair Display", Georgia, serif'
    const w1 = ctx.measureText('curtain').width
    ctx.font = '800 96px "Playfair Display", Georgia, serif'
    const w2 = ctx.measureText('call.').width
    const startX = (W - (w1 + w2)) / 2
    ctx.font = 'italic 400 96px "Playfair Display", Georgia, serif'
    ctx.fillText('curtain', startX, baseY)
    ctx.font = '800 96px "Playfair Display", Georgia, serif'
    ctx.fillText('call.', startX + w1, baseY)
  },
}

export const TEMPLATES: StripTemplate[] = [theatre]

async function loadFonts() {
  if (!('fonts' in document)) return
  try {
    await Promise.all([
      document.fonts.load('italic 500 92px "Playfair Display"'),
      document.fonts.load('italic 400 96px "Playfair Display"'),
      document.fonts.load('700 46px "Playfair Display"'),
      document.fonts.load('800 96px "Playfair Display"'),
      document.fonts.load('500 21px "Oswald"'),
      document.fonts.load('400 28px "Special Elite"'),
    ])
  } catch {
    /* fall back to the system serif if the fonts cannot load */
  }
}

export async function composeStrip(
  photos: HTMLCanvasElement[],
  template: StripTemplate = TEMPLATES[0],
): Promise<Blob> {
  await loadFonts()
  const canvas = document.createElement('canvas')
  canvas.width = template.width
  canvas.height = template.height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas is not available')

  template.paintBackground(ctx)
  template.frames.forEach((rect, i) => {
    const photo = photos[i]
    if (photo) ctx.drawImage(photo, rect.x, rect.y, rect.w, rect.h)
  })
  template.paintForeground(ctx)

  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not build the strip'))), 'image/png')
  })
}