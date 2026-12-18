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
import HoldHandler from './HoldHandler';
import { useTheme } from '../context/ThemeContext';


type TaskCardProps = TaskInterface & ViewProps

const TaskCard = ({id,title, detail ,status, style} : TaskCardProps) => {
  const {deleteTask, updateStatus} = useTasks()
  const {colors} = useTheme()

  const [show, setShow] = useState(false)
  const [hold, setHold] = useState(false)
  
  const doneAnim = useRef(new Animated.Value(status ? 1 : 0)).current
  const expandAnim = useRef(new Animated.Value(0)).current
  const holdAnim = useRef(new Animated.Value(0)).current
  const [contentHeight, setContentHeight] = useState(0)

  useEffect(() => {
    Animated.timing(doneAnim, {
      toValue: status ? 1 : 0,
      duration: 250,
      useNativeDriver: true,
    }).start()
  }, [status])

  useEffect(() => {
    Animated.timing(expandAnim, {
      toValue: show ? 1 : 0,
      duration: 250,
      useNativeDriver: false,
    }).start()
  }, [show])

  useEffect(() => {
    if (!show) return

    const timer = setTimeout(() => setShow(false), 10000)

    return () => clearTimeout(timer)
  }, [show])

  useEffect(() => {
    Animated.timing(holdAnim, {
      toValue: hold ? 1 : 0,
      duration: hold? 500 : 200,
      useNativeDriver: true,
    }).start()
  }, [hold])

  const titleOpacity = doneAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.4],
  })

  const detailHeight = expandAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, contentHeight],
  })

  const boxSize = holdAnim.interpolate({
    inputRange: [0,1],
    outputRange: [1, 1.1]
  })

  const cardOpacity = doneAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.4],
  })

  return (
    <>
      <HoldHandler doWhile={setHold} action={()=> updateStatus(id)}>
        <Animated.View style={{ width: '80%', opacity: cardOpacity, transform: [{ scale: boxSize }] }}>
          <Pressable style={[{
            borderColor: colors.primary,
            // opacity: status ? 0.4 : 1,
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
                borderColor: 'transparent',
                padding: 5,
              },
              ]}>
              <Animated.View style={
                {
                  flex: 2,
                  alignSelf: 'center',
                }
              }>
                <ThemedText style={[
                  status && styles.done,
                  
                ]}>
                    {title}
                </ThemedText>
              </Animated.View>
            </ThemedView>

            <Animated.View
              style={{
                height: detailHeight, opacity: 1, overflow:'hidden'
              }}
            >
              <ThemedView 
                style={[styles.detailContent, {borderColor: colors.primary}]}
                onLayout={e => setContentHeight(e.nativeEvent.layout.height)}
              >
                <ThemedText>
                  {detail}
                </ThemedText>
                <ThemedView style={{
                  marginTop: 10,
                  backgroundColor: 'transparent'
                }}>
                  <ThemedDangerButton title='DELETE' onPress={() => deleteTask(id)}/>
                </ThemedView>
              </ThemedView>

            </Animated.View>

          </Pressable>
        </Animated.View>
      </HoldHandler>
      <Spacer height={10}/>
    </>
  )
}

const styles = StyleSheet.create({
  done: {
    textDecorationLine: 'line-through',
  },

  detailContent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    marginTop: 5,
    padding: 10,
    borderTopWidth: 2,
    opacity: 1
  },

})

export default TaskCard