import { StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import ThemedView from '../components/ThemedView'
import ThemedButton from '../components/ThemedButton'
import TaskList from '../components/TaskList'
import ThemeChanger from '../components/ThemeChanger'
import NavigateRight from '../components/NavigateRight'

export default function Home() {
  const router = useRouter()

  return (
      <NavigateRight action={() => router.push('/add_task')}>
        <ThemedView style={styles.container}>
          
          <TaskList />

          <ThemedButton title='Add task page' onPress={()=> router.push('/add_task')}/>

          <ThemeChanger/>
        </ThemedView>
      </NavigateRight>
  )
}


const styles = StyleSheet.create({
  container:{
    flex: 1,
    alignItems: 'stretch',
    justifyContent: 'center',
    padding: 10,
  },
})