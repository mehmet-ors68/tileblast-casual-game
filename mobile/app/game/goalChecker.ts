export type GameState = 'playing' | 'won' | 'lost'

export function checkGameState(
  balloonsLeft: number,
  movesLeft: number
): GameState {
  if (balloonsLeft <= 0) return 'won'
  if (movesLeft <= 0) return 'lost'
  return 'playing'
}
