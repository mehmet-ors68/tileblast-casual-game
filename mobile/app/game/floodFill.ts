import { Cell, Color } from '../types'

export function floodFill(
  grid: Cell[][],
  startRow: number,
  startCol: number
): [number, number][] {
  const cell = grid[startRow][startCol]
  if (cell.type !== 'BLOCK' || !cell.color) return []

  const targetColor: Color = cell.color
  const rows = grid.length
  const cols = grid[0].length
  const visited = new Set<string>()
  const queue: [number, number][] = [[startRow, startCol]]
  const result: [number, number][] = []

  while (queue.length > 0) {
    const [r, c] = queue.shift()!
    const key = `${r},${c}`

    if (visited.has(key)) continue
    if (r < 0 || r >= rows || c < 0 || c >= cols) continue
    if (grid[r][c].type !== 'BLOCK' || grid[r][c].color !== targetColor) continue

    visited.add(key)
    result.push([r, c])

    queue.push([r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1])
  }

  return result
}
