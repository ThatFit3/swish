import { StatusBar } from 'expo-status-bar'
import { TaskProvider } from '../context/TaskContext'
import ThemeProvider, { useTheme } from '../context/ThemeContext'
import ThemedStack from '../components/ThemedStack'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

export default function RootLayout() {

    return (
        <>
            <StatusBar style='auto'/>
            <ThemeProvider>
                    <TaskProvider>
                        <ThemedStack/>
                    </TaskProvider>
            </ThemeProvider>
        </>
        )

}