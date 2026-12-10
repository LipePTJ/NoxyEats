import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"

export const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.colorWhite,
        borderRadius: 16,
        padding: 12,
        width: 160,
        borderWidth: 1,
        borderColor: colors.colorBorder,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
        elevation: 2,
    },
    imageContainer: {
        backgroundColor: colors.colorOrangeLight,
        borderRadius: 12,
        height: 105,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10,
        overflow: "hidden",
    },
    image: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },
    ratingBadge: {
        position: "absolute",
        top: 6,
        right: 6,
        backgroundColor: colors.colorWhite,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 8,
    },
    ratingBadgeText: {
        fontSize: 10,
        fontWeight: "700",
        color: colors.colorDark,
    },
    name: {
        fontSize: 13,
        fontWeight: "700",
        color: colors.colorDark,
        marginBottom: 6,
    },
    footer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    price: {
        fontSize: 14,
        fontWeight: "800",
        color: colors.colorDark,
    },
    addButton: {
        backgroundColor: colors.colorOrange,
        width: 28,
        height: 28,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
    },
    addButtonText: {
        color: colors.colorWhite,
        fontSize: 16,
        fontWeight: "700",
        lineHeight: 18,
    },
})