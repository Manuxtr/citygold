import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { useAuthStore } from "../config/useauthstore";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const user = useAuthStore((state) => state.user);
  const initializeAuth = useAuthStore((state) => state.initializeAuth);
  const isInitializing = useAuthStore((state) => state.isInitializing);

  useEffect(() => {
    initializeAuth();
  }, []);

  const [myFonts] = useFonts({
    "Canilera DEMO": require("../assets/fonts/Canilera DEMO.ttf"),
    "Hiphep-Regular": require("../assets/fonts/Hiphep-Regular.otf"),
  });

  useEffect(() => {
    if (myFonts && !isInitializing) {
      SplashScreen.hideAsync();
    }
  }, [myFonts, isInitializing]);

  if (!myFonts || isInitializing) {
    return null;
  }

  return (
    <Stack initialRouteName={user ? "(tabs)" : "index"}>
      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
          title: "tabs",
        }}
      />
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
          title: "index",
        }}
      />
      <Stack.Screen
        name="signup"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
