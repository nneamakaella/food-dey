import React, { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../../components/Screen";
import TopBar from "../../components/TopBar";
import Drawer from "../../components/Drawer";
import SectionTitle from "../../components/SectionTitle";
import { colors } from "../../theme/colors";

export default function GroceriesScreen() {
  const [drawer, setDrawer] = useState(false);
  const [entry, setEntry] = useState("");
  const [items, setItems] = useState([
    { name: "Fresh tomatoes", done: false },
    { name: "Onions", done: false },
    { name: "Ugu leaves", done: true },
    { name: "Chicken", done: false },
    { name: "Long-grain rice", done: false }
  ]);
  function addItem() {
    if (!entry.trim()) return;
    setItems((current) => [...current, { name: entry.trim(), done: false }]);
    setEntry("");
  }
  const checked = items.filter((item) => item.done).length;
  return (
    <Screen contentStyle={{ paddingTop: 8 }}>
      <Drawer visible={drawer} onClose={() => setDrawer(false)} />
      <TopBar title="Grocery list" subtitle="Everything you need, in one place" onMenu={() => setDrawer(true)} />
      <View style={{ backgroundColor: colors.dark, padding: 20, borderRadius: 23, marginTop: 16 }}>
        <Text style={{ color: colors.accentLight, fontWeight: "800", letterSpacing: 2, fontSize: 10 }}>SHOPPING PROGRESS</Text>
        <Text style={{ color: colors.white, fontSize: 26, fontWeight: "800", marginTop: 8 }}>{checked} of {items.length} items done</Text>
        <View style={{ height: 6, backgroundColor: "#55584F", borderRadius: 8, marginTop: 15, overflow: "hidden" }}><View style={{ height: 6, width: `${items.length ? checked / items.length * 100 : 0}%`, backgroundColor: colors.accentLight, borderRadius: 8 }} /></View>
      </View>
      <View style={{ marginTop: 25 }}>
        <SectionTitle title="Add to your list" />
        <View style={{ flexDirection: "row", alignItems: "center", backgroundColor: colors.surface, borderRadius: 15, borderWidth: 1, borderColor: colors.line, paddingLeft: 13, paddingRight: 5, height: 50 }}>
          <TextInput value={entry} onChangeText={setEntry} placeholder="Add an item..." placeholderTextColor={colors.muted} style={{ flex: 1, color: colors.ink }} />
          <Pressable onPress={addItem} style={{ backgroundColor: colors.dark, paddingHorizontal: 15, paddingVertical: 11, borderRadius: 11 }}><Text style={{ color: colors.white, fontWeight: "800", fontSize: 12 }}>Add</Text></Pressable>
        </View>
      </View>
      <View style={{ marginTop: 25 }}>
        <SectionTitle title="Shopping list" />
        {items.map((item, index) => <View key={`${item.name}-${index}`} style={{ backgroundColor: colors.surface, borderRadius: 16, padding: 15, marginBottom: 9, flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: colors.line }}>
          <Pressable onPress={() => setItems((current) => current.map((value, i) => i === index ? { ...value, done: !value.done } : value))}>
            <Ionicons name={item.done ? "checkbox" : "square-outline"} size={23} color={item.done ? colors.olive : colors.muted} />
          </Pressable>
          <Text style={{ flex: 1, marginLeft: 12, color: item.done ? colors.muted : colors.ink, textDecorationLine: item.done ? "line-through" : "none", fontWeight: "700", fontSize: 14 }}>{item.name}</Text>
          <Pressable onPress={() => setItems((current) => current.filter((_, i) => i !== index))}><Ionicons name="trash-outline" size={18} color={colors.muted} /></Pressable>
        </View>)}
      </View>
    </Screen>
  );
}
