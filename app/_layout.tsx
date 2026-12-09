import { StatusBar } from 'expo-status-bar'
import { TaskProvider } from '../context/TaskContext'
import ThemeProvider, { useTheme } from '../context/ThemeContext'
import ThemedStack from '../components/ThemedStack'

export default function RootLayout() {
    const {colors} = useTheme()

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