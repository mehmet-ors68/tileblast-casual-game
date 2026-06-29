import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from '../../App'

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Menu'>
}

export default function MenuScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>TileBlast</Text>
      <Text style={styles.subtitle}>Tap to pop!</Text>
      <TouchableOpacity
        style={styles.playButton}
        onPress={() => navigation.navigate('Game', { levelNumber: 1 })}
        activeOpacity={0.8}
      >
        <Text style={styles.playButtonText}>PLAY</Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 52,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 18,
    color: '#888',
    marginBottom: 64,
  },
  playButton: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 64,
    paddingVertical: 18,
    borderRadius: 32,
  },
  playButtonText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 3,
  },
})
