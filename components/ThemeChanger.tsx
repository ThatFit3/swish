import { View, Text, Pressable, Switch } from 'react-native'
import React, { useState } from 'react'
import { ThemeName, useTheme } from '../context/ThemeContext'
import ThemedView from './ThemedView'
import Colors from '../constants/Colors'
import ThemedText from './ThemedText'

const option: {label: string, value: ThemeName}[] = [
  {label : "Light" , value: 'light'},
  {label : "Dark", value: 'dark'}
]

const ThemeChanger = () => {
  const {theme, colors, changeTheme} = useTheme()

  return (
    <Switch
    value={theme === "dark"}
    onValueChange={(isDark : boolean) => changeTheme(isDark ? "dark" : "light")}
/>
  )
}

export default ThemeChanger