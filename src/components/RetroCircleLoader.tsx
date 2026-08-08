import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, Easing, StyleSheet, View } from "react-native";

const { width, height } = Dimensions.get("window");

interface RetroCircleLoaderProps {
  visible: boolean;
}

const RetroCircleLoader: React.FC<RetroCircleLoaderProps> = ({ visible }) => {
  const spinValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      spinValue.setValue(0);
      Animated.loop(
        Animated.timing(spinValue, {
          toValue: 1,
          duration: 1000,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
      ).start();
    }
  }, [visible]);

  if (!visible) return null;

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <View style={styles.overlayContainer}>
      <View style={styles.outerBorder}>
        <View style={styles.innerCircle}>
          <Animated.View
            style={[styles.scannerArm, { transform: [{ rotate: spin }] }]}
          >
            <View style={styles.scannerLine} />
          </Animated.View>
          <View style={styles.centerDot} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlayContainer: {
    ...StyleSheet.absoluteFillObject,
    width: width,
    height: height,
    // Retro Charcoal Dark Backdrop with 60% Opacity (အရမ်းမမည်းသော Dark Dim Effect)
    backgroundColor: "rgba(24, 24, 27, 0.6)",
    justifyContent: "center",
    alignItems: "center",

    // Layer Depth (အမြဲ အပေါ်ဆုံးမှာ ရှိနေစေရန်)
    zIndex: 9999,
    elevation: 10,
  },
  outerBorder: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 4,
    borderColor: "#000000",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF", // Dark background ပေါ်မှာ ဖြူဖြူထင်းထင်း ပေါ်နေစေရန်
  },
  innerCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: "#000000",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  scannerArm: {
    position: "absolute",
    width: 52,
    height: 52,
    justifyContent: "flex-start",
    alignItems: "center",
  },
  scannerLine: {
    width: 3,
    height: 26,
    backgroundColor: "#000000",
  },
  centerDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#000000",
  },
});

export default RetroCircleLoader;
