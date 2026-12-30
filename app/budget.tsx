import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import Screen from "../components/Screen";
import TopBar from "../components/TopBar";
import Drawer from "../components/Drawer";
import RecipeCard from "../components/RecipeCard";
import SectionTitle from "../components/SectionTitle";
import { recipes } from "../data/recipes";
import { colors } from "../theme/colors";

export default function BudgetScreen() {
  const [drawer, setDrawer] = useState(false);
  const [budget, setBudget] = useState("₦2,000");
  return (
    <Screen contentStyle={{ paddingTop: 8 }}>
      <Drawer visible={drawer} onClose={() => setDrawer(false)} />
      <TopBar title="Budget meals" subtitle="Make your food budget go further" onMenu={() => setDrawer(true)} />
      <View style={{ backgroundColor: colors.dark, borderRadius: 23, padding: 20, marginTop: 16 }}>
        <Text style={{ color: colors.accentLight, fontSize: 10, letterSpacing: 2, fontWeight: "800" }}>COOK WELL, SPEND WISELY</Text>
        <Text style={{ color: colors.white, fontSize: 23, fontWeight: "800", marginTop: 9 }}>What are you working with?</Text>
        <Text style={{ color: "#D0CEC4", fontSize: 12, marginTop: 6 }}>Choose a sample budget to explore affordable meal ideas.</Text>
        <View style={{ flexDirection: "row", marginTop: 16 }}>
          {["₦1,000", "₦2,000", "₦5,000"].map((amount) => <Pressable key={amount} onPress={() => setBudget(amount)} style={{ backgroundColor: budget === amount ? colors.accent : "#45483F", paddingHorizontal: 13, paddingVertical: 10, borderRadius: 12, marginRight: 8 }}><Text style={{ color: colors.white, fontSize: 12, fontWeight: "800" }}>{amount}</Text></Pressable>)}
        </View>
      </View>
      <View style={{ marginTop: 25 }}>
        <SectionTitle title={`Ideas around ${budget}`} />
        {recipes.filter((recipe) => recipe.tags.includes("Budget friendly") || recipe.tags.includes("Affordable") || recipe.id === "yam-egg").map((recipe) => <View key={recipe.id} style={{ marginBottom: 14 }}><RecipeCard recipe={recipe} /></View>)}
      </View>
      <Text style={{ color: colors.muted, fontSize: 11, lineHeight: 17, marginTop: 3 }}>Budget amounts are prototype filters, not live market prices. Ingredient prices will need to be localized and updated before launch.</Text>
    </Screen>
  );
}
