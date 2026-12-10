import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.colorWhite,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  deliverLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.colorGray,
    letterSpacing: 0.5,
  },
  addressText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.colorDark,
    marginTop: 2,
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.colorOrangeLight,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarImage: {
    width: 34,
    height: 34,
    resizeMode: "contain",
  },
  searchBox: {
    backgroundColor: colors.colorSurface,
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 46,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: colors.colorDark,
  },
  banner: {
    backgroundColor: colors.colorOrange,
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
    overflow: "hidden",
  },
  bannerContent: {
    flex: 1,
    paddingRight: 8,
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.colorWhite,
  },
  bannerSubtitle: {
    fontSize: 12,
    color: colors.colorWhite,
    opacity: 0.9,
    marginTop: 4,
    marginBottom: 14,
  },
  bannerButton: {
    backgroundColor: colors.colorWhite,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  bannerButtonText: {
    color: colors.colorOrange,
    fontSize: 12,
    fontWeight: "700",
  },
  bannerMascot: {
    width: 105,
    height: 105,
    resizeMode: "contain",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.colorDark,
  },
  seeAllText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.colorGray,
  },
  categoriesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  categoryCard: {
    backgroundColor: colors.colorOrangeLight,
    borderRadius: 16,
    padding: 12,
    alignItems: "center",
    width: "31%",
  },
  categoryImage: {
    width: 54,
    height: 54,
    borderRadius: 27,
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.colorDark,
  },
})