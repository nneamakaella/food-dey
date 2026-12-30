import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../components/Screen";
import TopBar from "../components/TopBar";
import Drawer from "../components/Drawer";
import SectionTitle from "../components/SectionTitle";
import { colors } from "../theme/colors";

const preferences = ["No preference", "Vegetarian", "Low spice", "No seafood", "Family-friendly"];

export default function ProfileScreen() {
  const [drawer, setDrawer] = useState(false);
  const [selected, setSelected] = useState("Family-friendly");
  return (
    <Screen contentStyle={{ paddingTop: 8 }}>
      <Drawer visible={drawer} onClose={() => setDrawer(false)} />
      <TopBar title="Household profile" subtitle="Make Food Dey fit your home" onMenu={() => setDrawer(true)} />
      <View style={{ backgroundColor: colors.dark, borderRadius: 23, padding: 20, marginTop: 16, flexDirection: "row", alignItems: "center" }}>
        <View style={{ width: 54, height: 54, borderRadius: 18, backgroundColor: colors.accent, alignItems: "center", justifyContent: "center" }}><Ionicons name="person" size={25} color={colors.white} /></View>
        <View style={{ marginLeft: 14 }}><Text style={{ color: colors.white, fontSize: 18, fontWeight: "800" }}>Your household</Text><Text style={{ color: "#D0CEC4", fontSize: 11, marginTop: 4 }}>Preferences and meal needs</Text></View>
      </View>
      <View style={{ marginTop: 25 }}>
        <SectionTitle title="Food preferences" />
        {preferences.map((item) => <Pressable key={item} onPress={() => setSelected(item)} style={{ backgroundColor: colors.surface, borderRadius: 15, padding: 16, marginBottom: 9, flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: selected === item ? colors.accent : colors.line }}>
          <Text style={{ color: colors.ink, fontWeight: "700", flex: 1 }}>{item}</Text>
          <Ionicons name={selected === item ? "radio-button-on" : "radio-button-off"} size={20} color={selected === item ? colors.accent : colors.muted} />
        </Pressable>)}
      </View>
      <Text style={{ color: colors.muted, fontSize: 11, marginTop: 8 }}>Household profiles, allergies and multiple family members can be expanded in the next development phase.</Text>
    </Screen>
  );
}
