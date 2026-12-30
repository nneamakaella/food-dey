import React from "react";
import { Image, Modal, Pressable, ScrollView, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { colors } from "../theme/colors";

type Props = { visible: boolean; onClose: () => void };

const links = [
  { label: "Special Moments", icon: "sparkles", route: "/moments" },
  { label: "Meal Planner", icon: "calendar-outline", route: "/(tabs)/planner" },
  { label: "Budget Meals", icon: "wallet-outline", route: "/budget" },
  { label: "Digital Pantry", icon: "file-tray-stacked-outline", route: "/(tabs)/pantry" },
  { label: "Grocery List", icon: "basket-outline", route: "/(tabs)/groceries" },
  { label: "Favourites", icon: "heart-outline", route: "/favorites" },
  { label: "AI Chef", icon: "chatbubbles-outline", route: "/ai-chef" },
  { label: "Profile & Preferences", icon: "person-circle-outline", route: "/profile" }
] as const;

export default function Drawer({ visible, onClose }: Props) {
  function go(route: string) {
    onClose();
    router.push(route as never);
  }

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <View style={{ flex: 1, flexDirection: "row", backgroundColor: "rgba(22,24,21,0.42)" }}>
        <View style={{ width: "82%", maxWidth: 340, backgroundColor: colors.dark, paddingTop: 58, paddingHorizontal: 22, paddingBottom: 24 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Image source={require("../assets/fooddey-artisan-icon.png")} style={{ width: 48, height: 48, borderRadius: 12, marginRight: 10 }} />
              <View>
              <Text style={{ color: colors.white, fontSize: 27, fontWeight: "800" }}>Food Dey</Text>
              <Text style={{ color: "#C8C3B8", marginTop: 4, fontSize: 12 }}>Make everyday meals easier.</Text>
              </View>
            </View>
            <Pressable onPress={onClose} style={{ padding: 8 }}>
              <Ionicons name="close" size={24} color={colors.white} />
            </Pressable>
          </View>
          <Text style={{ color: colors.accentLight, fontSize: 10, letterSpacing: 2, fontWeight: "800", marginBottom: 12 }}>YOUR KITCHEN, ORGANIZED</Text>
          <ScrollView showsVerticalScrollIndicator={false}>
            {links.map((item) => (
              <Pressable key={item.label} onPress={() => go(item.route)} style={{ flexDirection: "row", alignItems: "center", paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: "#41443D" }}>
                <Ionicons name={item.icon as never} size={20} color={colors.accentLight} />
                <Text style={{ color: "#F7F2E9", fontSize: 15, marginLeft: 14, fontWeight: "600" }}>{item.label}</Text>
                <View style={{ flex: 1 }} />
                <Ionicons name="chevron-forward" size={16} color="#8F9187" />
              </Pressable>
            ))}
          </ScrollView>
          <Text style={{ color: "#9C9D94", fontSize: 11, marginTop: 18 }}>Good food. Less waste. Better days.</Text>
        </View>
        <Pressable style={{ flex: 1 }} onPress={onClose} />
      </View>
    </Modal>
  );
}
