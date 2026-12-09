import { Text, StyleSheet, View, useColorScheme } from 'react-native'
import { Slot, Stack } from 'expo-router'
import Colors from '../constants/Colors'
import { StatusBar } from 'expo-status-bar'
import { TaskProvider } from '../context/TaskContext'
import ThemeProvider, { useTheme } from '../context/ThemeContext'

export default function RootLayout() {
    const {colors} = useTheme()

    return (
        <>
            <StatusBar style='auto'/>
            <ThemeProvider>
                <TaskProvider>
                    <Stack screenOptions={{
                        headerStyle: { backgroundColor: colors.secondary},
                        headerTintColor: colors.text
                    }}>
                        <Stack.Screen name='index' options={{title: "Home"}}/>
                        <Stack.Screen name='add_task' options={{title: "Add tasks"}}/>
                    </Stack>
                </TaskProvider>
            </ThemeProvider>
        </>
        )

}

const styles = StyleSheet.create({})