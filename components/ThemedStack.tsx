import { Stack, ThemeProvider, DefaultTheme } from 'expo-router'
import { useTheme } from '../context/ThemeContext'

const ThemedStack = () => {
    const {colors} = useTheme()

    const navTheme = {
        ...DefaultTheme,
        colors:{
            ...DefaultTheme.colors,
            background: colors.secondary,
            card: colors.secondary,
            text: colors.text
        }
    }

  return (
    <ThemeProvider value={navTheme}>
        <Stack screenOptions={{
            headerStyle: { backgroundColor: colors.secondary},
            headerTintColor: colors.text,
            contentStyle:{backgroundColor: colors.secondary}
        }}>
            <Stack.Screen name='index' options={{title: "Home"}}/>
            <Stack.Screen name='add_task' options={{title: "Add tasks"}}/>
        </Stack>
    </ThemeProvider>
  )
}

export default ThemedStack