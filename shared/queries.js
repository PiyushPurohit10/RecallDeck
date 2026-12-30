export function select(cards, day, filters = {}) {
  const query = filters.query?.toLowerCase().trim()
  return cards.filter(c => (!filters.due || c.due <= day)
    && (!filters.level || c.level === filters.level)
    && (!filters.topic || c.topic === filters.topic)
    && (!query || [c.title, c.topic, c.notes].some(s => s.toLowerCase().includes(query))))
    .sort((a, b) => a.due.localeCompare(b.due) || a.title.localeCompare(b.title))
}

export function topics(cards) {
  return [...new Set(cards.map(c => c.topic))].sort()
}
