import { StyleSheet } from 'react-native'
import ThemedView from '../components/ThemedView'
import AddTaskForm from '../components/AddTaskForm'
ThemedView

export default function About () {

  return (
    <ThemedView style={styles.container}>
      <AddTaskForm/>
    </ThemedView>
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