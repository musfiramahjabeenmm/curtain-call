import { useCallback, useEffect, useRef, useState } from 'react'
import { applyFilter, type FilterDef } from './filters'

export type CameraStatus = 'starting' | 'ready' | 'error'

function friendlyError(e: unknown): string {
  const name = e instanceof DOMException ? e.name : ''
  if (name === 'NotAllowedError' || name === 'SecurityError')
    return 'The camera is blocked. Allow it from the address bar, then try again.'
  if (name === 'NotFoundError' || name === 'OverconstrainedError')
    return 'No camera was found on this device.'
  if (name === 'NotReadableError') return 'Another app is using the camera. Close it and try again.'
  if (e instanceof Error && e.message) return e.message
  return 'The camera could not start.'
}

export function useCamera() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const [status, setStatus] = useState<CameraStatus>('starting')
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error('This browser cannot open the camera. Try Chrome or Safari over HTTPS.')
        }
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 960 } },
          audio: false,
        })
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop())
          return
        }
        streamRef.current = stream
        const v = videoRef.current
        if (v) {
          v.srcObject = stream
          await v.play().catch(() => undefined)
        }
        if (!cancelled) setStatus('ready')
      } catch (e) {
        if (!cancelled) {
          setError(friendlyError(e))
          setStatus('error')
        }
      }
    })()
    return () => {
      cancelled = true
      streamRef.current?.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
  }, [attempt])

    const retry = useCallback(() => {
    setStatus('starting')
    setError('')
    setAttempt((n) => n + 1)
  }, [])

  // Grabs the current frame, mirrored like the preview, cropped to w:h and filtered.
  const capture = useCallback((w: number, h: number, filter: FilterDef) => {
    const v = videoRef.current
    if (!v || !v.videoWidth) return null
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    const ctx = c.getContext('2d', { willReadFrequently: true })
    if (!ctx) return null
    const videoRatio = v.videoWidth / v.videoHeight
    const targetRatio = w / h
    let sw = v.videoWidth
    let sh = v.videoHeight
    let sx = 0
    let sy = 0
    if (videoRatio > targetRatio) {
      sw = sh * targetRatio
      sx = (v.videoWidth - sw) / 2
    } else {
      sh = sw / targetRatio
      sy = (v.videoHeight - sh) / 2
    }
    ctx.save()
    ctx.translate(w, 0)
    ctx.scale(-1, 1)
    ctx.drawImage(v, sx, sy, sw, sh, 0, 0, w, h)
    ctx.restore()
    const data = ctx.getImageData(0, 0, w, h)
    applyFilter(data, filter)
    ctx.putImageData(data, 0, 0)
    return c
  }, [])

  return { videoRef, status, error, retry, capture }
}