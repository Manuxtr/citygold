import { useFonts } from "expo-font";
import { Redirect, Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { useAuthStore } from "../config/useauthstore";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const initializeAuth = useAuthStore((state) => state.initializeAuth);
  const isInitializing = useAuthStore((state) => state.isInitializing);

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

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
    <>
      {isAuthenticated && user ? <Redirect href="/(tabs)/feeds" /> : null}
      <Stack initialRouteName={isAuthenticated && user ? "(tabs)" : "index"}>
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
    </>
  );
}
