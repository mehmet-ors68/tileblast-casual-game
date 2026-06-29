import { Cell, Color } from '../types'

const COLORS: Color[] = ['RED', 'BLUE', 'YELLOW', 'GREEN', 'PURPLE']

function randomColor(): Color {
  return COLORS[Math.floor(Math.random() * COLORS.length)]
}

export function applyGravity(grid: Cell[][]): Cell[][] {
  const rows = grid.length
  const cols = grid[0].length
  const newGrid: Cell[][] = grid.map(row => row.map(cell => ({ ...cell })))

  for (let col = 0; col < cols; col++) {
    const balloonRows = new Set<number>()
    for (let row = 0; row < rows; row++) {
      if (newGrid[row][col].type === 'BALLOON') balloonRows.add(row)
    }

    // Build segments between balloon barriers
    const segments: [number, number][] = []
    let segStart = 0
    for (let row = 0; row <= rows; row++) {
      if (row === rows || balloonRows.has(row)) {
        if (row > segStart) segments.push([segStart, row - 1])
        segStart = row + 1
      }
    }

    // Gravity per segment: blocks fall to bottom, new blocks fill from top
    for (const [start, end] of segments) {
      const existingBlocks: Cell[] = []
      for (let row = end; row >= start; row--) {
        if (newGrid[row][col].type === 'BLOCK') {
          existingBlocks.push(newGrid[row][col])
        }
      }

      let blockIdx = 0
      for (let row = end; row >= start; row--) {
        if (blockIdx < existingBlocks.length) {
          newGrid[row][col] = existingBlocks[blockIdx++]
        } else {
          newGrid[row][col] = {
            id: `new-${row}-${col}-${Date.now()}-${Math.random()}`,
            type: 'BLOCK',
            color: randomColor(),
          }
        }
      }
    }
  }

  return newGrid
}
