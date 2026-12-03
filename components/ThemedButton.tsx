import { Button, ButtonProps, StyleProp, useColorScheme, ViewStyle } from 'react-native'
import Colors from '../constants/Colors'

const ThemedButton = ({title , ...props}: ButtonProps) => {
    // const colorScheme = useColorScheme() ?? 'light'
    // const theme = Colors[colorScheme]
    return (
        <Button title={title} color={Colors.primary} {...props} />
    )
}

export default ThemedButton