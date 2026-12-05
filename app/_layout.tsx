import { Text, StyleSheet, View, useColorScheme } from 'react-native'
import { Slot, Stack } from 'expo-router'
import Colors from '../constants/Colors'
import { StatusBar } from 'expo-status-bar'
import { TaskProvider } from '../context/TaskContext'

export default function RootLayout() {
    const colorScheme = useColorScheme() ?? 'light'
    const theme = Colors[colorScheme] 

    return (
        <>
            <StatusBar style='auto'/>
            <TaskProvider>
                <Stack screenOptions={{
                    headerStyle: { backgroundColor: theme.secondary},
                    headerTintColor: theme.text
                }}>
                    <Stack.Screen name='index' options={{title: "Home"}}/>
                    <Stack.Screen name='add_task' options={{title: "Add tasks"}}/>
                </Stack>
            </TaskProvider>
        </>
        )

}

const styles = StyleSheet.create({})