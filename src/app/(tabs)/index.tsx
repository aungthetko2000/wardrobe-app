import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  ImageSourcePropType,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const STITCHY_SEWING: ImageSourcePropType = require("../../../assets/mascot/stitchy_sewing.png");

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* ================= TOP BAR ================= */}

      <View style={styles.topBar}>
        <Text style={styles.logoText}>
          Fit<Text style={styles.logoDot}>.Studio</Text>
        </Text>

        <TouchableOpacity
          style={styles.profileBtn}
          onPress={() => router.push("/closet-workspace" as any)}
          activeOpacity={0.8}
        >
          <Text style={styles.profileBtnText}>+ NEW CLOSET</Text>
        </TouchableOpacity>
      </View>

      {/* ================= HOME CONTENT ================= */}

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.aboutContainer}>
          {/* ================= RETRO CARD ================= */}

          <View style={styles.paragraphCard}>
            {/* Left area reserved for Stitchy */}
            <View style={styles.stitchySpace} />

            {/* ================= TEXT ================= */}

            <View style={styles.cardContent}>
              <View style={styles.cardHeaderRow}>
                <Text style={styles.aboutTitle}>STITCHY AT WORK</Text>

                <Text style={styles.starburstDecal}>✦</Text>
              </View>

              <Text style={styles.aboutParagraph}>
                Focused on every thread! Stitchy meticulously hand-sews and fits
                your digital wardrobe with retro precision.
              </Text>

              <TouchableOpacity
                activeOpacity={0.85}
                style={styles.tryOnCta}
                onPress={() => router.push("/chat" as any)}
              >
                <Text style={styles.tryOnCtaText}>START TRY-ON ►</Text>
              </TouchableOpacity>
            </View>

            {/* ================= STITCHY ================= */}

            <View style={styles.mascotAnchor}>
              <Image
                source={STITCHY_SEWING}
                style={styles.stitchySewingImage}
                resizeMode="contain"
              />
            </View>

            {/* ================= AI TAILOR ================= */}

            <View style={styles.tapeSticker}>
              <Text style={styles.tapeStickerText}>✦ AI TAILOR ✦</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ======================================================
// STYLES
// ======================================================

const styles = StyleSheet.create({
  // ================= CONTAINER =================

  container: {
    flex: 1,
    backgroundColor: "#FAF6EE",
  },

  // ================= TOP BAR =================

  topBar: {
    minHeight: 64,

    backgroundColor: "#E2DACD",

    borderBottomWidth: 3,
    borderBottomColor: "#18181B",

    paddingHorizontal: 16,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    gap: 10,
  },

  logoText: {
    fontFamily: "Bungee",
    fontSize: 20,
    color: "#18181B",
    flexShrink: 1,
  },

  logoDot: {
    color: "#6B8F71",
  },

  profileBtn: {
    flexShrink: 0,

    backgroundColor: "#F3C649",

    borderWidth: 2,
    borderColor: "#18181B",
    borderRadius: 8,

    paddingHorizontal: 10,
    paddingVertical: 6,

    boxShadow: "2px 2px 0px #18181B",
  },

  profileBtnText: {
    fontFamily: "Bungee",
    fontSize: 8.5,
    color: "#18181B",
  },

  // ================= CONTENT =================

  content: {
    paddingHorizontal: 14,
    paddingTop: 22,
    paddingBottom: 40,
  },

  // ================= ABOUT =================

  aboutContainer: {
    width: "100%",
  },

  // ================= CARD =================

  paragraphCard: {
    position: "relative",

    width: "100%",

    backgroundColor: "#F3C649",

    borderWidth: 3,
    borderColor: "#18181B",

    borderTopLeftRadius: 24,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 28,
    borderBottomLeftRadius: 8,

    minHeight: 220,

    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 14,

    /*
     * IMPORTANT:
     * The rotation is on the card itself,
     * but the internal layout stays normal.
     */
    transform: [{ rotate: "1.2deg" }],

    boxShadow: "5px 5px 0px #18181B",

    overflow: "visible",
  },

  // ================= STITCHY SPACE =================

  /*
   * This is the key difference.
   *
   * Instead of:
   *
   *     width: "72%"
   *     marginLeft: "28%"
   *
   * we use a fixed left column.
   *
   * The text therefore doesn't change dramatically
   * when the screen width changes.
   */

  stitchySpace: {
    width: 105,
  },

  // ================= CARD CONTENT =================

  cardContent: {
    flex: 1,

    minWidth: 0,

    paddingRight: 2,
  },

  cardHeaderRow: {
    width: "100%",

    flexDirection: "row",
    alignItems: "center",

    marginBottom: 8,

    minWidth: 0,
  },

  aboutTitle: {
    flex: 1,

    fontFamily: "Bungee",

    fontSize: 14,
    lineHeight: 18,

    color: "#18181B",

    includeFontPadding: false,

    flexShrink: 1,
  },

  starburstDecal: {
    fontSize: 15,

    color: "#6B8F71",

    marginLeft: 6,

    flexShrink: 0,
  },

  aboutParagraph: {
    fontFamily: "PoppinsSemiBold",

    fontSize: 11.5,
    lineHeight: 17,

    color: "#18181B",

    marginBottom: 14,

    includeFontPadding: false,

    flexShrink: 1,
  },

  // ================= BUTTON =================

  tryOnCta: {
    alignSelf: "flex-start",

    backgroundColor: "#18181B",

    borderRadius: 20,

    paddingHorizontal: 12,
    paddingVertical: 8,

    boxShadow: "2px 2px 0px #FFFFFF",
  },

  tryOnCtaText: {
    fontFamily: "Bungee",

    fontSize: 8.5,

    color: "#FFFFFF",

    includeFontPadding: false,
  },

  // ================= STITCHY =================

  mascotAnchor: {
    position: "absolute",
    right: -10,
    bottom: -15,
    zIndex: 20,
  },

  stitchySewingImage: {
    width: 120,
    height: 120,
  },

  // ================= AI TAILOR =================

  tapeSticker: {
    position: "absolute",

    top: -17,
    right: 14,

    backgroundColor: "#FFFFFF",

    borderWidth: 2,
    borderColor: "#18181B",

    borderRadius: 4,

    paddingHorizontal: 9,
    paddingVertical: 3,

    transform: [{ rotate: "-3deg" }],

    boxShadow: "2px 2px 0px #18181B",

    zIndex: 30,
  },

  tapeStickerText: {
    fontFamily: "Bungee",
    fontSize: 8.5,
    color: "#18181B",
  },
});
