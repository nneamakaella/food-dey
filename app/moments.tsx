import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../components/Screen";
import TopBar from "../components/TopBar";
import Drawer from "../components/Drawer";
import SectionTitle from "../components/SectionTitle";
import { moments } from "../data/moments";
import { colors } from "../theme/colors";

export default function MomentsScreen() {
  const [drawer, setDrawer] = useState(false);
  return (
    <Screen contentStyle={{ paddingTop: 8 }}>
      <Drawer visible={drawer} onClose={() => setDrawer(false)} />
      <TopBar title="Special Moments" subtitle="Thoughtful food for life's occasions" onMenu={() => setDrawer(true)} />
      <View style={{ backgroundColor: colors.dark, borderRadius: 23, padding: 20, marginTop: 16 }}>
        <Text style={{ color: colors.accentLight, fontSize: 10, letterSpacing: 2, fontWeight: "800" }}>MORE THAN EVERYDAY MEALS</Text>
        <Text style={{ color: colors.white, fontSize: 23, lineHeight: 29, fontWeight: "800", marginTop: 9 }}>Show up with something thoughtful.</Text>
        <Text style={{ color: "#D0CEC4", fontSize: 12, lineHeight: 19, marginTop: 8 }}>Find food ideas for the moments when a little extra care matters.</Text>
      </View>
      <View style={{ marginTop: 25 }}>
        <SectionTitle title="Choose an occasion" />
        <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" }}>
          {moments.map((moment) => <Pressable key={moment.title} style={{ width: "48%", backgroundColor: colors.surface, borderRadius: 19, padding: 15, marginBottom: 13, borderWidth: 1, borderColor: colors.line }}>
            <View style={{ width: 43, height: 43, borderRadius: 14, backgroundColor: moment.color, alignItems: "center", justifyContent: "center" }}><Ionicons name={moment.icon as never} size={21} color={colors.ink} /></View>
            <Text style={{ color: colors.ink, fontSize: 14, fontWeight: "800", marginTop: 14 }}>{moment.title}</Text>
            <Text style={{ color: colors.muted, fontSize: 11, lineHeight: 16, marginTop: 5 }}>{moment.subtitle}</Text>
          </Pressable>)}
        </View>
      </View>
    </Screen>
  );
}
