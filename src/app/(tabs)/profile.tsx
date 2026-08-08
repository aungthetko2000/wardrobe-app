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

// Mock User Data
const MOCK_USER = {
  id: "guest_12345",
  name: "GUEST_USER_42",
  avatarUri:
    "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&q=80",
  isPermanent: false, // Control flag for showing the register CTA
};

export default function ProfileScreen() {
  const router = useRouter();
  const [user, setUser] = useState(MOCK_USER);

  const handleBecomePermanent = () => {
    alert("Register account logic coming soon!");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* ================= 90s RETRO HEADER ================= */}
      <View style={styles.headerWindow}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTag}>USER HUB</Text>
          <Text style={styles.headerTitle}>PROFILE</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ================= USER CARD SECTION ================= */}
        <View style={styles.userCard}>
          <View style={styles.avatarContainer}>
            <Image
              source={{ uri: user.avatarUri }}
              style={styles.avatarImage}
              resizeMode="cover"
            />
          </View>
          <View style={styles.userInfoGroup}>
            <Text style={styles.userName}>{user.name}</Text>
            <View
              style={[
                styles.statusBadge,
                user.isPermanent ? styles.statusBadgePermanent : null,
              ]}
            >
              <Text style={styles.statusBadgeText}>
                {user.isPermanent ? "PERMANENT CITIZEN" : "TEMP GUEST"}
              </Text>
            </View>
            <Text style={styles.userIdText}>ID: {user.id}</Text>
          </View>
        </View>

        {/* ================= BECOME PERMANENT USER CTA ================= */}
        {!user.isPermanent && (
          <TouchableOpacity
            style={styles.registerCtaCard}
            activeOpacity={0.9}
            onPress={handleBecomePermanent}
          >
            <View style={styles.ctaHeaderRow}>
              <View style={styles.starIconGroup}>
                <Text style={styles.starIcon}>★</Text>
              </View>
              <Text style={styles.ctaTitle}>BECOME A PERMANENT USER!</Text>
            </View>
            <Text style={styles.ctaBody}>
              Permanent user is for free! Save your wardrobe permanently by
              verifying your email.
            </Text>
            <TouchableOpacity
              style={styles.registerBtn}
              activeOpacity={0.8}
              onPress={handleBecomePermanent}
            >
              <Text style={styles.registerBtnText}>VERIFY EMAIL</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}

        {/* ================= MENU LIST SECTION ================= */}
        <View style={styles.menuCard}>
          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuItemText}>ACCOUNT OPTIONS</Text>
            <Text style={styles.menuItemArrow}>►</Text>
          </TouchableOpacity>
          <View style={styles.menuSeparator} />
          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuItemText}>PRIVACY CENTER</Text>
            <Text style={styles.menuItemArrow}>►</Text>
          </TouchableOpacity>
          <View style={styles.menuSeparator} />
          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuItemText}>HELP & SUPPORT</Text>
            <Text style={styles.menuItemArrow}>►</Text>
          </TouchableOpacity>
        </View>

        {/* ================= MASCOT SECTION ================= */}
        <View style={styles.mascotSection}>
          <Text style={styles.versionText}>STITCHY v1.996</Text>
        </View>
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
  settingsBtn: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#18181B",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    boxShadow: "2px 2px 0px #18181B",
  },
  settingsBtnText: {
    fontSize: 16,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 24,
    gap: 16,
  },

  /* User Card Styling */
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 2.5,
    borderColor: "#18181B",
    borderRadius: 16,
    padding: 16,
    gap: 16,
    boxShadow: "4px 4px 0px #18181B",
  },
  avatarContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2.5,
    borderColor: "#18181B",
    overflow: "hidden",
    backgroundColor: "#E2DACD",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  userInfoGroup: {
    gap: 2,
    flex: 1,
  },
  userName: {
    fontFamily: "Bungee",
    fontSize: 14,
    color: "#18181B",
  },
  statusBadge: {
    backgroundColor: "#EDF4EE", // Sage tint for Guest
    borderWidth: 1.5,
    borderColor: "#18181B",
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: 4,
    alignSelf: "flex-start",
  },
  statusBadgePermanent: {
    backgroundColor: "#F3C649", // Mustard for Permanent
  },
  statusBadgeText: {
    fontFamily: "Bungee",
    fontSize: 7.5,
    color: "#18181B",
  },
  userIdText: {
    fontFamily: "PoppinsSemiBold",
    fontSize: 9,
    color: "#71717A",
    marginTop: 2,
  },

  /* Register CTA Card */
  registerCtaCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2.5,
    borderStyle: "dashed",
    borderColor: "#18181B",
    borderRadius: 16,
    padding: 16,
    gap: 8,
    boxShadow: "4px 4px 0px #18181B",
  },
  ctaHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  starIconGroup: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#F3C649",
    borderWidth: 2,
    borderColor: "#18181B",
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "2px 2px 0px #18181B",
  },
  starIcon: {
    fontFamily: "Bungee",
    fontSize: 14,
    color: "#18181B",
    position: "absolute",
  },
  ctaTitle: {
    fontFamily: "Bungee",
    fontSize: 12.5,
    color: "#18181B",
  },
  ctaBody: {
    fontFamily: "PoppinsSemiBold",
    fontSize: 10.5,
    color: "#3F3F46",
    lineHeight: 16,
  },
  registerBtn: {
    backgroundColor: "#18181B", // Hard dark button
    borderWidth: 2,
    borderColor: "#18181B",
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
    marginTop: 6,
    boxShadow: "2px 2px 0px #F3C649",
  },
  registerBtnText: {
    fontFamily: "Bungee",
    fontSize: 11,
    color: "#F3C649", // Yellow text on black
  },

  /* Menu Card Section */
  menuCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2.5,
    borderColor: "#18181B",
    borderRadius: 16,
    overflow: "hidden",
    boxShadow: "4px 4px 0px #18181B",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  menuItemIcon: {
    fontSize: 16,
    width: 20,
    textAlign: "center",
  },
  menuItemText: {
    fontFamily: "Bungee",
    fontSize: 11,
    color: "#18181B",
    flex: 1,
  },
  menuItemArrow: {
    fontFamily: "Bungee",
    fontSize: 10,
    color: "#71717A",
  },
  menuSeparator: {
    height: 2,
    backgroundColor: "#18181B",
  },

  /* Mascot/Footer Section */
  mascotSection: {
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  versionText: {
    fontFamily: "PoppinsSemiBold",
    fontSize: 9,
    color: "#E2DACD", // Subdued text
    letterSpacing: 1,
  },
});
