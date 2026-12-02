import { Text, StyleSheet, View, useColorScheme } from 'react-native'
import { Slot, Stack } from 'expo-router'

export default class RootLayout {
  render() {
    const colorScheme = useColorScheme()
    console.log(colorScheme)

    return (
        <Stack screenOptions={{
            headerStyle: { backgroundColor: '#3d1010'},
            headerTintColor: '#333'
        }}>
            <Stack.Screen name='index' options={{title: "Home"}}/>
            <Stack.Screen name='add_task' options={{title: "Add tasks"}}/>
        </Stack>
        )
  }
}

const styles = StyleSheet.create({})