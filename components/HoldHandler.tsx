import { InteractComponentInterface } from '../constants/Structures'
import { GestureDetector, useLongPressGesture } from 'react-native-gesture-handler'


const HoldHandler = ({action, doWhile,children}: InteractComponentInterface) => {
    const holdGesture = useLongPressGesture({
        onBegin:() => doWhile(true),
        onActivate: () => action(),
        onFinalize: () => doWhile(false),
        runOnJS: true,
        minDuration: 500
    })

  return (
    <GestureDetector gesture={holdGesture}>
      {children}
    </GestureDetector>
  )
}

export default HoldHandler