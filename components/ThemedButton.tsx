import { Button, ButtonProps, StyleProp, useColorScheme, ViewStyle } from 'react-native'
import Colors from '../constants/Colors'

const ThemedButton = ({title , ...props}: ButtonProps) => {
    return (
        <Button title={title} color={Colors.primary} {...props} />
    )
}

export default ThemedButton