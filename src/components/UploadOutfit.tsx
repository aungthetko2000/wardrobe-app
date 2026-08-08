import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface UploadOutfitProps {
  onUploadPress?: () => void;
}

export const UploadOutfit: React.FC<UploadOutfitProps> = ({
  onUploadPress,
}) => {
  return (
    <View style={styles.uploadContainer}>
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onUploadPress}
        style={styles.dropZoneCard}
      >
        {/* Top Decorative Sticker Label */}
        <View style={styles.stickerTag}>
          <Text style={styles.stickerTagText}>FITS</Text>
        </View>

        {/* Central Retro Icon Badge */}
        <View style={styles.iconCircle}>
          <Text style={styles.plusIcon}>+</Text>
        </View>

        {/* Text Context */}
        <View style={styles.textGroup}>
          <Text style={styles.uploadTitle}>UPLOAD OUTFIT</Text>
          <Text style={styles.uploadSubtitle}>
            TAP TO ADD APPAREL TO YOUR CLOSET
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default UploadOutfit;

// ================= 90s MEMPHIS RETRO STYLESHEET =================
const styles = StyleSheet.create({
  uploadContainer: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
  },
  dropZoneCard: {
    position: "relative",
    width: "100%",
    height: 170,
    backgroundColor: "#FFFFFF",
    borderWidth: 2.5,
    borderStyle: "dashed",
    borderColor: "#18181B",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    boxShadow: "4px 4px 0px #18181B",
  },
  stickerTag: {
    position: "absolute",
    top: -12,
    backgroundColor: "#6B8F71", // Sage green accent
    borderWidth: 1.5,
    borderColor: "#18181B",
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 6,
    transform: [{ rotate: "-2deg" }],
    boxShadow: "2px 2px 0px #18181B",
  },
  stickerTagText: {
    fontFamily: "Bungee",
    fontSize: 9,
    color: "#FFFFFF",
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#F3C649", // Mustard Yellow
    borderWidth: 2,
    borderColor: "#18181B",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
    boxShadow: "2px 2px 0px #18181B",
  },
  plusIcon: {
    fontFamily: "Bungee",
    fontSize: 24,
    color: "#18181B",
    lineHeight: 28,
  },
  textGroup: {
    alignItems: "center",
    gap: 3,
  },
  uploadTitle: {
    fontFamily: "Bungee",
    fontSize: 13,
    color: "#18181B",
    letterSpacing: 0.3,
  },
  uploadSubtitle: {
    fontFamily: "PoppinsSemiBold",
    fontSize: 9.5,
    color: "#71717A",
    textAlign: "center",
  },
});
