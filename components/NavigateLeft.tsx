import { View, Text } from 'react-native'
import React from 'react'
import {NavComponentInterface} from '../constants/Structures'
import { Directions, GestureDetector, useFlingGesture } from 'react-native-gesture-handler'

const NavigateLeft = ({action, children}: NavComponentInterface) => {
    const flingGesture = useFlingGesture({
        direction: Directions.RIGHT,
        runOnJS: true,
        onActivate: action
    })

  return (
    <GestureDetector gesture={flingGesture}>
        {children}
    </GestureDetector>
  )
}

export default NavigateLeft