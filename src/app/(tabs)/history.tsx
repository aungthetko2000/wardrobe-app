import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

// Saved Try-On Look Type
interface SavedLook {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD for easy filtering
  displayDate: string;
  imageUri: string;
  rotation: string;
}

// Mock History Data
const MOCK_HISTORY_LOOKS: SavedLook[] = [
  {
    id: "1",
    title: "Friday Night Vibe '94",
    date: "2026-08-02",
    displayDate: "AUG 02, 2026",
    imageUri:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
    rotation: "-1.5deg",
  },
  {
    id: "2",
    title: "Casual Retro Denim Fit",
    date: "2026-07-28",
    displayDate: "JUL 28, 2026",
    imageUri:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=80",
    rotation: "2deg",
  },
  {
    id: "3",
    title: "Autumn Oversized Jacket",
    date: "2026-07-15",
    displayDate: "JUL 15, 2026",
    imageUri:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80",
    rotation: "-1deg",
  },
];

export default function HistoryScreen() {
  const router = useRouter();
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [looks] = useState<SavedLook[]>(MOCK_HISTORY_LOOKS);

  // Filter looks by start/end date range
  const filteredLooks = looks.filter((look) => {
    if (startDate && look.date < startDate) return false;
    if (endDate && look.date > endDate) return false;
    return true;
  });

  const handleOpenDetail = (look: SavedLook) => {
    router.push("/chat" as any);
  };

  const handleClearFilter = () => {
    setStartDate("");
    setEndDate("");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* ================= 90s RETRO HEADER ================= */}
      <View style={styles.headerWindow}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTag}>TRY-ON ARCHIVE</Text>
          <Text style={styles.headerTitle}>PAST LOOKS</Text>
        </View>

        <View style={styles.badgeCount}>
          <Text style={styles.badgeCountText}>
            {filteredLooks.length} LOOKS
          </Text>
        </View>
      </View>

      {/* ================= DATE RANGE FILTER BAR ================= */}
      <View style={styles.filterSection}>
        <Text style={styles.filterBarTitle}>SEARCH BY DATE</Text>
        <View style={styles.dateInputsRow}>
          {/* Start Date Button / Trigger */}
          <TouchableOpacity
            style={[
              styles.datePickerBtn,
              startDate ? styles.activeDateBtn : null,
            ]}
            activeOpacity={0.8}
            onPress={() => setStartDate("2026-07-20")} // UI Trigger placeholder for DateTimePicker
          >
            <Text style={styles.dateLabelText}>START</Text>
            <Text style={styles.dateValueText}>
              {startDate ? startDate : "YYYY-MM-DD"}
            </Text>
          </TouchableOpacity>

          <Text style={styles.dateSeparator}>►</Text>

          {/* End Date Button / Trigger */}
          <TouchableOpacity
            style={[
              styles.datePickerBtn,
              endDate ? styles.activeDateBtn : null,
            ]}
            activeOpacity={0.8}
            onPress={() => setEndDate("2026-08-04")} // UI Trigger placeholder for DateTimePicker
          >
            <Text style={styles.dateLabelText}>END</Text>
            <Text style={styles.dateValueText}>
              {endDate ? endDate : "YYYY-MM-DD"}
            </Text>
          </TouchableOpacity>

          {/* Clear Filter Button */}
          {(startDate || endDate) && (
            <TouchableOpacity
              style={styles.clearFilterBtn}
              onPress={handleClearFilter}
              activeOpacity={0.8}
            >
              <Text style={styles.clearFilterText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* ================= POLAROID FEED ================= */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {filteredLooks.length === 0 ? (
          /* Empty History / No Filter Matches */
          <View style={styles.emptyStateCard}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyTitle}>NO LOOKS FOUND</Text>
            <Text style={styles.emptySub}>
              No virtual try-on snapshots match your selected date range.
            </Text>
            <TouchableOpacity
              style={styles.emptyCtaBtn}
              activeOpacity={0.85}
              onPress={handleClearFilter}
            >
              <Text style={styles.emptyCtaText}>RESET FILTER ★</Text>
            </TouchableOpacity>
          </View>
        ) : (
          /* Polaroid Snapshot Feed (1 Item Per Row) */
          filteredLooks.map((look) => (
            <View
              key={look.id}
              style={[
                styles.polaroidWrapper,
                { transform: [{ rotate: look.rotation }] },
              ]}
            >
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => handleOpenDetail(look)}
                style={styles.polaroidCard}
              >
                {/* Tape Sticker Decal */}
                <View style={styles.tapeSticker}>
                  <Text style={styles.tapeStickerText}>✦ STITCHED FIT</Text>
                </View>

                {/* Photo Frame Container */}
                <View style={styles.photoContainer}>
                  <Image
                    source={{ uri: look.imageUri }}
                    style={styles.lookImage}
                    resizeMode="cover"
                  />
                </View>

                {/* Polaroid Bottom Section */}
                <View style={styles.polaroidFooter}>
                  <View style={styles.textGroup}>
                    <Text style={styles.lookTitle}>{look.title}</Text>
                    <Text style={styles.lookDate}>{look.displayDate}</Text>
                  </View>

                  <TouchableOpacity
                    style={styles.inspectBtn}
                    activeOpacity={0.8}
                    onPress={() => handleOpenDetail(look)}
                  >
                    <Text style={styles.inspectBtnText}>VIEW ►</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// ================= 90s MEMPHIS RETRO STYLESHEET =================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF6EE", // Warm Canvas Cream
  },
  headerWindow: {
    backgroundColor: "#E2DACD",
    borderBottomWidth: 3,
    borderBottomColor: "#18181B",
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerLeft: {
    gap: 1,
  },
  headerTag: {
    fontFamily: "Bungee",
    fontSize: 9,
    color: "#6B8F71", // Sage green
  },
  headerTitle: {
    fontFamily: "Bungee",
    fontSize: 18,
    color: "#18181B",
  },
  badgeCount: {
    backgroundColor: "#F3C649", // Mustard Yellow
    borderWidth: 2,
    borderColor: "#18181B",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    boxShadow: "2px 2px 0px #18181B",
  },
  badgeCountText: {
    fontFamily: "Bungee",
    fontSize: 10,
    color: "#18181B",
  },

  /* Date Filter Section */
  filterSection: {
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 2.5,
    borderBottomColor: "#18181B",
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 6,
  },
  filterBarTitle: {
    fontFamily: "Bungee",
    fontSize: 8.5,
    color: "#71717A",
  },
  dateInputsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  datePickerBtn: {
    flex: 1,
    backgroundColor: "#FAF6EE",
    borderWidth: 2,
    borderColor: "#18181B",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    boxShadow: "2px 2px 0px #18181B",
  },
  activeDateBtn: {
    backgroundColor: "#F3C649", // Highlight when filter is selected
  },
  dateLabelText: {
    fontFamily: "Bungee",
    fontSize: 7.5,
    color: "#6B8F71",
  },
  dateValueText: {
    fontFamily: "PoppinsBold",
    fontSize: 10,
    color: "#18181B",
  },
  dateSeparator: {
    fontFamily: "Bungee",
    fontSize: 10,
    color: "#18181B",
  },
  clearFilterBtn: {
    backgroundColor: "#18181B",
    width: 28,
    height: 28,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  clearFilterText: {
    color: "#FFFFFF",
    fontFamily: "Bungee",
    fontSize: 12,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 24,
    gap: 20,
  },

  /* Polaroid Card Styling */
  polaroidWrapper: {
    width: "100%",
    alignItems: "center",
  },
  polaroidCard: {
    position: "relative",
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderWidth: 2.5,
    borderColor: "#18181B",
    borderRadius: 16,
    padding: 12,
    paddingBottom: 16,
    boxShadow: "5px 5px 0px #18181B",
  },
  tapeSticker: {
    position: "absolute",
    top: -10,
    right: 20,
    backgroundColor: "#6B8F71",
    borderWidth: 1.5,
    borderColor: "#18181B",
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 4,
    zIndex: 10,
    transform: [{ rotate: "2deg" }],
    boxShadow: "2px 2px 0px #18181B",
  },
  tapeStickerText: {
    fontFamily: "Bungee",
    fontSize: 8.5,
    color: "#FFFFFF",
  },
  photoContainer: {
    width: "100%",
    height: width * 0.75, // Responsive 4:3 photo frame ratio
    backgroundColor: "#E2DACD",
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#18181B",
    overflow: "hidden",
  },
  lookImage: {
    width: "100%",
    height: "100%",
  },
  polaroidFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 12,
    paddingHorizontal: 4,
  },
  textGroup: {
    gap: 2,
    flex: 1,
  },
  lookTitle: {
    fontFamily: "Shrikhand",
    fontSize: 16,
    color: "#18181B",
  },
  lookDate: {
    fontFamily: "Bungee",
    fontSize: 9,
    color: "#71717A",
  },
  inspectBtn: {
    backgroundColor: "#F3C649",
    borderWidth: 2,
    borderColor: "#18181B",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    boxShadow: "2px 2px 0px #18181B",
  },
  inspectBtnText: {
    fontFamily: "Bungee",
    fontSize: 9.5,
    color: "#18181B",
  },

  /* Empty State Styling */
  emptyStateCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2.5,
    borderStyle: "dashed",
    borderColor: "#18181B",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 20,
    boxShadow: "4px 4px 0px #18181B",
  },
  emptyIcon: {
    fontSize: 32,
  },
  emptyTitle: {
    fontFamily: "Bungee",
    fontSize: 14,
    color: "#18181B",
  },
  emptySub: {
    fontFamily: "PoppinsSemiBold",
    fontSize: 11,
    color: "#71717A",
    textAlign: "center",
    lineHeight: 16,
  },
  emptyCtaBtn: {
    backgroundColor: "#F3C649",
    borderWidth: 2,
    borderColor: "#18181B",
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginTop: 8,
    boxShadow: "2px 2px 0px #18181B",
  },
  emptyCtaText: {
    fontFamily: "Bungee",
    fontSize: 11,
    color: "#18181B",
  },
});
