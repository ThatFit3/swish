import { Children, ReactNode } from 'react'
import { View } from 'react-native'
import { Directions, GestureDetector, useFlingGesture } from 'react-native-gesture-handler'
import {NavComponentInterface} from '../constants/Structures'

const NavigateRight = ({action, children} : NavComponentInterface) => {
    const flingGesture = useFlingGesture({
        direction: Directions.LEFT,
        runOnJS: true,
        onActivate: action
    })

  return (
    <GestureDetector gesture={flingGesture}>
        {children}
    </GestureDetector>
  )
}

export default NavigateRight