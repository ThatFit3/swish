import { TextInput, TextInputProps, useColorScheme } from 'react-native'
import React, { useState } from 'react'
import Colors from '../constants/Colors'
import { useTheme } from '../context/ThemeContext'

const InputField = ({placeholder, style, ...props} : TextInputProps) => {
    const [text, setTextInput] = useState("")
    const {colors} = useTheme()

  return (
    <TextInput
          style={[{
            borderColor: colors.primary,
            borderWidth: 2,
            textDecorationColor: colors.text,
            minWidth: '100',
            color: colors.text,
          }, style]}
          onChangeText={setTextInput}
          value={text}
          placeholder={placeholder}
          placeholderTextColor={colors.placeholder}
          {...props}
        />
  )
}

export default InputField