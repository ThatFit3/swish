import { TextInput, TextInputProps, useColorScheme } from 'react-native'
import React, { useState } from 'react'
import Colors from '../constants/Colors'

const InputField = ({placeholder, style, ...props} : TextInputProps) => {
    const [text, setTextInput] = useState("")
    const colorScheme = useColorScheme() ?? 'light'
    const theme = Colors[colorScheme]

  return (
    <TextInput
          style={[{
            borderColor: Colors.primary,
            borderWidth: 2,
            textDecorationColor: theme.text,
            minWidth: '60',
            maxWidth: '100',
            color: theme.text,
          }, style]}
          onChangeText={setTextInput}
          value={text}
          placeholder={placeholder}
          placeholderTextColor={theme.placeholder}
          {...props}
        />
  )
}

export default InputField