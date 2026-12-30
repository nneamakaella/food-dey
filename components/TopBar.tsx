import React from "react";
import { Image, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";

type Props = { title?: string; onMenu: () => void; subtitle?: string };

export default function TopBar({ title = "Food Dey", subtitle, onMenu }: Props) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 12 }}>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Image source={require("../assets/fooddey-artisan-icon.png")} style={{ width: 42, height: 42, borderRadius: 12, marginRight: 10 }} />
        <View>
        <Text style={{ color: colors.ink, fontSize: 24, fontWeight: "800", letterSpacing: -0.7 }}>{title}</Text>
        {subtitle ? <Text style={{ color: colors.muted, fontSize: 12, marginTop: 3 }}>{subtitle}</Text> : null}
        </View>
      </View>
      <Pressable onPress={onMenu} style={{ width: 44, height: 44, borderRadius: 15, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: colors.line }}>
        <Ionicons name="menu-outline" size={23} color={colors.ink} />
      </Pressable>
    </View>
  );
}
