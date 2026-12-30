import React from "react";
import { Image, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Recipe } from "../data/recipes";
import { colors } from "../theme/colors";

export default function RecipeCard({ recipe, horizontal = false }: { recipe: Recipe; horizontal?: boolean }) {
  return (
    <Pressable onPress={() => router.push(`/recipe/${recipe.id}`)} style={{ width: horizontal ? 245 : "100%", marginRight: horizontal ? 14 : 0, backgroundColor: colors.surface, borderRadius: 22, overflow: "hidden", borderWidth: 1, borderColor: colors.line }}>
      <View style={{ height: horizontal ? 150 : 180, position: "relative" }}>
        <Image source={recipe.image} style={{ width: "100%", height: "100%" }} resizeMode="cover" />
        <View style={{ position: "absolute", top: 12, left: 12, backgroundColor: "rgba(37,39,34,0.82)", paddingHorizontal: 11, paddingVertical: 6, borderRadius: 30 }}>
          <Text style={{ color: "#FFF9EF", fontSize: 10, fontWeight: "700" }}>{recipe.cuisine}</Text>
        </View>
        <Pressable onPress={() => {}} style={{ position: "absolute", top: 10, right: 10, backgroundColor: "rgba(255,252,246,0.92)", width: 34, height: 34, borderRadius: 17, alignItems: "center", justifyContent: "center" }}>
          <Ionicons name="heart-outline" size={18} color={colors.ink} />
        </Pressable>
      </View>
      <View style={{ padding: 14 }}>
        <Text style={{ color: colors.ink, fontSize: 16, fontWeight: "800" }} numberOfLines={1}>{recipe.name}</Text>
        <Text style={{ color: colors.muted, fontSize: 12, marginTop: 6 }}>{recipe.category}  ·  {recipe.time}  ·  {recipe.level}</Text>
      </View>
    </Pressable>
  );
}
