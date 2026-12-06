import { View, Text, StyleSheet, ViewProps, Pressable } from 'react-native'
import React, { useEffect, useState } from 'react'
import Colors from '../constants/Colors'
import ThemedView from './ThemedView';
import ThemedText from './ThemedText';
import ThemedButton from './ThemedButton';
import TaskInterface from '../constants/Structures';
import Spacer from './Spacer';

type TaskCardProps = Omit<TaskInterface, 'id'> & ViewProps

const TaskCard = ({title, detail ,status, style} : TaskCardProps) => {
  const [done, setDone] = useState(status);
  const [show, setShow] = useState(false)

  return (
    <>
      <Pressable style={[{
        borderColor: Colors.primary,
        borderWidth: 2,
        borderRadius: 2,
        padding: 5,
        transitionDuration: 2,
        width: '100%',
      }, style]}
      onPress={() => setShow(!show)}>
        <ThemedView style={[
          {
            flexDirection: 'row',
            justifyContent: 'center',
            paddingInline: 10,
            borderColor: Colors.primary,
          },
          show ? styles.seperator : undefined
          ]}>
          
          <ThemedText style={[
            done && styles.done,
            {
              flex: 2,
              alignSelf: 'center'
            }
          ]}>
              {title}
          </ThemedText>
          <ThemedView style={
            {flex: 1}
          }>
            <ThemedButton
            title={done ? 'Undo' : 'Complete'}
            onPress={() => {
              setDone((prev) => !prev)
            }}/>
          </ThemedView>
        </ThemedView>

        <ThemedView style={[
          {
            display: show ? 'flex' : 'none',
            margin: 5,
            padding: 5,
          },
        ]}>
          <ThemedText>{detail}</ThemedText>
        </ThemedView>
      </Pressable>
      <Spacer height={10}/>
    </>
  )
}

const styles = StyleSheet.create({
  done: {
    textDecorationLine: 'line-through',
    opacity: 0.4,
  },

  seperator:{
    borderBottomWidth:2,
    paddingBottom: 5,
    marginBottom: 5
  }
})

export default TaskCard