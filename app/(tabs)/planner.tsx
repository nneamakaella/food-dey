import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import Screen from "../../components/Screen";
import TopBar from "../../components/TopBar";
import Drawer from "../../components/Drawer";
import SectionTitle from "../../components/SectionTitle";
import { colors } from "../../theme/colors";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const slots = ["Breakfast", "Lunch", "Dinner"];

export default function PlannerScreen() {
  const [drawer, setDrawer] = useState(false);
  const [day, setDay] = useState("Mon");
  const [planned, setPlanned] = useState<Record<string, string>>({});
  return (
    <Screen contentStyle={{ paddingTop: 8 }}>
      <Drawer visible={drawer} onClose={() => setDrawer(false)} />
      <TopBar title="Meal planner" subtitle="A calmer way to plan your week" onMenu={() => setDrawer(true)} />
      <View style={{ backgroundColor: colors.dark, borderRadius: 24, padding: 20, marginTop: 16 }}>
        <Text style={{ color: colors.accentLight, fontSize: 10, letterSpacing: 2, fontWeight: "800" }}>YOUR WEEK, AT A GLANCE</Text>
        <Text style={{ color: colors.white, fontSize: 23, fontWeight: "800", marginTop: 9 }}>Plan ahead. Eat better.</Text>
        <Text style={{ color: "#D2D0C7", fontSize: 12, marginTop: 7 }}>Choose a day and add a meal to each part of your day.</Text>
      </View>
      <View style={{ marginTop: 25 }}>
        <SectionTitle title="This week" />
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          {days.map((d) => <Pressable key={d} onPress={() => setDay(d)} style={{ width: 42, height: 48, borderRadius: 14, alignItems: "center", justifyContent: "center", backgroundColor: day === d ? colors.accent : colors.surface, borderWidth: 1, borderColor: colors.line }}><Text style={{ color: day === d ? colors.white : colors.inkSoft, fontWeight: "800", fontSize: 11 }}>{d}</Text></Pressable>)}
        </View>
      </View>
      <View style={{ marginTop: 24 }}>
        <SectionTitle title={`${day}'s meals`} />
        {slots.map((slot) => {
          const key = `${day}-${slot}`;
          return <View key={slot} style={{ backgroundColor: colors.surface, padding: 17, borderRadius: 18, marginBottom: 12, borderWidth: 1, borderColor: colors.line }}>
            <Text style={{ color: colors.muted, fontSize: 11, fontWeight: "800", letterSpacing: 1 }}>{slot.toUpperCase()}</Text>
            <Text style={{ color: colors.ink, fontSize: 15, fontWeight: "700", marginTop: 8 }}>{planned[key] || "Nothing planned yet"}</Text>
            <Pressable onPress={() => setPlanned((current) => ({ ...current, [key]: current[key] ? "" : "Jollof rice with grilled chicken" }))} style={{ marginTop: 12, alignSelf: "flex-start" }}>
              <Text style={{ color: colors.olive, fontWeight: "800", fontSize: 12 }}>{planned[key] ? "Remove meal" : "+ Add a meal"}</Text>
            </Pressable>
          </View>;
        })}
      </View>
    </Screen>
  );
}
