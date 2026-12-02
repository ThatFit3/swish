import { Text, StyleSheet, View } from 'react-native'
import { Link } from 'expo-router'

export default class About {
  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Add task page</Text>
        
        <Link href="/" style={styles.subtitle}>Home page</Link>
      </View>
    )
  }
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