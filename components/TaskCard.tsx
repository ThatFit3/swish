import { View, Text, StyleSheet, ViewProps } from 'react-native'
import React, { useEffect, useState } from 'react'
import Colors from '../constants/Colors'
import ThemedView from './ThemedView';
import ThemedText from './ThemedText';
import ThemedButton from './ThemedButton';

const TaskCard = ({style, children, ...props} : ViewProps) => {
    const [done, setDone] = useState(false);

  return (
    <View style={[{
        borderBlockColor: Colors.primary,
        borderWidth: 2,
        padding: 5
    }, style]}>
      <ThemedText style={[{
        textDecorationLine: done ? 'line-through' : 'none'
      }]}>{children}</ThemedText>
      <ThemedButton title='test'onPress={()=> setDone((prev) => !prev)}/>
    </View>
  )
}


export default TaskCard