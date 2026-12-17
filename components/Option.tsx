import { View, Text } from 'react-native'
import React from 'react'
import ThemedView from './ThemedView'
import ThemeChanger from './ThemeChanger'
import { useTheme } from '../context/ThemeContext'
import ThemedText from './ThemedText'
import ThemedDangerButton from './ThemedDangerButton'
import { useTasks } from '../context/TaskContext'

const Option = () => {
    const {colors} = useTheme()
    const {deleteAllTask} = useTasks()

  return (
    <ThemedView style={{
        borderColor: colors.border,
        borderTopWidth: 0.5,
        padding: 20,
        paddingTop: 10,
    }}>
        <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between'
        }}>
            <ThemedText style={{alignSelf:'center'}}>Color Theme</ThemedText>
            <ThemeChanger/>
        </View>
        <ThemedDangerButton title='DELETE ALL TASK' onPress={() => deleteAllTask()}/>
    </ThemedView>
  )
}

export default Option