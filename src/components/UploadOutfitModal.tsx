import * as ImagePicker from "expo-image-picker";
import { observer } from "mobx-react-lite";
import React, { useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";

interface UploadOutfitModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (formData: any) => void;
  closetId: string;
  categoryId: string;
}

const CATEGORIES = [
  { id: "tops", name: "UPPER" },
  { id: "bottoms", name: "LOWER" },
  { id: "outerwear", name: "OUTERWEAR" },
];

const GENDERS = ["MALE", "FEMALE", "UNISEX"];
const FIT_TYPES = ["SLIM", "REGULAR", "OVERSIZED"];

const COLOR_SWATCHES = [
  { hex: "#000000", name: "Black" },
  { hex: "#FFFFFF", name: "White" },
  { hex: "#E57373", name: "Red" },
  { hex: "#81C784", name: "Green" },
  { hex: "#64B5F6", name: "Blue" },
  { hex: "#F3C649", name: "Yellow" },
  { hex: "#A1887F", name: "Brown" },
];

export const UploadOutfitModal = observer<UploadOutfitModalProps>(
  ({ visible, onClose, closetId, categoryId }) => {
    const { height } = useWindowDimensions();

    // Form State
    const [name, setName] = useState("");
    const [subCategory, setSubCategory] = useState("");
    const [gender, setGender] = useState("UNISEX");
    const [fitType, setFitType] = useState("REGULAR");
    const [selectedColor, setSelectedColor] = useState(COLOR_SWATCHES[0]);
    const [frontImage, setFrontImage] = useState<any>(null);
    const [backImage, setBackImage] = useState<any>(null);

    const handlePickImage = async (isFront: boolean) => {
      const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!perm.granted) {
        Alert.alert("Permission Needed", "Please allow gallery access.");
        return;
      }

      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.85,
      });

      if (!res.canceled && res.assets[0]) {
        if (isFront) setFrontImage(res.assets[0]);
        else setBackImage(res.assets[0]);
      }
    };

    const handleFormSubmit = () => {
      if (categoryId === "") {
        return;
      }
      console.log("Category:", categoryId);
      console.log("Close:", closetId);
    };

    return (
      <Modal
        visible={visible}
        animationType="slide"
        transparent={true}
        onRequestClose={onClose}
      >
        <View style={styles.modalOverlay}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.keyboardContainer}
          >
            {/* ================= 90s RETRO BOTTOM SHEET WINDOW ================= */}
            <View style={[styles.sheetWindow, { height: height * 0.88 }]}>
              {/* Top Window Header Bar */}
              <View style={styles.windowHeader}>
                <View style={styles.windowDots}>
                  <View style={[styles.dot, { backgroundColor: "#E57373" }]} />
                  <View style={[styles.dot, { backgroundColor: "#F3C649" }]} />
                  <View style={[styles.dot, { backgroundColor: "#81C784" }]} />
                </View>
                <Text style={styles.windowTitle}>ADD OUTFIT ITEM</Text>
                <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                  <Text style={styles.closeBtnText}>✕</Text>
                </TouchableOpacity>
              </View>

              {/* Form Scroll Content */}
              <ScrollView
                style={{ flex: 1 }}
                showsVerticalScrollIndicator={true}
                contentContainerStyle={styles.formScroll}
                keyboardShouldPersistTaps="handled"
                bounces={false}
              >
                {/* Image Upload Row (Front & Back) */}
                <Text style={styles.fieldLabel}>PHOTOS (FRONT & BACK)</Text>
                <View style={styles.imagePickerRow}>
                  {/* Front Image Dropzone */}
                  <TouchableOpacity
                    style={[
                      styles.imageBox,
                      !frontImage && styles.imageBoxDashed,
                    ]}
                    onPress={() => handlePickImage(true)}
                    activeOpacity={0.8}
                  >
                    {frontImage ? (
                      <Image
                        source={{ uri: frontImage.uri }}
                        style={styles.previewImg}
                      />
                    ) : (
                      <View style={styles.imagePlaceholder}>
                        <Text style={styles.pickerPlus}>+</Text>
                        <Text style={styles.pickerText}>FRONT *</Text>
                      </View>
                    )}
                  </TouchableOpacity>

                  {/* Back Image Dropzone */}
                  <TouchableOpacity
                    style={[
                      styles.imageBox,
                      !backImage && styles.imageBoxDashed,
                    ]}
                    onPress={() => handlePickImage(false)}
                    activeOpacity={0.8}
                  >
                    {backImage ? (
                      <Image
                        source={{ uri: backImage.uri }}
                        style={styles.previewImg}
                      />
                    ) : (
                      <View style={styles.imagePlaceholder}>
                        <Text style={styles.pickerPlus}>+</Text>
                        <Text style={styles.pickerText}>BACK (OPTIONAL)</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                </View>

                {/* Item Name */}
                <View style={styles.fieldBlock}>
                  <Text style={styles.fieldLabel}>OUTFIT NAME *</Text>
                  <TextInput
                    placeholder="e.g. Vintage Denim Jacket"
                    placeholderTextColor="#888888"
                    value={name}
                    onChangeText={setName}
                    style={styles.retroInput}
                  />
                </View>

                {/* Sub-Category */}
                <View style={styles.fieldBlock}>
                  <Text style={styles.fieldLabel}>SUB-CATEGORY</Text>
                  <TextInput
                    placeholder="e.g. Graphic Tee, Leather, Oversized"
                    placeholderTextColor="#888888"
                    value={subCategory}
                    onChangeText={setSubCategory}
                    style={styles.retroInput}
                  />
                </View>

                {/* Fit Type */}
                <View style={styles.fieldBlock}>
                  <Text style={styles.fieldLabel}>FIT TYPE</Text>
                  <View style={styles.pillGroup}>
                    {FIT_TYPES.map((fit) => (
                      <TouchableOpacity
                        key={fit}
                        onPress={() => setFitType(fit)}
                        style={[
                          styles.chipPill,
                          fitType === fit && styles.chipPillActive,
                        ]}
                      >
                        <Text
                          style={[
                            styles.chipText,
                            fitType === fit && styles.chipTextActive,
                          ]}
                        >
                          {fit}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                {/* Gender */}
                <View style={styles.fieldBlock}>
                  <Text style={styles.fieldLabel}>GENDER</Text>
                  <View style={styles.pillGroup}>
                    {GENDERS.map((g) => (
                      <TouchableOpacity
                        key={g}
                        onPress={() => setGender(g)}
                        style={[
                          styles.chipPill,
                          gender === g && styles.chipPillActive,
                        ]}
                      >
                        <Text
                          style={[
                            styles.chipText,
                            gender === g && styles.chipTextActive,
                          ]}
                        >
                          {g}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                {/* Color Swatch Picker */}
                <View style={styles.fieldBlock}>
                  <Text style={styles.fieldLabel}>
                    COLOR:{" "}
                    <Text style={styles.colorNameTag}>
                      {selectedColor.name}
                    </Text>
                  </Text>
                  <View style={styles.swatchRow}>
                    {COLOR_SWATCHES.map((swatch) => (
                      <TouchableOpacity
                        key={swatch.hex}
                        onPress={() => setSelectedColor(swatch)}
                        style={[
                          styles.swatchCircle,
                          { backgroundColor: swatch.hex },
                          selectedColor.hex === swatch.hex &&
                            styles.swatchActive,
                        ]}
                      />
                    ))}
                  </View>
                </View>

                {/* Save CTA Button */}
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={handleFormSubmit}
                  style={styles.saveCtaBtn}
                >
                  <Text style={styles.saveCtaText}>SAVE TO WARDROBE ►</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    );
  },
);

// ================= STYLESHEET =================
const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(24, 24, 27, 0.6)",
    justifyContent: "flex-end", // Aligns bottom sheet to screen bottom
  },
  keyboardContainer: {
    width: "100%",
    justifyContent: "flex-end",
  },
  sheetWindow: {
    backgroundColor: "#FAF6EE",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderWidth: 3,
    borderColor: "#18181B",
    borderBottomWidth: 0,
    width: "100%",
  },
  windowHeader: {
    backgroundColor: "#E2DACD",
    borderBottomWidth: 2.5,
    borderBottomColor: "#18181B",
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  windowDots: {
    flexDirection: "row",
    gap: 5,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: "#18181B",
  },
  windowTitle: {
    fontFamily: "Bungee",
    fontSize: 12,
    color: "#18181B",
  },
  closeBtn: {
    backgroundColor: "#E57373",
    borderWidth: 1.5,
    borderColor: "#18181B",
    borderRadius: 6,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  closeBtnText: {
    fontFamily: "Bungee",
    fontSize: 11,
    color: "#FFFFFF",
    position: "absolute",
  },
  formScroll: {
    padding: 16,
    gap: 14,
    paddingBottom: 45, // Save Button နှင့် Screen အောက်ခြေကြား ခွာထားသော Space
  },
  fieldBlock: {
    gap: 4,
  },
  fieldLabel: {
    fontFamily: "Bungee",
    fontSize: 10,
    color: "#18181B",
  },
  retroInput: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#18181B",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontFamily: "PoppinsSemiBold",
    fontSize: 12,
    color: "#18181B",
    boxShadow: "3px 3px 0px #18181B",
  },
  imagePickerRow: {
    flexDirection: "row",
    gap: 12,
  },
  imageBox: {
    flex: 1,
    height: 95,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#18181B",
    overflow: "hidden",
    boxShadow: "3px 3px 0px #18181B",
  },
  imageBoxDashed: {
    borderStyle: "dashed",
  },
  imagePlaceholder: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  pickerPlus: {
    fontFamily: "Bungee",
    fontSize: 18,
    color: "#18181B",
  },
  pickerText: {
    fontFamily: "Bungee",
    fontSize: 8.5,
    color: "#71717A",
  },
  previewImg: {
    width: "100%",
    height: "100%",
  },
  pillGroup: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  chipPill: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#18181B",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    boxShadow: "2px 2px 0px #18181B",
  },
  chipPillActive: {
    backgroundColor: "#F3C649",
  },
  chipText: {
    fontFamily: "Bungee",
    fontSize: 9,
    color: "#71717A",
  },
  chipTextActive: {
    color: "#18181B",
  },
  colorNameTag: {
    color: "#6B8F71",
  },
  swatchRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 4,
  },
  swatchCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#18181B",
  },
  swatchActive: {
    borderWidth: 3.5,
    transform: [{ scale: 1.15 }],
  },
  saveCtaBtn: {
    backgroundColor: "#F3C649",
    borderWidth: 2.5,
    borderColor: "#18181B",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 10,
    boxShadow: "4px 4px 0px #18181B",
  },
  saveCtaText: {
    fontFamily: "Bungee",
    fontSize: 13,
    color: "#18181B",
  },
});
