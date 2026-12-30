import React, { useState } from "react";
import { Text, View } from "react-native";
import Screen from "../components/Screen";
import TopBar from "../components/TopBar";
import Drawer from "../components/Drawer";
import SectionTitle from "../components/SectionTitle";
import RecipeCard from "../components/RecipeCard";
import { recipes } from "../data/recipes";
import { colors } from "../theme/colors";

export default function FavoritesScreen() {
  const [drawer, setDrawer] = useState(false);
  return (
    <Screen contentStyle={{ paddingTop: 8 }}>
      <Drawer visible={drawer} onClose={() => setDrawer(false)} />
      <TopBar title="Favourites" subtitle="Your saved kitchen inspiration" onMenu={() => setDrawer(true)} />
      <View style={{ marginTop: 22 }}><SectionTitle title="Saved recipes" /></View>
      {recipes.slice(0, 2).map((recipe) => <View key={recipe.id} style={{ marginBottom: 14 }}><RecipeCard recipe={recipe} /></View>)}
      <Text style={{ color: colors.muted, fontSize: 11, marginTop: 4 }}>Prototype note: saved recipes are sample content for now.</Text>
    </Screen>
  );
}
