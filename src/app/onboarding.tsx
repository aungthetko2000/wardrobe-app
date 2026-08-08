import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { observer } from "mobx-react-lite";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Image,
  ImageSourcePropType,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import Animated, {
  Easing,
  FadeInRight,
  FadeOutLeft,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

// Expo Google Fonts

// Store Imports
import { GuestSessionWarningCard } from "@/components/GuestSessionWarningCard";
import RetroCircleLoader from "@/components/RetroCircleLoader";
import { useStore } from "../store/useStore";

// Local Mascot Images
const STITCHY_WAVING: ImageSourcePropType = require("../../assets/mascot/stitchy_waving.png");
const STITCHY_WRITING: ImageSourcePropType = require("../../assets/mascot/stitchy_writing.png");

// 90s Retro Dialogues for Stitchy
const MASCOT_DIALOGUES: Record<number, string[]> = {
  1: [
    "WOAH! WELL HELLO THERE!",
    "I'm Stitchy, your AI stylist.",
    "Let's build your retro closet!",
  ],
  2: [
    "TAKING DOWN NOTES!",
    "Give your wardrobe a name...",
    "And a neat description!",
  ],
  3: [
    "TOTALLY RADICAL!",
    "Pick your fit preference,",
    "And snap a full body photo!",
  ],
};

const OnboardingScreen: React.FC = observer(() => {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const [hasMounted, setHasMounted] = useState<boolean>(false);
  const [step, setStep] = useState<number>(1);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState<boolean>(false);
  const { onboardingStore } = useStore();

  // Typewriter State
  const [displayedText, setDisplayedText] = useState<string>("");
  const typewriterTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Floating Idle Animation for Stitchy
  const translateY = useSharedValue(0);

  // Keyboard Event Listeners for Responsive Mascot Dock
  useEffect(() => {
    const showSubscription = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow",
      () => setIsKeyboardVisible(true),
    );
    const hideSubscription = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide",
      () => setIsKeyboardVisible(false),
    );

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  useEffect(() => {
    setHasMounted(true);

    translateY.value = withRepeat(
      withSequence(
        withTiming(-8, { duration: 1100, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 1100, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
      true,
    );
  }, []);

  // Typewriter Animation
  useEffect(() => {
    const fullText = MASCOT_DIALOGUES[step].join("\n");
    setDisplayedText("");
    let charIndex = 0;

    if (typewriterTimerRef.current) clearInterval(typewriterTimerRef.current);

    typewriterTimerRef.current = setInterval(() => {
      if (charIndex < fullText.length) {
        setDisplayedText(fullText.slice(0, charIndex + 1));
        charIndex++;
      } else {
        if (typewriterTimerRef.current)
          clearInterval(typewriterTimerRef.current);
      }
    }, 26);

    return () => {
      if (typewriterTimerRef.current) clearInterval(typewriterTimerRef.current);
    };
  }, [step]);

  const animatedMascotStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const next = (): void => setStep((s) => Math.min(3, s + 1));
  const back = (): void => setStep((s) => Math.max(1, s - 1));

  const handleImagePick = async (): Promise<void> => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert("Permission Needed", "Please grant access to upload photo.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.85,
    });

    if (!result.canceled && result.assets && result.assets[0]) {
      onboardingStore.state.prepareBodyImageForUpload(result);
    }
  };

  const handleSubmit = async (): Promise<void> => {
    try {
      await onboardingStore.createWardrobe(onboardingStore.state);
      router.replace("/");
    } catch (error) {
      Alert.alert("Error", "Could not create wardrobe.");
    }
  };

  if (!hasMounted) return null;

  // Responsive Scaling Dynamic Sizes
  const mascotWidth = Math.min(width * 0.3, 120);
  const thoughtBubbleMaxWidth = width * 0.58;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* ================= VINTAGE 90s TOP WINDOW ================= */}
      <View style={styles.topNavWindow}>
        <View style={styles.windowControls}>
          <View style={[styles.controlDot, { backgroundColor: "#E57373" }]} />
          <View style={[styles.controlDot, { backgroundColor: "#F3C649" }]} />
          <View style={[styles.controlDot, { backgroundColor: "#81C784" }]} />
        </View>

        <Text style={styles.retroLogoText}>
          Fit<Text style={styles.retroLogoDot}>.Studio</Text>
        </Text>

        <View style={styles.stepPillCluster}>
          {[1, 2, 3].map((i) => (
            <View
              key={i}
              style={[
                styles.stepPill,
                step === i ? styles.stepPillActive : styles.stepPillInactive,
              ]}
            >
              <Text style={styles.stepPillText}>{i}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* ================= MAIN RESPONSIVE WRAPPER ================= */}
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <View style={styles.contentArea}>
          {/* STEP 1: HERO */}
          {step === 1 && (
            <Animated.View
              key="step1"
              entering={FadeInRight.duration(250)}
              exiting={FadeOutLeft.duration(200)}
              style={styles.centeredStepWrapper}
            >
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContentCentered}
              >
                <View style={styles.handwritingBadge}>
                  <Text style={styles.handwritingText}>Curated for you</Text>
                </View>

                <Text style={styles.bungeeHeadline}>
                  YOUR DIGITAL{" "}
                  <Text style={styles.highlightText}>WARDROBE</Text>
                </Text>

                <View style={styles.starburstTag}>
                  <Text style={styles.starburstText}>
                    ✦ VINTAGE AI STYLING ✦
                  </Text>
                </View>

                <Text style={styles.poppinsSubtext}>
                  Organize your clothes, preview AI outfits, and build a
                  timeless digital closet in under a minute.
                </Text>

                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={next}
                  style={styles.retroCtaButton}
                >
                  <Text style={styles.retroCtaText}>GET STARTED</Text>
                </TouchableOpacity>
              </ScrollView>
            </Animated.View>
          )}

          {/* STEP 2: CREATE WARDROBE */}
          {step === 2 && (
            <Animated.View
              key="step2"
              entering={FadeInRight.duration(250)}
              exiting={FadeOutLeft.duration(200)}
              style={styles.centeredStepWrapper}
            >
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContentCentered}
                keyboardShouldPersistTaps="handled"
              >
                <TouchableOpacity onPress={back} style={styles.retroBackBtn}>
                  <Text style={styles.retroBackText}>◄ BACK</Text>
                </TouchableOpacity>

                <Text style={styles.shrikhandTitle}>Create Wardrobe</Text>

                <View style={styles.retroCardForm}>
                  <View style={styles.fieldBlock}>
                    <Text style={styles.fieldLabel90s}>CLOSET NAME</Text>
                    <TextInput
                      placeholder="e.g. Autumn Capsule 1994"
                      placeholderTextColor="#888888"
                      value={onboardingStore.state.closetName}
                      onChangeText={(t) =>
                        onboardingStore.state.setClosetName(t)
                      }
                      style={styles.retroInput}
                    />
                  </View>

                  <View style={styles.fieldBlock}>
                    <Text style={styles.fieldLabel90s}>DESCRIPTION</Text>
                    <TextInput
                      placeholder="Jackets, vintage denim, sneakers..."
                      placeholderTextColor="#888888"
                      multiline
                      numberOfLines={3}
                      value={onboardingStore.state.description}
                      onChangeText={(t) =>
                        onboardingStore.state.setDescription(t)
                      }
                      style={[styles.retroInput, styles.retroTextArea]}
                    />
                  </View>
                </View>

                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={next}
                  disabled={!onboardingStore.state.closetName.trim()}
                  style={[
                    styles.retroCtaButton,
                    !onboardingStore.state.closetName.trim() &&
                      styles.disabledRetroCta,
                  ]}
                >
                  <Text style={styles.retroCtaText}>NEXT STEP</Text>
                </TouchableOpacity>
              </ScrollView>
            </Animated.View>
          )}

          {/* STEP 3: PREFERENCES & FITTING */}
          {step === 3 && (
            <Animated.View
              key="step3"
              entering={FadeInRight.duration(250)}
              exiting={FadeOutLeft.duration(200)}
              style={styles.centeredStepWrapper}
            >
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContentCentered}
                keyboardShouldPersistTaps="handled"
              >
                <TouchableOpacity onPress={back} style={styles.retroBackBtn}>
                  <Text style={styles.retroBackText}>◄ BACK</Text>
                </TouchableOpacity>

                <Text style={styles.shrikhandTitle}>Preferences</Text>

                <Text style={styles.fieldLabel90s}>GENDER</Text>
                <View style={styles.genderPillRow}>
                  {["Male", "Female"].map((gender) => {
                    const isSelected = onboardingStore.state.gender === gender;
                    return (
                      <TouchableOpacity
                        key={gender}
                        activeOpacity={0.85}
                        onPress={() => onboardingStore.state.setGender(gender)}
                        style={[
                          styles.genderRetroCard,
                          isSelected && styles.genderRetroCardActive,
                        ]}
                      >
                        <Text
                          style={[
                            styles.genderRetroText,
                            isSelected && styles.genderRetroTextActive,
                          ]}
                        >
                          {gender.toUpperCase()}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <Text style={styles.fieldLabel90s}>FULL BODY PHOTO</Text>
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={handleImagePick}
                  style={styles.retroDropzone}
                >
                  {onboardingStore.state.bodyImage ? (
                    <View style={styles.fileSelectedRow}>
                      <TouchableOpacity
                        onPress={() => onboardingStore.state.setBodyImage(null)}
                        style={styles.retroRemoveBtn}
                      >
                        <Text style={styles.retroRemoveText}>DELETE</Text>
                      </TouchableOpacity>
                      <Text style={styles.fileName90s} numberOfLines={1}>
                        {onboardingStore.state.bodyImage?.name ||
                          "PHOTO_SELECTED.JPG"}
                      </Text>
                    </View>
                  ) : (
                    <View style={styles.dropzoneInner90s}>
                      <Text style={styles.dropzoneTitle90s}>UPLOAD PHOTO</Text>
                      <Text style={styles.dropzoneSub90s}>
                        JPG or PNG format
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={handleSubmit}
                  disabled={
                    !onboardingStore.state.gender ||
                    onboardingStore.state.loading ||
                    !onboardingStore.state.bodyImage
                  }
                  style={[
                    styles.retroCtaButton,
                    (!onboardingStore.state.gender ||
                      onboardingStore.state.loading ||
                      !onboardingStore.state.bodyImage) &&
                      styles.disabledRetroCta,
                  ]}
                >
                  <Text style={styles.retroCtaText}>Complete Setup</Text>
                </TouchableOpacity>

                {/* ================= GUEST SESSION WARNING CARD ================= */}
                <GuestSessionWarningCard />
              </ScrollView>
            </Animated.View>
          )}
        </View>
      </KeyboardAvoidingView>

      {/* ================= RESPONSIVE STITCHY DOCK ================= */}
      {!isKeyboardVisible && (
        <Animated.View
          pointerEvents="none"
          style={[styles.stitchyRetroDock, animatedMascotStyle]}
        >
          {/* Retro Oval Thought Bubble */}
          <View
            style={[styles.thoughtOval90s, { maxWidth: thoughtBubbleMaxWidth }]}
          >
            <Text style={styles.thoughtText90s}>{displayedText}</Text>
          </View>

          {/* Thought Dots */}
          <View style={styles.thoughtDotsCluster}>
            <View style={styles.dotLg} />
            <View style={styles.dotMd} />
            <View style={styles.dotSm} />
          </View>

          <Image
            source={step === 2 ? STITCHY_WRITING : STITCHY_WAVING}
            style={[
              styles.stitchyImage90s,
              { width: mascotWidth, height: mascotWidth },
            ]}
            resizeMode="contain"
          />
        </Animated.View>
      )}

      {/* ================= FULL SCREEN RETRO LOADER ================= */}
      <RetroCircleLoader visible={onboardingStore.state.loading} />
    </SafeAreaView>
  );
});

export default OnboardingScreen;

// ================= HARMONIZED VINTAGE-90s STYLES =================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF6EE",
  },
  keyboardView: {
    flex: 1,
  },
  topNavWindow: {
    backgroundColor: "#E2DACD",
    borderBottomWidth: 3,
    borderBottomColor: "#18181B",
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  windowControls: {
    flexDirection: "row",
    gap: 6,
  },
  controlDot: {
    width: 11,
    height: 11,
    borderRadius: 5.5,
    borderWidth: 1.5,
    borderColor: "#18181B",
  },
  retroLogoText: {
    fontFamily: "Bungee",
    fontSize: 18,
    color: "#18181B",
  },
  retroLogoDot: {
    color: "#6B8F71",
  },
  stepPillCluster: {
    flexDirection: "row",
    gap: 4,
  },
  stepPill: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#18181B",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  stepPillActive: {
    backgroundColor: "#F3C649",
  },
  stepPillInactive: {
    backgroundColor: "#E4E4E7",
  },
  stepPillText: {
    fontFamily: "PoppinsBold",
    fontSize: 10,
    color: "#18181B",
  },
  contentArea: {
    flex: 1,
    paddingHorizontal: 20,
  },
  centeredStepWrapper: {
    flex: 1,
  },
  scrollContentCentered: {
    flexGrow: 1,
    justifyContent: "center",
    paddingTop: 16,
    paddingBottom: 150, // Floating Stitchy Mascot အတွက် Bottom Space ခွာထားပေးပါသည်
  },
  handwritingBadge: {
    backgroundColor: "#F3C649",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 3,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#18181B",
    transform: [{ rotate: "-3deg" }],
    marginBottom: 8,
  },
  handwritingText: {
    fontFamily: "Damion",
    fontSize: 20,
    color: "#18181B",
  },
  bungeeHeadline: {
    fontFamily: "Bungee",
    fontSize: 28,
    color: "#18181B",
    lineHeight: 34,
  },
  highlightText: {
    color: "#6B8F71",
  },
  starburstTag: {
    backgroundColor: "#FFFFFF",
    alignSelf: "flex-start",
    borderWidth: 2,
    borderColor: "#18181B",
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginVertical: 10,
    boxShadow: "3px 3px 0px #18181B",
  },
  starburstText: {
    fontFamily: "PoppinsBold",
    fontSize: 10,
    color: "#18181B",
  },
  poppinsSubtext: {
    fontFamily: "Poppins",
    fontSize: 13,
    color: "#3F3F46",
    lineHeight: 20,
    marginBottom: 16,
  },
  shrikhandTitle: {
    fontFamily: "Shrikhand",
    fontSize: 26,
    color: "#18181B",
    marginBottom: 14,
  },
  retroBackBtn: {
    alignSelf: "flex-start",
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#18181B",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 10,
    boxShadow: "2px 2px 0px #18181B",
  },
  retroBackText: {
    fontFamily: "PoppinsBold",
    fontSize: 11,
    color: "#18181B",
  },
  retroCardForm: {
    gap: 10,
    marginBottom: 14,
  },
  fieldBlock: {
    gap: 4,
  },
  fieldLabel90s: {
    fontFamily: "Bungee",
    fontSize: 11,
    color: "#18181B",
  },
  retroInput: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2.5,
    borderColor: "#18181B",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontFamily: "PoppinsSemiBold",
    fontSize: 13,
    color: "#18181B",
    boxShadow: "4px 4px 0px #18181B",
  },
  retroTextArea: {
    height: 75,
    textAlignVertical: "top",
  },
  genderPillRow: {
    flexDirection: "row",
    gap: 12,
    marginVertical: 8,
  },
  genderRetroCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 2.5,
    borderColor: "#18181B",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    boxShadow: "4px 4px 0px #18181B",
  },
  genderRetroCardActive: {
    backgroundColor: "#F3C649",
  },
  genderRetroText: {
    fontFamily: "Bungee",
    fontSize: 13,
    color: "#18181B",
  },
  genderRetroTextActive: {
    color: "#18181B",
  },
  retroDropzone: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2.5,
    borderStyle: "dashed",
    borderColor: "#18181B",
    borderRadius: 12,
    padding: 14,
    marginVertical: 8,
    alignItems: "center",
    boxShadow: "4px 4px 0px #18181B",
  },
  dropzoneInner90s: {
    alignItems: "center",
  },
  dropzoneTitle90s: {
    fontFamily: "Bungee",
    fontSize: 11,
    color: "#18181B",
  },
  dropzoneSub90s: {
    fontFamily: "Poppins",
    fontSize: 10,
    color: "#71717A",
    marginTop: 2,
  },
  fileSelectedRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },
  fileName90s: {
    fontFamily: "PoppinsBold",
    fontSize: 11,
    color: "#18181B",
    maxWidth: "65%",
  },
  retroRemoveBtn: {
    backgroundColor: "#E57373",
    borderWidth: 2,
    borderColor: "#18181B",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  retroRemoveText: {
    fontFamily: "Bungee",
    fontSize: 9,
    color: "#FFFFFF",
  },
  retroCtaButton: {
    backgroundColor: "#F3C649",
    borderWidth: 2.5,
    borderColor: "#18181B",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 10,
    boxShadow: "4px 4px 0px #18181B",
  },
  disabledRetroCta: {
    opacity: 0.5,
  },
  retroCtaText: {
    fontFamily: "Bungee",
    fontSize: 14,
    color: "#18181B",
    letterSpacing: 0.5,
  },
  /* Floating Stitchy Dock */
  stitchyRetroDock: {
    position: "absolute",
    bottom: 8,
    right: 12,
    alignItems: "flex-end",
    zIndex: 99,
  },
  thoughtOval90s: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2.5,
    borderColor: "#18181B",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    boxShadow: "3px 3px 0px #18181B",
  },
  thoughtText90s: {
    fontFamily: "PoppinsBold",
    fontSize: 11,
    color: "#18181B",
    lineHeight: 15,
  },
  thoughtDotsCluster: {
    alignItems: "center",
    marginRight: 36,
    marginVertical: 2,
    gap: 2,
  },
  dotLg: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#18181B",
  },
  dotMd: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#18181B",
  },
  dotSm: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#18181B",
  },
  stitchyImage90s: {
    aspectRatio: 1,
  },
});
