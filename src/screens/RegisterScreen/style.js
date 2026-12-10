import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.colorWhite,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 24,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  mascotHappy: {
    width: 130,
    height: 130,
    resizeMode: "contain",
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.colorDark,
  },
  subtitle: {
    fontSize: 13,
    color: colors.colorGray,
    marginTop: 4,
  },
  form: {
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.colorDark,
    marginBottom: 6,
  },
  input: {
    backgroundColor: colors.colorSurface,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    fontSize: 14,
    color: colors.colorDark,
    marginBottom: 12,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 18,
  },
  footerText: {
    fontSize: 13,
    color: colors.colorDark,
    fontWeight: "600",
  },
  footerLink: {
    fontSize: 13,
    color: colors.colorOrange,
    fontWeight: "700",
  },
})