import React, { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../../components/Screen";
import TopBar from "../../components/TopBar";
import Drawer from "../../components/Drawer";
import SectionTitle from "../../components/SectionTitle";
import { colors } from "../../theme/colors";

type Item = { name: string; quantity: string; expiry: string };
const initial: Item[] = [
  { name: "Rice", quantity: "2.5 kg", expiry: "No expiry date" },
  { name: "Red beans", quantity: "1 kg", expiry: "Best before: Dec 2026" },
  { name: "Tomatoes", quantity: "6 pieces", expiry: "Use soon" },
  { name: "Palm oil", quantity: "750 ml", expiry: "No expiry date" }
];

export default function PantryScreen() {
  const [drawer, setDrawer] = useState(false);
  const [items, setItems] = useState(initial);
  const [name, setName] = useState("");
  function addItem() {
    if (!name.trim()) return;
    setItems((current) => [...current, { name: name.trim(), quantity: "Not set", expiry: "Not set" }]);
    setName("");
  }
  return (
    <Screen contentStyle={{ paddingTop: 8 }}>
      <Drawer visible={drawer} onClose={() => setDrawer(false)} />
      <TopBar title="Digital pantry" subtitle="Know what you have at home" onMenu={() => setDrawer(true)} />
      <View style={{ backgroundColor: colors.dark, padding: 20, borderRadius: 23, marginTop: 16 }}>
        <Text style={{ color: colors.accentLight, fontWeight: "800", letterSpacing: 2, fontSize: 10 }}>YOUR KITCHEN INVENTORY</Text>
        <Text style={{ color: colors.white, fontSize: 24, fontWeight: "800", marginTop: 8 }}>{items.length} items tracked</Text>
        <Text style={{ color: "#D0CEC4", fontSize: 12, marginTop: 6 }}>Keep quantities and expiry dates visible so ingredients do not get forgotten.</Text>
      </View>
      <View style={{ marginTop: 25 }}>
        <SectionTitle title="Add an ingredient" />
        <View style={{ flexDirection: "row", alignItems: "center", backgroundColor: colors.surface, borderRadius: 15, borderWidth: 1, borderColor: colors.line, paddingLeft: 13, paddingRight: 5, height: 50 }}>
          <TextInput value={name} onChangeText={setName} placeholder="e.g. Onions" placeholderTextColor={colors.muted} style={{ flex: 1, color: colors.ink }} />
          <Pressable onPress={addItem} style={{ backgroundColor: colors.dark, paddingHorizontal: 15, paddingVertical: 11, borderRadius: 11 }}><Text style={{ color: colors.white, fontWeight: "800", fontSize: 12 }}>Add</Text></Pressable>
        </View>
      </View>
      <View style={{ marginTop: 25 }}>
        <SectionTitle title="In your pantry" />
        {items.map((item, index) => <View key={`${item.name}-${index}`} style={{ backgroundColor: colors.surface, borderRadius: 17, padding: 16, marginBottom: 10, flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: colors.line }}>
          <View style={{ width: 40, height: 40, borderRadius: 13, backgroundColor: colors.surfaceMuted, alignItems: "center", justifyContent: "center" }}><Ionicons name="leaf-outline" size={19} color={colors.olive} /></View>
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={{ color: colors.ink, fontWeight: "800", fontSize: 14 }}>{item.name}</Text>
            <Text style={{ color: colors.muted, fontSize: 11, marginTop: 4 }}>{item.quantity}  ·  {item.expiry}</Text>
          </View>
          <Pressable onPress={() => setItems((current) => current.filter((_, i) => i !== index))}><Ionicons name="close-circle-outline" size={21} color={colors.muted} /></Pressable>
        </View>)}
      </View>
    </Screen>
  );
}
