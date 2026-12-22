export type FilterId = 'original' | 'noir' | 'sepia' | 'faded' | 'warm'

type OpName = 'gray' | 'sepia' | 'saturate' | 'contrast' | 'brightness'
interface Op {
  t: OpName
  v: number
}

export interface FilterDef {
  id: FilterId
  name: string
  ops: Op[]
}

// One list of operations drives both the live CSS preview and the pixel
// pipeline used for the saved photos, so every browser (Safari included)
// gives the same result on the strip as in the viewfinder.
export const FILTERS: FilterDef[] = [
  { id: 'original', name: 'Original', ops: [] },
  {
    id: 'noir',
    name: 'Noir',
    ops: [
      { t: 'gray', v: 1 },
      { t: 'contrast', v: 1.2 },
      { t: 'brightness', v: 1.05 },
    ],
  },
  {
    id: 'sepia',
    name: 'Sepia',
    ops: [
      { t: 'sepia', v: 0.9 },
      { t: 'contrast', v: 1.05 },
      { t: 'brightness', v: 1.02 },
    ],
  },
  {
    id: 'faded',
    name: 'Faded',
    ops: [
      { t: 'sepia', v: 0.3 },
      { t: 'saturate', v: 0.8 },
      { t: 'contrast', v: 0.9 },
      { t: 'brightness', v: 1.1 },
    ],
  },
  {
    id: 'warm',
    name: 'Warm',
    ops: [
      { t: 'sepia', v: 0.25 },
      { t: 'saturate', v: 1.3 },
      { t: 'contrast', v: 1.05 },
      { t: 'brightness', v: 1.03 },
    ],
  },
]

const CSS_NAMES: Record<OpName, string> = {
  gray: 'grayscale',
  sepia: 'sepia',
  saturate: 'saturate',
  contrast: 'contrast',
  brightness: 'brightness',
}

export function cssFilter(f: FilterDef): string {
  if (f.ops.length === 0) return 'none'
  return f.ops.map((o) => `${CSS_NAMES[o.t]}(${o.v})`).join(' ')
}

const clamp = (n: number) => (n < 0 ? 0 : n > 255 ? 255 : n)

export function applyFilter(img: ImageData, f: FilterDef): void {
  if (f.ops.length === 0) return
  const d = img.data
  for (let i = 0; i < d.length; i += 4) {
    let r = d[i]
    let g = d[i + 1]
    let b = d[i + 2]
    for (const op of f.ops) {
      let nr = r
      let ng = g
      let nb = b
      switch (op.t) {
        case 'gray': {
          const k = 1 - Math.min(1, op.v)
          nr = (0.2126 + 0.7874 * k) * r + (0.7152 - 0.7152 * k) * g + (0.0722 - 0.0722 * k) * b
          ng = (0.2126 - 0.2126 * k) * r + (0.7152 + 0.2848 * k) * g + (0.0722 - 0.0722 * k) * b
          nb = (0.2126 - 0.2126 * k) * r + (0.7152 - 0.7152 * k) * g + (0.0722 + 0.9278 * k) * b
          break
        }
        case 'sepia': {
          const k = 1 - Math.min(1, op.v)
          nr = (0.393 + 0.607 * k) * r + (0.769 - 0.769 * k) * g + (0.189 - 0.189 * k) * b
          ng = (0.349 - 0.349 * k) * r + (0.686 + 0.314 * k) * g + (0.168 - 0.168 * k) * b
          nb = (0.272 - 0.272 * k) * r + (0.534 - 0.534 * k) * g + (0.131 + 0.869 * k) * b
          break
        }
        case 'saturate': {
          const s = op.v
          nr = (0.213 + 0.787 * s) * r + (0.715 - 0.715 * s) * g + (0.072 - 0.072 * s) * b
          ng = (0.213 - 0.213 * s) * r + (0.715 + 0.285 * s) * g + (0.072 - 0.072 * s) * b
          nb = (0.213 - 0.213 * s) * r + (0.715 - 0.715 * s) * g + (0.072 + 0.928 * s) * b
          break
        }
        case 'contrast': {
          nr = (r - 127.5) * op.v + 127.5
          ng = (g - 127.5) * op.v + 127.5
          nb = (b - 127.5) * op.v + 127.5
          break
        }
        case 'brightness': {
          nr = r * op.v
          ng = g * op.v
          nb = b * op.v
          break
        }
      }
      r = clamp(nr)
      g = clamp(ng)
      b = clamp(nb)
    }
    d[i] = r
    d[i + 1] = g
    d[i + 2] = b
  }
}