import { View, Text, StyleSheet, Animated, useWindowDimensions, Pressable } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { Directions, GestureDetector, useFlingGesture } from 'react-native-gesture-handler'
import { NavComponentInterface } from '../constants/Structures'
import ThemedView from './ThemedView'
import { useTheme } from '../context/ThemeContext'

type NavDownProps = Omit<NavComponentInterface, 'action'>

const NavigateDown = ({children}: NavDownProps) => {
  const {colors} = useTheme()

  const [displayOption, setDisplayOption] = useState<boolean>(false)

  const overlayAnimation = useRef(new Animated.Value(0)).current

  useEffect(()=> {
    Animated.timing(overlayAnimation, {
      toValue: displayOption? 1 : 0,
      duration: 1000,
      useNativeDriver: true
    }).start()
  }, [displayOption])

  const overlayTransform = overlayAnimation.interpolate({
    inputRange: [0,1],
    outputRange: [-100, 0]
  })

  const flingGesture = useFlingGesture({
      direction: Directions.DOWN,
      onActivate: () => setDisplayOption(true)
  })

  return (
    <GestureDetector gesture={flingGesture}>
      <Animated.View style={[styles.optionContainer, { transform: [{translateY: overlayTransform}]}]}>
      </Animated.View>

      <View style={[ styles.overlay, {display: displayOption ? 'flex' : 'none', backgroundColor: colors.overlay} ]}>
        <Pressable 
        onPress={() => setDisplayOption(false)} 
        style={{height: '100%', width: '100%'}}/>
      </View>

      {children}
    </GestureDetector>
  )
}

const styles = StyleSheet.create({
  optionContainer:{
    zIndex: 100,
    position: 'absolute',
    height: '100',
    width: '100%',
    backgroundColor: '#ffffff',
    padding: 10
  },

  overlay: {
    zIndex: 90,
    height: '100%',
    width: '100%',
    position: 'absolute'
  }
})

export default NavigateDown