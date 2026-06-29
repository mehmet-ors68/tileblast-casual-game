export type Color = 'RED' | 'BLUE' | 'YELLOW' | 'GREEN' | 'PURPLE'
export type CellType = 'BLOCK' | 'BALLOON' | 'EMPTY'

export interface Cell {
  id: string
  type: CellType
  color?: Color
}

export interface LevelObstacle {
  row: number
  col: number
  type: 'BALLOON'
}

export interface LevelGoal {
  type: 'BALLOON'
  count: number
}

export interface Level {
  levelNumber: number
  gridWidth: number
  gridHeight: number
  maxMoves: number
  goals: LevelGoal[]
  obstacles: LevelObstacle[]
}
