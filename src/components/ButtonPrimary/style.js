import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"

export const styles = StyleSheet.create({
    btnPrimary: {
        backgroundColor: colors.colorOrange,
        height: 50,
        borderRadius: 25,
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
    },
    txtBtnPrimary: {
        color: colors.colorWhite,
        fontSize: 15,
        fontWeight: "700",
    }
})