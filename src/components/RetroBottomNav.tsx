import { usePathname, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Image,
  ImageSourcePropType,
  LayoutChangeEvent,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";

interface RetroBottomNavProps {
  onUploadPress?: () => void;
  isLoading?: boolean;
  showUploadBtn?: boolean;
}

type TabKey = "home" | "chat" | "history" | "profile";

interface TabItem {
  key: TabKey;
  label: string;
  icon: ImageSourcePropType;
  route: string;
}

const home: ImageSourcePropType = require("../../assets/icons/home.png");
const studio: ImageSourcePropType = require("../../assets/icons/needle.png");
const history: ImageSourcePropType = require("../../assets/icons/history.png");
const profile: ImageSourcePropType = require("../../assets/icons/profile.png");

const TABS: TabItem[] = [
  { key: "home", label: "HOME", icon: home, route: "/" },
  { key: "chat", label: "CHAT", icon: studio, route: "/chat" },
  { key: "history", label: "HISTORY", icon: history, route: "/history" },
  { key: "profile", label: "PROFILE", icon: profile, route: "/profile" },
];

export const RetroBottomNav: React.FC<RetroBottomNavProps> = () => {
  const router = useRouter();
  const pathname = usePathname();

  // Flag to check if initial tab positioning has been set without animating from home
  const [hasInitialized, setHasInitialized] = useState(false);

  // Store layout x-position and width for each tab dynamically
  const [tabLayouts, setTabLayouts] = useState<
    Record<TabKey, { x: number; width: number }>
  >({
    home: { x: 0, width: 0 },
    chat: { x: 0, width: 0 },
    history: { x: 0, width: 0 },
    profile: { x: 0, width: 0 },
  });

  // Reanimated Shared Values
  const translateX = useSharedValue(0);
  const pillWidth = useSharedValue(0);
  const pillScaleY = useSharedValue(1);

  // Helper function to check if route is active
  const getActiveTabKey = (): TabKey => {
    if (pathname === "/" || pathname === "/index") return "home";
    if (pathname.includes("/chat")) return "chat";
    if (pathname.includes("/history")) return "history";
    if (pathname.includes("/profile")) return "profile";
    return "home";
  };

  const activeTab = getActiveTabKey();

  const SMOOTH_SPRING_CONFIG = {
    damping: 15,
    stiffness: 120,
    mass: 0.8,
  };

  // Position pill when layout or route changes
  useEffect(() => {
    const layout = tabLayouts[activeTab];
    if (layout && layout.width > 0) {
      if (!hasInitialized) {
        // FIRST RENDER ON SCREEN: Snap instantly to the correct active tab position (No sliding from Home!)
        translateX.value = layout.x;
        pillWidth.value = layout.width;
        setHasInitialized(true);
      } else {
        // SUBSEQUENT TAB SWITCHES: Smooth slide & squish effect
        translateX.value = withSpring(layout.x, SMOOTH_SPRING_CONFIG);
        pillWidth.value = withSpring(layout.width, SMOOTH_SPRING_CONFIG);

        pillScaleY.value = withSequence(
          withTiming(0.92, { duration: 90 }),
          withSpring(1, { damping: 12, stiffness: 140 }),
        );
      }
    }
  }, [activeTab, tabLayouts]);

  // Capture individual tab position inside container
  const handleTabLayout = (key: TabKey, event: LayoutChangeEvent) => {
    const { x, width } = event.nativeEvent.layout;
    setTabLayouts((prev) => ({
      ...prev,
      [key]: { x, width },
    }));
  };

  const animatedPillStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }, { scaleY: pillScaleY.value }],
    width: pillWidth.value,
  }));

  return (
    <View style={styles.actionDock}>
      {/* 4-Menu Retro Navigation Bar */}
      <View style={styles.navBarContainer}>
        {/* Animated Sliding Background Pill */}
        <Animated.View style={[styles.slidingActiveBg, animatedPillStyle]} />

        {/* Tab Buttons */}
        {TABS.map((tab) => {
          const isTabActive = activeTab === tab.key;

          return (
            <TouchableOpacity
              key={tab.key}
              activeOpacity={0.8}
              onLayout={(e) => handleTabLayout(tab.key, e)}
              onPress={() => {
                if (!isTabActive) {
                  router.replace(tab.route as any);
                }
              }}
              style={styles.navTab}
            >
              <Image source={tab.icon} style={styles.navIcon} />
              <Text
                style={[styles.navLabel, isTabActive && styles.navLabelActive]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default RetroBottomNav;

// ================= STYLES (UNCHANGED) =================
const styles = StyleSheet.create({
  actionDock: {
    backgroundColor: "#E2DACD",
    borderTopWidth: 3,
    borderTopColor: "#18181B",
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 16,
    gap: 10,
  },
  navBarContainer: {
    position: "relative",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 2.5,
    borderColor: "#18181B",
    borderRadius: 16,
    paddingHorizontal: 4,
    paddingVertical: 4,
    boxShadow: "4px 4px 0px #18181B",
  },
  slidingActiveBg: {
    position: "absolute",
    top: 4,
    bottom: 4,
    backgroundColor: "#F3C649", // Solid Mustard Gold Fill
    borderWidth: 2,
    borderColor: "#18181B",
    borderRadius: 12,
    zIndex: 1,
  },
  navTab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
    borderRadius: 10,
    gap: 2,
    zIndex: 2,
  },
  navIcon: {
    width: 50,
    height: 50,
  },
  navLabel: {
    fontFamily: "Bungee",
    fontSize: 8.5,
    color: "#71717A",
  },
  navLabelActive: {
    color: "#18181B",
  },
});
