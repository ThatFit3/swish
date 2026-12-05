import { StyleSheet, Text, View, Image } from 'react-native'
import { useRouter } from 'expo-router'
import ThemedView from '../components/ThemedView'
import ThemedText from '../components/ThemedText'
import ThemedButton from '../components/ThemedButton'
import Spacer from '../components/Spacer'
import TaskCard from '../components/TaskCard'
import TaskList from '../components/TaskList'
import InputField from '../components/InputField'

export default function Home() {
  const router = useRouter()

  return (
    <ThemedView style={styles.container}>
      
      <TaskList />
      <Spacer height={20}/>

      {/* <InputField placeholder='test'/> */}

      <ThemedButton title='Add task page' onPress={()=> router.push('/add_task')}/>
    </ThemedView>
  )
}


const styles = StyleSheet.create({
  container:{
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
})