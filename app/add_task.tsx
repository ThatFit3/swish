import { Text, StyleSheet, View } from 'react-native'
import { useRouter } from 'expo-router'
import ThemedView from '../components/ThemedView'
import ThemedText from '../components/ThemedText'
import ThemedButton from '../components/ThemedButton'
import Spacer from '../components/Spacer'
ThemedView

export default function About () {
  const router = useRouter()

  return (
    <ThemedView style={styles.container}>
      <ThemedText>Add task page</ThemedText>
      <Spacer/>
      <ThemedButton title='Home' onPress={() => router.push('/')}/>
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40
  },
   
  title:{
    fontSize: 40,
    fontWeight: 'bold',
    textAlign: 'center'
  },

  subtitle:{
    margin: 10,
    fontSize: 20,
    textAlign: 'center'
  },

  meme: {
    width: '90%',
    height: undefined,
    aspectRatio: 745/644
  }
})