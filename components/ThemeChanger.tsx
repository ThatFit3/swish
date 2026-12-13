import { Switch } from 'react-native'
import { useTheme } from '../context/ThemeContext'


const ThemeChanger = () => {
  const {theme, changeTheme} = useTheme()

  return (
    <Switch
    value={theme === "dark"}
    onValueChange={(isDark : boolean) => changeTheme(isDark ? "dark" : "light")}
/>
  )
}

export default ThemeChanger