import React, { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../../components/Screen";
import TopBar from "../../components/TopBar";
import Drawer from "../../components/Drawer";
import RecipeCard from "../../components/RecipeCard";
import SectionTitle from "../../components/SectionTitle";
import { recipes } from "../../data/recipes";
import { colors } from "../../theme/colors";

const categories = ["All", "Breakfast", "Lunch", "Dinner"];
const cuisines = ["All", "Igbo", "Yoruba", "Hausa", "Other Tribes"];

export default function HomeScreen() {
  const [drawer, setDrawer] = useState(false);
  const [category, setCategory] = useState("All");
  const [cuisine, setCuisine] = useState("All");
  const [search, setSearch] = useState("");
  const [userName, setUserName] = useState("");

  useEffect(() => {
    AsyncStorage.getItem("fooddey_user_name").then((name) => setUserName(name || ""));
  }, []);

  const filtered = useMemo(() => recipes.filter((recipe) => {
    const matchesCategory = category === "All" || recipe.category === category;
    const matchesCuisine = cuisine === "All" || recipe.cuisine === cuisine;
    const matchesSearch = `${recipe.name} ${recipe.cuisine} ${recipe.ingredients.join(" ")}`.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesCuisine && matchesSearch;
  }), [category, cuisine, search]);

  return (
    <Screen contentStyle={{ paddingTop: 8 }}>
      <Drawer visible={drawer} onClose={() => setDrawer(false)} />
      <TopBar onMenu={() => setDrawer(true)} subtitle="Your everyday food companion" />
      <View style={{ marginTop: 18, backgroundColor: colors.dark, borderRadius: 28, padding: 22, overflow: "hidden" }}>
        <View style={{ position: "absolute", right: -35, top: -20, width: 170, height: 170, borderRadius: 85, backgroundColor: "#41443B" }} />
        <Text style={{ color: colors.accentLight, fontSize: 10, fontWeight: "800", letterSpacing: 2 }}>GOOD FOOD STARTS HERE</Text>
        <Text style={{ color: "#FFF9EF", fontSize: 27, lineHeight: 33, fontWeight: "800", marginTop: 12, maxWidth: 240 }}>What are we cooking today?</Text>
        <Text style={{ color: "#D0CEC4", fontSize: 13, lineHeight: 20, marginTop: 9, maxWidth: 245 }}>Find meals, plan your week and make the most of what is in your kitchen.</Text>
        <View style={{ marginTop: 20, backgroundColor: "#F9F4EA", borderRadius: 15, flexDirection: "row", alignItems: "center", paddingHorizontal: 13, height: 49 }}>
          <Ionicons name="search" size={18} color={colors.muted} />
          <TextInput value={search} onChangeText={setSearch} placeholder="Search meals or ingredients" placeholderTextColor="#99988F" style={{ flex: 1, marginLeft: 9, color: colors.ink, fontSize: 13 }} />
        </View>
      </View>

      <View style={{ marginTop: 27 }}>
        <SectionTitle title={userName ? `Hi ${userName}, what sounds good?` : "Explore meals"} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((item) => (
            <Pressable key={item} onPress={() => { setCategory(item); setCuisine("All"); }} style={{ paddingHorizontal: 17, paddingVertical: 10, marginRight: 8, borderRadius: 30, backgroundColor: category === item ? colors.dark : colors.surface, borderWidth: 1, borderColor: category === item ? colors.dark : colors.line }}>
              <Text style={{ color: category === item ? colors.white : colors.inkSoft, fontWeight: "700", fontSize: 12 }}>{item}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {category !== "All" ? (
        <View style={{ marginTop: 16 }}>
          <SectionTitle title="Explore by culture" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {cuisines.map((item) => (
              <Pressable key={item} onPress={() => setCuisine(item)} style={{ paddingHorizontal: 15, paddingVertical: 9, marginRight: 8, borderRadius: 12, backgroundColor: cuisine === item ? colors.accentLight : colors.surfaceMuted }}>
                <Text style={{ color: colors.ink, fontWeight: "700", fontSize: 12 }}>{item}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      ) : null}

      <View style={{ marginTop: 28 }}>
        <SectionTitle title="Made for your table" action={`${filtered.length} recipes`} />
        {filtered.length ? filtered.map((recipe) => <View key={recipe.id} style={{ marginBottom: 15 }}><RecipeCard recipe={recipe} /></View>) : (
          <View style={{ padding: 24, backgroundColor: colors.surface, borderRadius: 18 }}>
            <Text style={{ color: colors.ink, fontWeight: "700" }}>No meals found</Text>
            <Text style={{ color: colors.muted, marginTop: 5, fontSize: 12 }}>Try another search or filter.</Text>
          </View>
        )}
      </View>
      <View style={{ marginTop: 12, backgroundColor: colors.surfaceMuted, padding: 18, borderRadius: 20 }}>
        <Text style={{ color: colors.ink, fontWeight: "800", fontSize: 16 }}>A little less waste. A lot more flavour.</Text>
        <Text style={{ color: colors.inkSoft, fontSize: 12, lineHeight: 18, marginTop: 6 }}>Check your pantry before shopping and turn ingredients you already have into something delicious.</Text>
      </View>
    </Screen>
  );
}
