export const levels = ['Easy', 'Medium', 'Hard']
export const fields = { title: 100, topic: 40, hint: 240, notes: 3000, link: 500 }

export function parseCard(raw) {
  const result = {}
  for (const [name, limit] of Object.entries(fields)) {
    const value = raw?.[name] ?? ''
    if (typeof value !== 'string' || value.trim().length > limit)
      throw new RangeError('Invalid ' + name + ' (max ' + limit + ' characters).')
    result[name] = value.trim()
  }
  if (!result.title || !result.topic) throw new RangeError('Enter a title and topic.')
  if (!levels.includes(raw.level)) throw new RangeError('Choose a difficulty.')
  if (result.link) {
    let url
    try { url = new URL(result.link) } catch { throw new RangeError('Enter a valid HTTPS link.') }
    if (url.protocol !== 'https:' || url.username || url.password)
      throw new RangeError('Use HTTPS links without credentials.')
  }
  return { ...result, level: raw.level }
}
