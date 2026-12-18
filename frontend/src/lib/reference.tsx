// formatRef('John', 3, [1, 14, 15, 16]) -> "John 3:1, 14-16"
export function formatRef(book: string, chapterNo: number, nums: number[]) {
  const groups: number[][] = []
  for (const n of [...nums].sort((x, y) => x - y)) {
    const g = groups[groups.length - 1]
    if (g && n === g[g.length - 1] + 1) g.push(n)
    else groups.push([n])
  }
  const parts = groups.map((g) => (g.length > 1 ? `${g[0]}-${g[g.length - 1]}` : `${g[0]}`))
  return `${book} ${chapterNo}:${parts.join(', ')}`
}