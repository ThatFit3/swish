import { StyleSheet, Text, View, Image } from 'react-native'
import { Link } from 'expo-router'

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>idk what to put here</Text>

      <Text style={styles.subtitle}>so here's something ig</Text>

      <Image style={styles.meme} source={require('../assets/img/test.jpg')}/>

      <Link href="/add_task" style={styles.subtitle}>About page</Link>
    </View>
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