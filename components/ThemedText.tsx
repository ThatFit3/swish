import { Text, useColorScheme, TextProps } from 'react-native'
import Colors from '../constants/Colors'
import { useTheme } from '../context/ThemeContext'

const ThemedText = ({style, ...props}: TextProps) => {
    const {colors} = useTheme()
    return (
        <Text style={[
            {
                color: colors.text
            },
            style
        ]}
        {...props} />
    )
}

export default ThemedText