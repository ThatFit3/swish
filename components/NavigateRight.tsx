import { Children, ReactNode } from 'react'
import { View } from 'react-native'
import { Directions, GestureDetector, useFlingGesture } from 'react-native-gesture-handler'

type NavigateRightProps = {
    action: () => void,
    children: ReactNode
}

const NavigateRight = ({action, children} : NavigateRightProps) => {
    const flingGesture = useFlingGesture({
        direction: Directions.LEFT,
        onActivate: action
    })

  return (
    <GestureDetector gesture={flingGesture}>
        {children}
    </GestureDetector>
  )
}

export default NavigateRight