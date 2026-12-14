import { Stack, ThemeProvider as NavThemeProvider, DefaultTheme } from 'expo-router'
import { useTheme } from '../context/ThemeContext'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

const ThemedStack = () => {
    const {colors, theme} = useTheme()

    const navTheme = {
        ...DefaultTheme,
        dark: theme === 'dark',
        colors:{
            ...DefaultTheme.colors,
            background: colors.secondary,
            card: colors.secondary,
            text: colors.text
        }
    }

  return (
    <NavThemeProvider value={navTheme}>
        <GestureHandlerRootView style={{flex:1, backgroundColor: colors.secondary}}>
            <Stack screenOptions={{
                headerStyle: { backgroundColor: colors.secondary},
                headerTintColor: colors.text,
                contentStyle:{backgroundColor: colors.secondary}
            }}>
                <Stack.Screen name='index' options={{title: "Home"}}/>
                <Stack.Screen name='add_task' options={{title: "Add tasks"}}/>
            </Stack>
        </GestureHandlerRootView>
    </NavThemeProvider>
  )
}

export default ThemedStack