import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"

export const styles = StyleSheet.create({
    btnOutline: {
        backgroundColor: "transparent",
        borderWidth: 1.5,
        borderColor: colors.colorOrange,
        height: 50,
        borderRadius: 25,
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
    },
    txtBtnOutline: {
        color: colors.colorOrange,
        fontSize: 15,
        fontWeight: "700",
    }
})