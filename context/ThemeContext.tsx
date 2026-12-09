import { createContext, useContext, useEffect, useState } from "react";
import { ColorSchemeName, useColorScheme } from "react-native";
import Colors from "../constants/Colors";

export type ThemeName = "light" | "dark"

interface ThemeContextProps {
    theme: ThemeName,
    colors: typeof Colors.light,
    changeTheme: (value: ThemeName) => void
}

export const ThemeContext = createContext<ThemeContextProps>({ theme: 'light', colors: Colors.light , changeTheme: () => {}})

const ThemeProvider = ({children} : {children: React.ReactNode}) => {
    const systemTheme = useColorScheme()
    const resolveSystem = (): ThemeName => (systemTheme === 'dark'? 'dark' : 'light')
    const [theme, setTheme] = useState<ThemeName>(resolveSystem())

    useEffect(() => {
        setTheme(resolveSystem())
    }, [systemTheme])

    const changeTheme = (value : ThemeName) => setTheme(value)

    return (
        <ThemeContext.Provider value={{theme, colors:Colors[theme],changeTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

export const useTheme = () => useContext(ThemeContext)

export default ThemeProvider