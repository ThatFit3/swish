import { StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import ThemedView from '../components/ThemedView'
import TaskList from '../components/TaskList'
import ThemeChanger from '../components/ThemeChanger'
import NavigateRight from '../components/NavigateRight'
import NavigateDown from '../components/NavigateDown'

export default function Home() {
  const router = useRouter()

  return (
      <NavigateRight action={() => router.push('/add_task')}>
        <NavigateDown>
          <ThemedView style={styles.container}>
            <TaskList />
            <ThemeChanger/>
          </ThemedView>
        </NavigateDown>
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