import { Stack } from 'expo-router'
import { useTheme } from '../context/ThemeContext'

const ThemedStack = () => {
    const {colors} = useTheme()

  return (
    <>
        <Stack screenOptions={{
            headerStyle: { backgroundColor: colors.secondary},
            headerTintColor: colors.text
        }}>
            <Stack.Screen name='index' options={{title: "Home"}}/>
            <Stack.Screen name='add_task' options={{title: "Add tasks"}}/>
        </Stack>
    </>
  )
}

export default ThemedStack