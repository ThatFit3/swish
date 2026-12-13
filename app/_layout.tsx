import { StatusBar } from 'expo-status-bar'
import { TaskProvider } from '../context/TaskContext'
import ThemeProvider, { useTheme } from '../context/ThemeContext'
import ThemedStack from '../components/ThemedStack'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

export default function RootLayout() {
    const {colors} = useTheme()

    return (
        <>
            <StatusBar style='auto'/>
            <GestureHandlerRootView style={{flex:1}}>
                <ThemeProvider>
                    <TaskProvider>
                        <ThemedStack/>
                    </TaskProvider>
                </ThemeProvider>
            </GestureHandlerRootView>
        </>
        )

}