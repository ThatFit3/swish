import { View, Text, StyleSheet, ViewProps, Pressable, Animated, Platform, UIManager, LayoutAnimation } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import Colors from '../constants/Colors'
import ThemedView from './ThemedView';
import ThemedText from './ThemedText';
import ThemedButton from './ThemedButton';
import TaskInterface from '../constants/Structures';
import Spacer from './Spacer';
import ThemedDangerButton from './ThemedDangerButton';
import { useTasks } from '../context/TaskContext';


type TaskCardProps = TaskInterface & ViewProps

const TaskCard = ({id,title, detail ,status, style} : TaskCardProps) => {
  const {deleteTask} = useTasks()

  const [done, setDone] = useState(status);
  const [show, setShow] = useState(false)
  
  const doneAnim = useRef(new Animated.Value(status ? 1 : 0)).current
  const expandAnim = useRef(new Animated.Value(0)).current
  const [contentHeight, setContentHeight] = useState(0)

  useEffect(() => {
    Animated.timing(doneAnim, {
      toValue: done ? 1 : 0,
      duration: 250,
      useNativeDriver: true,
    }).start()
  }, [done])

  useEffect(() => {
    Animated.timing(expandAnim, {
      toValue: show ? 1 : 0,
      duration: 250,
      useNativeDriver: false, // height can't use the native driver
    }).start()
  }, [show])

  const titleOpacity = doneAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.4],
  })

  const detailHeight = expandAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, contentHeight],
  })


  return (
    <>
      <Pressable style={[{
        borderColor: Colors.primary,
        borderWidth: 2,
        borderRadius: 2,
        padding: 5,
        width: '100%',
      }, style]}
      onPress={() => setShow(prev => !prev)}>
        <ThemedView style={[
          {
            flexDirection: 'row',
            justifyContent: 'center',
            paddingInline: 10,
            borderColor: Colors.primary,
          },
          ]}>
          <Animated.View style={
            {
              flex: 2,
              alignSelf: 'center',
              opacity: titleOpacity
            }
          }>
            <ThemedText style={[
              done && styles.done,
              
            ]}>
                {title}
            </ThemedText>
          </Animated.View>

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

        <Animated.View
          style={{
            height: detailHeight, opacity: expandAnim, overflow:'hidden'
          }}
        >
          <ThemedView 
            style={styles.detailContent}
            onLayout={e => setContentHeight(e.nativeEvent.layout.height)}
          >
            <ThemedText>
              {detail}
            </ThemedText>
            <ThemedView style={{
              marginTop: 10
            }}>
              <ThemedDangerButton title='DELETE' onPress={() => deleteTask(id)}/>
            </ThemedView>
          </ThemedView>

        </Animated.View>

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

  detailContent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    marginTop: 5,
    padding: 10,
    borderTopWidth: 2,
    borderColor: Colors.primary,
  },

})

export default TaskCard