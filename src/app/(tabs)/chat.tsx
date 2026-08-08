import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";

// Expo Google Fonts

// Mock Chat Message Type
interface ChatMessage {
  id: string;
  sender: "stitchy" | "user";
  type: "text" | "outfit_input" | "tryon_result";
  text?: string;
  imageUri?: string;
  timestamp: string;
}

export default function ChatScreen() {
  console.timeEnd("Chat Render");
  const router = useRouter();
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      sender: "stitchy",
      type: "text",
      text: "WOAH! WELCOME TO THE AI FITTING STUDIO!",
      timestamp: "10:00 AM",
    },
    {
      id: "2",
      sender: "stitchy",
      type: "text",
      text: "Tap the button below to send an outfit photo. I'll stitch it right onto your body profile!",
      timestamp: "10:01 AM",
    },
  ]);

  // Handle Photo Pick and Mock Processing
  const handlePickOutfitPhoto = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      alert("Permission to access photos is required!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.85,
    });

    if (!result.canceled && result.assets && result.assets[0]) {
      const selectedUri = result.assets[0].uri;

      // 1. Add User Sent Photo Message
      const userMsg: ChatMessage = {
        id: Date.now().toString(),
        sender: "user",
        type: "outfit_input",
        imageUri: selectedUri,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, userMsg]);
      setIsLoading(true);

      // 2. Simulate AI Processing Delay & Return Try-On Result
      setTimeout(() => {
        setIsLoading(false);

        const aiResponseMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          sender: "stitchy",
          type: "tryon_result",
          text: "BOOM! HERE IS YOUR VIRTUAL TRY-ON LOOK! ✦",
          imageUri: selectedUri,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };

        setMessages((prev) => [...prev, aiResponseMsg]);
      }, 2500);
    }
  };

  // Responsive dynamic values
  const maxBubbleWidth = screenWidth * 0.72;
  const outfitImageWidth = screenWidth * 0.52;
  const resultImageWidth = screenWidth * 0.62;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* ================= 90s RETRO HEADER ================= */}
      <View style={styles.headerWindow}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>◄ BACK</Text>
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>FITTING ROOM</Text>
          <Text style={styles.headerSubtitle}>✦ STITCHY AI ASSISTANT</Text>
        </View>

        <View style={styles.onlineBadge}>
          <View style={styles.onlineDot} />
          <Text style={styles.onlineText}>LIVE</Text>
        </View>
      </View>

      {/* ================= MESSAGES FEED ================= */}
      <ScrollView
        style={styles.chatArea}
        contentContainerStyle={styles.chatScrollContent}
        showsVerticalScrollIndicator={false}
      >
        {messages.map((msg) => (
          <View
            key={msg.id}
            style={[
              styles.messageWrapper,
              msg.sender === "user"
                ? styles.userWrapper
                : styles.stitchyWrapper,
            ]}
          >
            {/* Stitchy Avatar */}
            {msg.sender === "stitchy" && (
              <View style={styles.avatarCircle}>
                <Image
                  source={require("../../../assets/mascot/stitchy_waving.png")}
                  style={styles.avatarImage}
                  resizeMode="contain"
                />
              </View>
            )}

            <View style={[styles.bubbleColumn, { maxWidth: maxBubbleWidth }]}>
              {/* Text Bubble */}
              {msg.text && (
                <View
                  style={[
                    styles.chatBubble,
                    msg.sender === "user"
                      ? styles.userBubble
                      : styles.stitchyBubble,
                  ]}
                >
                  <Text style={styles.bubbleText}>{msg.text}</Text>
                </View>
              )}

              {/* User Sent Outfit Photo Card */}
              {msg.type === "outfit_input" && msg.imageUri && (
                <View style={styles.photoCard}>
                  <Text style={styles.photoTag}>SENT OUTFIT ⚡</Text>
                  <Image
                    source={{ uri: msg.imageUri }}
                    style={[
                      styles.sentOutfitImage,
                      {
                        width: outfitImageWidth,
                        height: outfitImageWidth * 1.25,
                      },
                    ]}
                    resizeMode="cover"
                  />
                </View>
              )}

              {/* AI Try-On Result Card */}
              {msg.type === "tryon_result" && msg.imageUri && (
                <View style={styles.tryOnResultCard}>
                  <View style={styles.resultBadge}>
                    <Text style={styles.resultBadgeText}>TRY-ON RESULT ★</Text>
                  </View>
                  <Image
                    source={{ uri: msg.imageUri }}
                    style={[
                      styles.resultImage,
                      {
                        width: resultImageWidth,
                        height: resultImageWidth * 1.3,
                      },
                    ]}
                    resizeMode="cover"
                  />
                  <TouchableOpacity style={styles.saveLookBtn}>
                    <Text style={styles.saveLookText}>+ SAVE TO CLOSET</Text>
                  </TouchableOpacity>
                </View>
              )}

              <Text style={styles.timestampText}>{msg.timestamp}</Text>
            </View>
          </View>
        ))}

        {/* Loading Indicator Bubble when AI Processing */}
        {isLoading && (
          <View style={[styles.messageWrapper, styles.stitchyWrapper]}>
            <View style={styles.avatarCircle}>
              <Image
                source={require("../../../assets/mascot/stitchy_writing.png")}
                style={styles.avatarImage}
                resizeMode="contain"
              />
            </View>
            <View style={styles.loadingBubble}>
              <ActivityIndicator color="#18181B" size="small" />
              <Text style={styles.loadingText}>STITCHING YOUR LOOK...</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// ================= RESPONSIVE STYLESHEET =================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF6EE", // Warm Canvas Cream
  },
  headerWindow: {
    backgroundColor: "#E2DACD",
    borderBottomWidth: 3,
    borderBottomColor: "#18181B",
    paddingHorizontal: "4%",
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#18181B",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    boxShadow: "2px 2px 0px #18181B",
  },
  backButtonText: {
    fontFamily: "PoppinsBold",
    fontSize: 10,
    color: "#18181B",
  },
  headerCenter: {
    alignItems: "center",
  },
  headerTitle: {
    fontFamily: "Bungee",
    fontSize: 15,
    color: "#18181B",
  },
  headerSubtitle: {
    fontFamily: "PoppinsBold",
    fontSize: 9,
    color: "#6B8F71",
  },
  onlineBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#18181B",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#81C784",
  },
  onlineText: {
    fontFamily: "Bungee",
    fontSize: 9,
    color: "#18181B",
  },
  chatArea: {
    flex: 1,
  },
  chatScrollContent: {
    paddingHorizontal: "4%",
    paddingVertical: 14,
    gap: 14,
  },
  messageWrapper: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    width: "100%",
  },
  stitchyWrapper: {
    justifyContent: "flex-start",
  },
  userWrapper: {
    justifyContent: "flex-end",
    flexDirection: "row-reverse",
  },
  avatarCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#18181B",
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "2px 2px 0px #18181B",
  },
  avatarImage: {
    width: 28,
    height: 28,
  },
  bubbleColumn: {
    gap: 4,
  },
  chatBubble: {
    borderWidth: 2.5,
    borderColor: "#18181B",
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 9,
    boxShadow: "3px 3px 0px #18181B",
  },
  stitchyBubble: {
    backgroundColor: "#FFFFFF",
  },
  userBubble: {
    backgroundColor: "#F3C649", // Mustard Yellow for User
  },
  bubbleText: {
    fontFamily: "PoppinsSemiBold",
    fontSize: 12.5,
    color: "#18181B",
    lineHeight: 17,
  },
  timestampText: {
    fontFamily: "Poppins",
    fontSize: 8.5,
    color: "#71717A",
    marginTop: 2,
    alignSelf: "flex-end",
  },
  photoCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2.5,
    borderColor: "#18181B",
    borderRadius: 16,
    padding: 8,
    boxShadow: "3px 3px 0px #18181B",
  },
  photoTag: {
    fontFamily: "Bungee",
    fontSize: 9.5,
    color: "#18181B",
    marginBottom: 6,
  },
  sentOutfitImage: {
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#18181B",
  },
  tryOnResultCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2.5,
    borderColor: "#18181B",
    borderRadius: 16,
    padding: 8,
    boxShadow: "3px 3px 0px #18181B",
    alignItems: "center",
  },
  resultBadge: {
    backgroundColor: "#6B8F71",
    borderWidth: 1.5,
    borderColor: "#18181B",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginBottom: 6,
  },
  resultBadgeText: {
    fontFamily: "Bungee",
    fontSize: 9,
    color: "#FFFFFF",
  },
  resultImage: {
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#18181B",
  },
  saveLookBtn: {
    backgroundColor: "#F3C649",
    borderWidth: 2,
    borderColor: "#18181B",
    borderRadius: 8,
    paddingVertical: 7,
    marginTop: 8,
    width: "100%",
    alignItems: "center",
    boxShadow: "2px 2px 0px #18181B",
  },
  saveLookText: {
    fontFamily: "Bungee",
    fontSize: 10,
    color: "#18181B",
  },
  loadingBubble: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#FFFFFF",
    borderWidth: 2.5,
    borderColor: "#18181B",
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    boxShadow: "3px 3px 0px #18181B",
  },
  loadingText: {
    fontFamily: "Bungee",
    fontSize: 10,
    color: "#18181B",
  },
});
