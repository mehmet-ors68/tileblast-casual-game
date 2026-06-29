import { useState, useCallback, useEffect } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Alert,
  LayoutAnimation,
  UIManager,
  Platform,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RouteProp } from '@react-navigation/native'
import { RootStackParamList } from '../../App'
import { Cell, Color, Level } from '../types'
import { LEVELS } from '../game/levels'
import { floodFill } from '../game/floodFill'
import { applyGravity } from '../game/gravity'
import { checkGameState } from '../game/goalChecker'

const { width: SCREEN_WIDTH } = Dimensions.get('window')
const GRID_PADDING = 12
const CELL_GAP = 3

const COLORS: Color[] = ['RED', 'BLUE', 'YELLOW', 'GREEN', 'PURPLE']

const BLOCK_COLORS: Record<Color, string> = {
  RED: '#FF4757',
  BLUE: '#1E90FF',
  YELLOW: '#FFA502',
  GREEN: '#2ED573',
  PURPLE: '#A55EEA',
}

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Game'>
  route: RouteProp<RootStackParamList, 'Game'>
}

function randomColor(): Color {
  return COLORS[Math.floor(Math.random() * COLORS.length)]
}

function generateGrid(level: Level): Cell[][] {
  const grid: Cell[][] = Array.from({ length: level.gridHeight }, (_, row) =>
    Array.from({ length: level.gridWidth }, (_, col) => ({
      id: `${row}-${col}-${Math.random()}`,
      type: 'BLOCK' as const,
      color: randomColor(),
    }))
  )

  for (const obs of level.obstacles) {
    grid[obs.row][obs.col] = {
      id: `balloon-${obs.row}-${obs.col}`,
      type: 'BALLOON',
    }
  }

  return grid
}

export default function GameScreen({ navigation, route }: Props) {
  const { levelNumber } = route.params
  const level = LEVELS.find(l => l.levelNumber === levelNumber)!

  useEffect(() => {
    if (Platform.OS === 'android') {
      UIManager.setLayoutAnimationEnabledExperimental(true)
    }
  }, [])

  const [grid, setGrid] = useState<Cell[][]>(() => generateGrid(level))
  const [moves, setMoves] = useState(level.maxMoves)
  const [balloonsLeft, setBalloonsLeft] = useState(level.goals[0].count)
  const [gameState, setGameState] = useState<'playing' | 'won' | 'lost'>('playing')

  const cellSize = Math.floor(
    (SCREEN_WIDTH - GRID_PADDING * 2 - CELL_GAP * (level.gridWidth - 1)) / level.gridWidth
  )

  const handleCellPress = useCallback(
    (row: number, col: number) => {
      if (gameState !== 'playing') return
      if (grid[row][col].type !== 'BLOCK') return

      const group = floodFill(grid, row, col)
      if (group.length < 2) return

      const newGrid: Cell[][] = grid.map(r => r.map(c => ({ ...c })))

      // Pop the group
      for (const [r, c] of group) {
        newGrid[r][c] = { id: `empty-${r}-${c}`, type: 'EMPTY' }
      }

      // Pop adjacent balloons
      const poppedBalloons = new Set<string>()
      for (const [r, c] of group) {
        const neighbors: [number, number][] = [
          [r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1],
        ]
        for (const [nr, nc] of neighbors) {
          if (
            nr >= 0 && nr < newGrid.length &&
            nc >= 0 && nc < newGrid[0].length &&
            newGrid[nr][nc].type === 'BALLOON'
          ) {
            poppedBalloons.add(`${nr},${nc}`)
            newGrid[nr][nc] = { id: `empty-${nr}-${nc}`, type: 'EMPTY' }
          }
        }
      }

      const newBalloonsLeft = Math.max(0, balloonsLeft - poppedBalloons.size)
      const newMoves = moves - 1
      const afterGravity = applyGravity(newGrid)
      const newState = checkGameState(newBalloonsLeft, newMoves)

      LayoutAnimation.configureNext({
        duration: 200,
        update: { type: LayoutAnimation.Types.easeInEaseOut },
      })
      setGrid(afterGravity)
      setMoves(newMoves)
      setBalloonsLeft(newBalloonsLeft)
      setGameState(newState)

      if (newState === 'won') {
        const buttons: { text: string; onPress: () => void }[] = [
          { text: 'Menu', onPress: () => navigation.navigate('Menu') },
        ]
        if (levelNumber < LEVELS.length) {
          buttons.push({
            text: 'Next Level',
            onPress: () => navigation.replace('Game', { levelNumber: levelNumber + 1 }),
          })
        }
        Alert.alert('Level Complete! 🎉', `You cleared level ${levelNumber}!`, buttons)
      } else if (newState === 'lost') {
        Alert.alert('Out of moves!', 'Try again?', [
          { text: 'Menu', onPress: () => navigation.navigate('Menu') },
          {
            text: 'Retry',
            onPress: () => {
              setGrid(generateGrid(level))
              setMoves(level.maxMoves)
              setBalloonsLeft(level.goals[0].count)
              setGameState('playing')
            },
          },
        ])
      }
    },
    [grid, moves, balloonsLeft, gameState, level, levelNumber, navigation]
  )

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Menu')}>
          <Text style={styles.backBtn}>← Menu</Text>
        </TouchableOpacity>
        <Text style={styles.levelText}>Level {levelNumber}</Text>
        <Text style={styles.movesText}>🎯 {moves}</Text>
      </View>

      <View style={styles.goalPanel}>
        <Text style={styles.goalText}>🎈 {balloonsLeft} remaining</Text>
      </View>

      <View style={styles.gridContainer}>
        {grid.map((row, rowIdx) => (
          <View key={rowIdx} style={[styles.row, { gap: CELL_GAP, marginBottom: CELL_GAP }]}>
            {row.map((cell, colIdx) => {
              if (cell.type === 'BALLOON') {
                return (
                  <View
                    key={`${rowIdx}-${colIdx}`}
                    style={[
                      styles.cell,
                      { width: cellSize, height: cellSize, borderRadius: cellSize / 4, backgroundColor: '#fff3' },
                    ]}
                  >
                    <Text style={{ fontSize: cellSize * 0.55 }}>🎈</Text>
                  </View>
                )
              }

              if (cell.type === 'BLOCK' && cell.color) {
                return (
                  <TouchableOpacity
                    key={`${rowIdx}-${colIdx}`}
                    onPress={() => handleCellPress(rowIdx, colIdx)}
                    style={[
                      styles.cell,
                      {
                        width: cellSize,
                        height: cellSize,
                        borderRadius: cellSize / 5,
                        backgroundColor: BLOCK_COLORS[cell.color],
                      },
                    ]}
                    activeOpacity={0.75}
                  />
                )
              }

              // EMPTY (briefly visible during state update)
              return (
                <View
                  key={`${rowIdx}-${colIdx}`}
                  style={{ width: cellSize, height: cellSize }}
                />
              )
            })}
          </View>
        ))}
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: {
    color: '#888',
    fontSize: 16,
  },
  levelText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  movesText: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
    minWidth: 60,
    textAlign: 'right',
  },
  goalPanel: {
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ffffff15',
    marginBottom: 12,
  },
  goalText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  gridContainer: {
    paddingHorizontal: GRID_PADDING,
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    alignItems: 'center',
    justifyContent: 'center',
  },
})
