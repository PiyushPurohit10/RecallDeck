const formatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit'
})

export function today(instant = new Date()) {
  const parts = Object.fromEntries(formatter.formatToParts(instant).map(p => [p.type, p.value]))
  return [parts.year, parts.month, parts.day].join('-')
}

export function shift(day, delta) {
  const date = new Date(day + 'T00:00:00Z')
  date.setUTCDate(date.getUTCDate() + delta)
  return date.toISOString().slice(0, 10)
}

export const daysBetween = (from, to) => Math.round((Date.parse(to) - Date.parse(from)) / 86400000)
