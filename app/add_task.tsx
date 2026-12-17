import { StyleSheet } from 'react-native'
import ThemedView from '../components/ThemedView'
import AddTaskForm from '../components/AddTaskForm'
import NavigateLeft from '../components/NavigateLeft'
import { useRouter } from 'expo-router'
import ThemeChanger from '../components/ThemeChanger'
import NavigateDown from '../components/NavigateDown'
ThemedView

export default function About () {
  const router = useRouter()

  return (
    <NavigateLeft action={() => router.back()}>
      <NavigateDown>
        <ThemedView style={styles.container}>
          <AddTaskForm/>
        </ThemedView>
      </NavigateDown>
    </NavigateLeft>
  )
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    alignContent: 'stretch'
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