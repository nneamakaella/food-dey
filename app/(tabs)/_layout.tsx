import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: "#92948B",
        tabBarStyle: {
          height: 68,
          paddingTop: 8,
          paddingBottom: 9,
          backgroundColor: colors.surface,
          borderTopColor: colors.line
        },
        tabBarLabelStyle: { fontSize: 10, fontWeight: "700" }
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Discover", tabBarIcon: ({ color, size }) => <Ionicons name="compass-outline" size={size} color={color} /> }} />
      <Tabs.Screen name="planner" options={{ title: "Planner", tabBarIcon: ({ color, size }) => <Ionicons name="calendar-outline" size={size} color={color} /> }} />
      <Tabs.Screen name="pantry" options={{ title: "Pantry", tabBarIcon: ({ color, size }) => <Ionicons name="file-tray-stacked-outline" size={size} color={color} /> }} />
      <Tabs.Screen name="groceries" options={{ title: "Groceries", tabBarIcon: ({ color, size }) => <Ionicons name="basket-outline" size={size} color={color} /> }} />
    </Tabs>
  );
}
