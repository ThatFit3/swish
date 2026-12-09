import { View, ViewProps, useColorScheme } from 'react-native'
import Colors from '../constants/Colors'
import { useTheme } from '../context/ThemeContext'

const ThemedView = ({ style, ...props}: ViewProps) => {
    const {colors} = useTheme()

    return (
        <View style={[
            {
                backgroundColor: colors.secondary,
            },style,
        ]}
        {...props}/>
    )
}

export default ThemedView