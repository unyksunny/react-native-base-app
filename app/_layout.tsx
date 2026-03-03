import { Stack } from "expo-router";
import "../global.css";
export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Splash (no header) */}
      <Stack.Screen name="index" options={{ headerShown: false }} />
      {/* Home (with header) */}
      <Stack.Screen
        name="home"
        options={{
          title: "Home",
          headerShown: true,
        }}
      />
      {/* Details */}
      <Stack.Screen
        name="pokemon/[name]"
        options={{
          title: "Details",
          headerShown: true,
          headerBackButtonDisplayMode: "minimal",
        }}
      />
    </Stack>
  );
}
