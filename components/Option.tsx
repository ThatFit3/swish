import { View, Text } from 'react-native'
import React from 'react'
import ThemedView from './ThemedView'
import ThemeChanger from './ThemeChanger'
import { useTheme } from '../context/ThemeContext'
import ThemedText from './ThemedText'
import ThemedDangerButton from './ThemedDangerButton'
import { useTasks } from '../context/TaskContext'
import DeleteAllTaskButton from './DeleteAllTaskButton'


const Option = () => {
    const {colors} = useTheme()

  return (
    <ThemedView style={{
        borderColor: colors.primary,
        borderWidth: 0.5,
        padding: 20,
        paddingTop: 10,
    }}>
        <DeleteAllTaskButton/>
        <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between'
        }}>
            <ThemedText style={{alignSelf:'center'}}>Dark mode?</ThemedText>
            <ThemeChanger/>
        </View>
    </ThemedView>
  )
}

export default Option