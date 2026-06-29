import { Level } from '../types'

export const LEVELS: Level[] = [
  {
    levelNumber: 1,
    gridWidth: 7,
    gridHeight: 9,
    maxMoves: 20,
    goals: [{ type: 'BALLOON', count: 5 }],
    obstacles: [
      { row: 3, col: 1, type: 'BALLOON' },
      { row: 3, col: 3, type: 'BALLOON' },
      { row: 3, col: 5, type: 'BALLOON' },
      { row: 6, col: 2, type: 'BALLOON' },
      { row: 6, col: 4, type: 'BALLOON' },
    ],
  },
  {
    levelNumber: 2,
    gridWidth: 7,
    gridHeight: 9,
    maxMoves: 22,
    goals: [{ type: 'BALLOON', count: 8 }],
    obstacles: [
      { row: 2, col: 0, type: 'BALLOON' },
      { row: 2, col: 2, type: 'BALLOON' },
      { row: 2, col: 4, type: 'BALLOON' },
      { row: 2, col: 6, type: 'BALLOON' },
      { row: 5, col: 1, type: 'BALLOON' },
      { row: 5, col: 3, type: 'BALLOON' },
      { row: 5, col: 5, type: 'BALLOON' },
      { row: 7, col: 3, type: 'BALLOON' },
    ],
  },
  {
    levelNumber: 3,
    gridWidth: 7,
    gridHeight: 9,
    maxMoves: 20,
    goals: [{ type: 'BALLOON', count: 10 }],
    obstacles: [
      { row: 1, col: 1, type: 'BALLOON' },
      { row: 1, col: 3, type: 'BALLOON' },
      { row: 1, col: 5, type: 'BALLOON' },
      { row: 4, col: 0, type: 'BALLOON' },
      { row: 4, col: 2, type: 'BALLOON' },
      { row: 4, col: 4, type: 'BALLOON' },
      { row: 4, col: 6, type: 'BALLOON' },
      { row: 7, col: 1, type: 'BALLOON' },
      { row: 7, col: 3, type: 'BALLOON' },
      { row: 7, col: 5, type: 'BALLOON' },
    ],
  },
]
