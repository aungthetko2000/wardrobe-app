import UploadOutfit from "@/components/UploadOutfit";
import { UploadOutfitModal } from "@/components/UploadOutfitModal";
import { useStore } from "@/store/useStore";
import { useRouter } from "expo-router";
import { observer } from "mobx-react-lite";
import React, { useEffect, useState } from "react";
import {
  Dimensions,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

const ClosetManageScreen = observer(() => {
  const router = useRouter();
  const [activeCategoryId, setActiveCategoryId] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const { closetStore, categoryStore } = useStore();

  useEffect(() => {
    categoryStore.getAllCategories();
  }, [categoryStore]);

  const categories = categoryStore.state.categories;

  if (!categories) {
    return null;
  }

  const handleUploadSubmit = (formData: any) => {
    console.log("Submitting Spring multipart payload:", formData);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      {/* Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          onPress={() => router.push("/" as any)}
          style={styles.backBtn}
          activeOpacity={0.8}
        >
          <Text style={styles.backBtnText}>◄ BACK</Text>
        </TouchableOpacity>

        <View style={styles.headerTitleGroup}>
          <Text style={styles.headerTag}>DIGITAL WARDROBE</Text>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {closetStore.state.selectedCloset?.closetName}
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryBar}
        >
          {categories.map((cat) => {
            const isActive = activeCategoryId === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                activeOpacity={0.8}
                onPress={() => setActiveCategoryId(cat.id)}
                style={[
                  styles.categoryPill,
                  isActive && styles.categoryPillActive,
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    isActive && styles.categoryTextActive,
                  ]}
                >
                  {cat.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Empty Upload Trigger Card */}
        <UploadOutfit onUploadPress={() => setIsModalOpen(true)} />
      </ScrollView>

      {/* ================= 90s RETRO BOTTOM SHEET MODAL ================= */}
      <UploadOutfitModal
        visible={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleUploadSubmit}
        closetId={closetStore.state.selectedCloset?.closetId || ""}
        categoryId={activeCategoryId}
      />
    </SafeAreaView>
  );
});

export default ClosetManageScreen;

// ================= 90s MEMPHIS RETRO STYLESHEET =================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF6EE",
  },
  topHeader: {
    backgroundColor: "#E2DACD",
    borderBottomWidth: 3,
    borderBottomColor: "#18181B",
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backBtn: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#18181B",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    boxShadow: "2px 2px 0px #18181B",
  },
  backBtnText: {
    fontFamily: "PoppinsBold",
    fontSize: 10,
    color: "#18181B",
  },
  headerTitleGroup: {
    alignItems: "center",
    maxWidth: width * 0.45,
  },
  headerTag: {
    fontFamily: "Bungee",
    fontSize: 9,
    color: "#6B8F71", // Sage green accent
  },
  headerTitle: {
    fontFamily: "Bungee",
    fontSize: 15,
    color: "#18181B",
  },
  scrollContent: {
    padding: 16,
    gap: 16,
  },

  /* Category Horizontal Bar */
  categoryBar: {
    gap: 8,
    paddingRight: 10,
  },
  categoryPill: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#18181B",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    boxShadow: "2px 2px 0px #18181B",
  },
  categoryPillActive: {
    backgroundColor: "#F3C649",
  },
  categoryText: {
    fontFamily: "Bungee",
    fontSize: 10,
    color: "#71717A",
  },
  categoryTextActive: {
    color: "#18181B",
  },
});
