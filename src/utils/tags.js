export function cleanTag(text) {
  return text.trim().replace(/^#+/, '').trim()
}

export function suggestedTags(wishes, selected, draft) {
  const query = cleanTag(draft).toLowerCase()
  const tags = new Set(wishes.flatMap((wish) => wish.tags))
  return [...tags]
    .filter((tag) => !selected.includes(tag) && tag.toLowerCase().includes(query))
    .slice(0, 6)
}
