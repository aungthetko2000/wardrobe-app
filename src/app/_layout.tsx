import sessionService from "@/service/session/sessionService";

import { Bungee_400Regular } from "@expo-google-fonts/bungee";
import { Damion_400Regular } from "@expo-google-fonts/damion";
import {
  Poppins_400Regular,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from "@expo-google-fonts/poppins";
import { Shrikhand_400Regular } from "@expo-google-fonts/shrikhand";

import { useFonts } from "expo-font";
import { Stack, useRouter, useSegments } from "expo-router";
import { observer } from "mobx-react-lite";
import { useEffect, useState } from "react";

import { useStore } from "../store/useStore";

const RootLayout = observer(() => {
  const router = useRouter();
  const segments = useSegments();

  const { closetStore } = useStore();

  const [isInitializing, setIsInitializing] = useState(true);

  // Load fonts FIRST
  const [fontsLoaded] = useFonts({
    Bungee: Bungee_400Regular,
    Shrikhand: Shrikhand_400Regular,
    Poppins: Poppins_400Regular,
    PoppinsSemiBold: Poppins_600SemiBold,
    PoppinsBold: Poppins_700Bold,
    Damion: Damion_400Regular,
  });

  // Initialize session
  useEffect(() => {
    const initializeApp = async () => {
      try {
        const session = await sessionService.get();

        if (!session) {
          return;
        }

        await closetStore.getClosetById(session.closetId);
      } catch (error) {
        console.error("Failed to initialize app:", error);
      } finally {
        setIsInitializing(false);
      }
    };

    initializeApp();
  }, []);

  // Handle routing
  useEffect(() => {
    if (isInitializing || !fontsLoaded) {
      return;
    }

    const hasActiveCloset = !!closetStore.state.selectedCloset?.closetId;

    const inOnboarding = segments[0] === "onboarding";

    if (!hasActiveCloset && !inOnboarding) {
      router.replace("/onboarding");
    } else if (hasActiveCloset && inOnboarding) {
      router.replace("/");
    }
  }, [
    isInitializing,
    fontsLoaded,
    closetStore.state.selectedCloset?.closetId,
    segments,
  ]);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="onboarding" />
      <Stack.Screen name="closet-workspace" />
    </Stack>
  );
});

export default RootLayout;
