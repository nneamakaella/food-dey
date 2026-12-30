import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#F5F1E9" } }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="welcome" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="recipe/[id]" />
        <Stack.Screen name="moments" />
        <Stack.Screen name="budget" />
        <Stack.Screen name="favorites" />
        <Stack.Screen name="ai-chef" />
        <Stack.Screen name="profile" />
      </Stack>
    </SafeAreaProvider>
  );
}
