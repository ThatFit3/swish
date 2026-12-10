import { View, Text, Button, ButtonProps } from 'react-native'
import React from 'react'
import Colors from '../constants/Colors'

const ThemedDangerButton = ({title, ...props}: ButtonProps) => {
  return (
    <Button title={title} color={Colors.danger} {...props}/>
  )
}

export default ThemedDangerButton