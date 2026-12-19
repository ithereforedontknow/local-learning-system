import { del, get, keys, set } from './storage'

/* Notes live only on this device. They are not part of synced progress. */
const P = 'note:'

export async function getNote(topicId: string): Promise<string> {
  return (await get<string>(P + topicId).catch(() => undefined)) ?? ''
}

export async function saveNote(topicId: string, text: string): Promise<void> {
  if (text.trim()) await set(P + topicId, text)
  else await del(P + topicId)
}

export async function appendNote(topicId: string, text: string): Promise<void> {
  const cur = await getNote(topicId)
  await saveNote(topicId, cur ? `${cur}\n\n${text}` : text)
}

export async function allNotes(): Promise<Record<string, string>> {
  const out: Record<string, string> = {}
  const ids = (await keys().catch(() => [] as string[])).filter((k) => k.startsWith(P))
  await Promise.all(
    ids.map(async (k) => {
      const v = await get<string>(k)
      if (v) out[k.slice(P.length)] = v
    }),
  )
  return out
}
