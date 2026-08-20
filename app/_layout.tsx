import { useFonts } from "expo-font";
import { Stack } from "expo-router";

export default function RootLayout() {

  const [myFonts] = useFonts({
    "Canilera DEMO": require("../assets/fonts/Canilera DEMO.ttf"),
    "Hiphep-Regular": require("../assets/fonts/Hiphep-Regular.otf"),
  });

  console.log("fonts",myFonts);

  return (
    <Stack>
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
      />
    </Stack>
  );
}
