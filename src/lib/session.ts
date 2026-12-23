import { supabase } from './supabase'
import type { FilterId } from './filters'

const bucket = () => supabase.storage.from('halves')

async function upload(folder: string, side: 'a' | 'b', shots: HTMLCanvasElement[]) {
  return Promise.all(
    shots.map(async (canvas, i) => {
      const blob = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('No image'))), 'image/jpeg', 0.85),
      )
      const path = `${folder}/${side}-${i}.jpg`
      const { error } = await bucket().upload(path, blob, { contentType: 'image/jpeg' })
      if (error) throw error
      return path
    }),
  )
}

// Person A: save the left halves and get the link to share
export async function createSession(filter: FilterId, shots: HTMLCanvasElement[]) {
  const id = crypto.randomUUID()
  const paths = await upload(id, 'a', shots)
  const { error } = await supabase.rpc('create_session', { p_id: id, p_filter: filter, p_paths: paths })
  if (error) throw error
  return `${window.location.origin}/?s=${id}`
}

export interface Session {
  filter: FilterId
  a_paths: string[]
  b_paths: string[] | null
}

// Returns null if the link is wrong or expired
export async function getSession(id: string): Promise<Session | null> {
  const { data, error } = await supabase.rpc('get_session', { p_id: id })
  if (error) throw error
  return data?.[0] ?? null
}

// Person B: save the right halves
export async function finishSession(id: string, shots: HTMLCanvasElement[]) {
  const paths = await upload(crypto.randomUUID(), 'b', shots)
  const { data, error } = await supabase.rpc('finish_session', { p_id: id, p_paths: paths })
  if (error) throw error
  if (!data) throw new Error('This strip is already finished or the link has expired.')
}

export async function loadPhotos(paths: string[]) {
  return Promise.all(
    paths.map(async (path) => {
      const { data, error } = await bucket().download(path)
      if (error) throw error
      const image = await createImageBitmap(data)
      const canvas = document.createElement('canvas')
      canvas.width = image.width
      canvas.height = image.height
      canvas.getContext('2d')?.drawImage(image, 0, 0)
      return canvas
    }),
  )
}