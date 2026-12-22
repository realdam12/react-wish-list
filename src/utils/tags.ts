import type { Wish } from '../type'

export function cleanTag(text: string): string {
  return text.trim().replace(/^#+/, '').trim()
}

export function suggestedTags(wishes: Wish[], selected: string[], draft: string): string[] {
  const query = cleanTag(draft).toLowerCase()
  const tags = new Set(wishes.flatMap((wish) => wish.tags))
  return [...tags]
    .filter((tag) => !selected.includes(tag) && tag.toLowerCase().includes(query))
    .slice(0, 6)
}
