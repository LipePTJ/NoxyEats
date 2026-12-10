import { Pressable, Text } from "react-native"
import { styles } from "./style"

export const ButtonPrimary = ({ title, onPress }) => {
    return(
        <Pressable
            style={({ pressed }) => [styles.btnPrimary, pressed && { opacity: 0.85 }]}
            onPress={onPress}
        >
            <Text style={styles.txtBtnPrimary}>{title}</Text>
        </Pressable>
    )
}