export function filterBySpice(items, maxSpice) {
  return items.filter(
    item => (item.spiceLevel ?? 0) <= maxSpice
  )
}