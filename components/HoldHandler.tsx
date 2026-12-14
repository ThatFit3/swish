import { View, Text } from 'react-native'
import React from 'react'
import { NavComponentInterface } from '../constants/Structures'
import { GestureDetector, useLongPressGesture, useTapGesture } from 'react-native-gesture-handler'
import ThemedView from './ThemedView'


const HoldHandler = ({action, children}: NavComponentInterface) => {
    const holdGesture = useLongPressGesture({
        onDeactivate: action,
        minDuration: 2000
    })

  return (
    <GestureDetector gesture={holdGesture}>
      {children}
    </GestureDetector>
  )
}

export default HoldHandler