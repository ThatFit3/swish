import { View, Text, StyleSheet, ViewProps } from 'react-native'
import React, { useEffect, useState } from 'react'
import Colors from '../constants/Colors'
import ThemedView from './ThemedView';
import ThemedText from './ThemedText';
import ThemedButton from './ThemedButton';
import TaskInterface from '../constants/Structures';

type TaskCardProps = Pick<TaskInterface, 'title' | 'status'> & ViewProps

const TaskCard = ({title, status, style} : TaskCardProps) => {
    const [done, setDone] = useState(status);

  return (
    <View style={[{
        borderBlockColor: Colors.primary,
        borderWidth: 2,
        padding: 5
    }, style]}>
    <ThemedText style={done ? styles.done : undefined}>
        {title}
    </ThemedText>
    <ThemedButton
    title={done ? 'Undo' : 'Complete'}
    onPress={() => {
        setDone((prev) => !prev)
    }}/>
    </View>
  )
}

const styles = StyleSheet.create({
  done: {
    textDecorationLine: 'line-through',
    opacity: 0.4,
  },
})

export default TaskCard