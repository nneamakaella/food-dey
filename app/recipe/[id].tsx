import React, { useMemo, useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { recipes } from "../../data/recipes";
import { colors } from "../../theme/colors";

export default function RecipeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const recipe = useMemo(() => recipes.find((item) => item.id === id) || recipes[0], [id]);
  const [servings, setServings] = useState(recipe.servings);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 36 }}>
        <View style={{ height: 285, position: "relative" }}>
          <Image source={recipe.image} style={{ width: "100%", height: "100%" }} resizeMode="cover" />
          <Pressable onPress={() => router.back()} style={{ position: "absolute", top: 12, left: 18, width: 42, height: 42, borderRadius: 21, backgroundColor: "rgba(255,252,246,0.94)", alignItems: "center", justifyContent: "center" }}><Ionicons name="arrow-back" size={21} color={colors.ink} /></Pressable>
          <Pressable style={{ position: "absolute", top: 12, right: 18, width: 42, height: 42, borderRadius: 21, backgroundColor: "rgba(255,252,246,0.94)", alignItems: "center", justifyContent: "center" }}><Ionicons name="heart-outline" size={21} color={colors.ink} /></Pressable>
        </View>
        <View style={{ paddingHorizontal: 20, paddingTop: 22 }}>
          <Text style={{ color: colors.olive, fontSize: 11, fontWeight: "800", letterSpacing: 1.5 }}>{recipe.cuisine.toUpperCase()}  ·  {recipe.category.toUpperCase()}</Text>
          <Text style={{ color: colors.ink, fontSize: 28, fontWeight: "900", lineHeight: 34, marginTop: 8 }}>{recipe.name}</Text>
          <Text style={{ color: colors.inkSoft, fontSize: 13, lineHeight: 20, marginTop: 9 }}>{recipe.description}</Text>
          <View style={{ flexDirection: "row", marginTop: 18, paddingVertical: 14, borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.line }}>
            <View style={{ flex: 1 }}><Text style={{ color: colors.muted, fontSize: 10 }}>TIME</Text><Text style={{ color: colors.ink, fontWeight: "800", marginTop: 4 }}>{recipe.time}</Text></View>
            <View style={{ flex: 1 }}><Text style={{ color: colors.muted, fontSize: 10 }}>DIFFICULTY</Text><Text style={{ color: colors.ink, fontWeight: "800", marginTop: 4 }}>{recipe.level}</Text></View>
            <View style={{ flex: 1 }}><Text style={{ color: colors.muted, fontSize: 10 }}>SERVINGS</Text><View style={{ flexDirection: "row", alignItems: "center", marginTop: 2 }}><Pressable onPress={() => setServings(Math.max(1, servings - 1))}><Ionicons name="remove-circle-outline" size={20} color={colors.olive} /></Pressable><Text style={{ color: colors.ink, fontWeight: "800", marginHorizontal: 8 }}>{servings}</Text><Pressable onPress={() => setServings(servings + 1)}><Ionicons name="add-circle-outline" size={20} color={colors.olive} /></Pressable></View></View>
          </View>
          <View style={{ marginTop: 25 }}>
            <Text style={{ color: colors.ink, fontSize: 20, fontWeight: "900" }}>Ingredients</Text>
            <Text style={{ color: colors.muted, fontSize: 11, marginTop: 4 }}>Adjust servings above to suit your table.</Text>
            {recipe.ingredients.map((ingredient, index) => <View key={index} style={{ flexDirection: "row", alignItems: "flex-start", paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: colors.line }}><View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: colors.accent, marginTop: 6, marginRight: 11 }} /><Text style={{ color: colors.inkSoft, fontSize: 13, lineHeight: 19, flex: 1 }}>{ingredient}</Text></View>)}
          </View>
          <View style={{ marginTop: 26 }}>
            <Text style={{ color: colors.ink, fontSize: 20, fontWeight: "900" }}>Method</Text>
            {recipe.method.map((step, index) => <View key={index} style={{ flexDirection: "row", marginTop: 16 }}><View style={{ width: 29, height: 29, borderRadius: 10, backgroundColor: colors.dark, alignItems: "center", justifyContent: "center", marginRight: 12 }}><Text style={{ color: colors.white, fontSize: 12, fontWeight: "800" }}>{index + 1}</Text></View><Text style={{ color: colors.inkSoft, flex: 1, fontSize: 13, lineHeight: 21 }}>{step}</Text></View>)}
          </View>
          <View style={{ marginTop: 28 }}>
            <Text style={{ color: colors.ink, fontSize: 20, fontWeight: "900", marginBottom: 12 }}>Watch how it's made</Text>
            <View style={{ height: 205, borderRadius: 22, overflow: "hidden", backgroundColor: colors.dark, alignItems: "center", justifyContent: "center" }}>
              <View style={{ width: 58, height: 58, borderRadius: 29, backgroundColor: colors.accent, alignItems: "center", justifyContent: "center" }}><Ionicons name="play" size={25} color={colors.white} style={{ marginLeft: 3 }} /></View>
              <Text style={{ color: colors.white, fontSize: 14, fontWeight: "800", marginTop: 14 }}>Recipe video</Text>
              <Text style={{ color: "#D0CEC4", fontSize: 11, marginTop: 5 }}>Video player area — ready for YouTube integration</Text>
              <Text style={{ color: "#A9AA9F", fontSize: 10, marginTop: 3 }}>Add a video URL to this recipe when available</Text>
            </View>
          </View>
          <Pressable onPress={() => router.back()} style={{ marginTop: 24, backgroundColor: colors.dark, padding: 16, borderRadius: 16, alignItems: "center" }}><Text style={{ color: colors.white, fontWeight: "800" }}>Back to discovering meals</Text></Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
