import { View, Text, Animated } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import ThemedDangerButton from './ThemedDangerButton'
import { useTasks } from '../context/TaskContext'

const DeleteAllTaskButton = () => {
  const {deleteAllTask} = useTasks()

  const [showConfirm, setShowConfirm] = useState<boolean>(false)
  const [contentWidth, setContentWidth] = useState<number>(0)

  const confirmAnimation = useRef(new Animated.Value(0)).current

  useEffect(()=> {
    Animated.timing(confirmAnimation, {
      toValue: showConfirm ? 1: 0,
      duration: 300,
      useNativeDriver: false,
    }).start()
  }, [showConfirm])

  const widthAnimation = confirmAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [contentWidth, (0.22 * contentWidth)]
  })

  return (
    <View style={{overflow: 'hidden', flexDirection: 'row', gap: "3%",}} onLayout={e => setContentWidth(e.nativeEvent.layout.width)}>
      <Animated.View style={{width: widthAnimation}}>
        <ThemedDangerButton title={showConfirm? "X" : "DELETE ALL TASK"} onPress={() => {
          setShowConfirm((prev) => !prev)
          console.log(showConfirm)}}/>
      </Animated.View>
      <View style={{width:'75%'}}>
        <ThemedDangerButton title='CONFIRM?'onPress={() => deleteAllTask()}/>
      </View>
    </View>
  )
}

export default DeleteAllTaskButton