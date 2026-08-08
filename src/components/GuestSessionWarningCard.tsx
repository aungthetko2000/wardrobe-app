import React from "react";
import { StyleSheet, Text, View } from "react-native";

export const GuestSessionWarningCard = () => {
  return (
    <View style={styles.warnCard}>
      <View style={styles.headerRow}>
        <View style={styles.iconCircle}>
          <Text style={styles.iconText}>⚠️</Text>
        </View>
        <Text style={styles.warnTitle}>TEMPORARY SESSION</Text>
      </View>
      <Text style={styles.warnBody}>
        As a guest, your closet progress is stored temporarily. Register a free
        account to save your data permanently.
      </Text>
    </View>
  );
};

export default GuestSessionWarningCard;

// ================= 90s MEMPHIS RETRO STYLESHEET =================
const styles = StyleSheet.create({
  warnCard: {
    backgroundColor: "#f3c649a0", // Soft Sage Tint
    borderWidth: 2.5,
    borderColor: "#18181B",
    borderRadius: 16,
    padding: 14,
    gap: 6,
    boxShadow: "4px 4px 0px #18181B",
    marginTop: 16,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  iconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#18181B",
    justifyContent: "center",
    alignItems: "center",
  },
  iconText: {
    fontSize: 11,
  },
  warnTitle: {
    fontFamily: "Bungee",
    fontSize: 10.5,
    color: "#6B8F71", // Sage green header
    letterSpacing: 0.5,
  },
  warnBody: {
    fontFamily: "PoppinsSemiBold",
    fontSize: 10.5,
    color: "#3F3F46",
    lineHeight: 15,
  },
});
