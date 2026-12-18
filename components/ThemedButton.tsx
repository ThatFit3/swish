import { Button, ButtonProps, StyleProp, useColorScheme, ViewStyle } from 'react-native'
import Colors from '../constants/Colors'
import { useTheme } from '../context/ThemeContext'


const ThemedButton = ({title,...props}: ButtonProps) => {
    const {colors} = useTheme()
    return (
        <Button title={title} color={colors.primary} {...props} />
    )
}

export default ThemedButton