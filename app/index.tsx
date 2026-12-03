import { StyleSheet, Text, View, Image } from 'react-native'
import { useRouter } from 'expo-router'
import ThemedView from '../components/ThemedView'
import ThemedText from '../components/ThemedText'
import ThemedButton from '../components/ThemedButton'
import Spacer from '../components/Spacer'

export default function Home() {
  const router = useRouter()

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>idk what to put here</ThemedText>

      <ThemedText style={styles.subtitle}>so here's something ig</ThemedText>

      <Image style={styles.meme} source={require('../assets/img/test.jpg')}/>
      <Spacer height={15}/>
      <ThemedButton title='Add task page' onPress={()=> router.push('/add_task')}/>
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