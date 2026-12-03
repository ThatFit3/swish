import { Text, useColorScheme, TextProps } from 'react-native'
import Colors from '../constants/Colors'

const ThemedText = ({style, ...props}: TextProps) => {
    const colorScheme = useColorScheme() ?? 'light'
    const theme = Colors[colorScheme]
    return (
        <Text style={[
            {
                color: theme.text
            },
            style
        ]}
        {...props} />
    )
}

export default ThemedText