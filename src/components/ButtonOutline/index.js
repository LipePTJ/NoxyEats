import { Pressable, Text } from "react-native"
import { styles } from "./style"

export const ButtonOutline = ({ title, onPress }) => {
    return(
        <Pressable
            style={({ pressed }) => [styles.btnOutline, pressed && { opacity: 0.75 }]}
            onPress={onPress}
        >
            <Text style={styles.txtBtnOutline}>{title}</Text>
        </Pressable>
    )
}