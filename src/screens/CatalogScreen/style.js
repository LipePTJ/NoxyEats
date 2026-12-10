import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.colorWhite,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.colorSurface,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  backText: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.colorDark,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.colorDark,
  },
  searchBox: {
    backgroundColor: colors.colorSurface,
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 46,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: colors.colorDark,
  },
  chipsContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.colorSurface,
  },
  chipActive: {
    backgroundColor: colors.colorOrange,
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.colorGray,
  },
  chipTextActive: {
    color: colors.colorWhite,
  },
  gridContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 24,
  },
  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 14,
  },
  gridCard: {
    width: "48%",
  },
  emptyText: {
    textAlign: "center",
    color: colors.colorGray,
    fontSize: 14,
    marginTop: 40,
  },
})