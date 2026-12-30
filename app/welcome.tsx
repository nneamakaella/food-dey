import React, { useState } from "react";
import { Image, KeyboardAvoidingView, Platform, Pressable, Text, TextInput, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../theme/colors";


export default function WelcomeScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  async function getStarted() {
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("Please enter your name to get started.");
      return;
    }
    await AsyncStorage.setItem("fooddey_user_name", trimmedName);
    if (email.trim()) await AsyncStorage.setItem("fooddey_user_email", email.trim());
    router.replace("/(tabs)");
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <View style={{ flex: 1, paddingHorizontal: 24, justifyContent: "center" }}>
          <View style={{ alignItems: "center", marginBottom: 28 }}>
            <Image source={require("../assets/fooddey-artisan-logo.png")} style={{ width: 164, height: 196, borderRadius: 28 }} resizeMode="contain" />
            <Text style={{ color: colors.ink, fontSize: 29, fontWeight: "900", marginTop: 10 }}>Welcome to Food Dey</Text>
            <Text style={{ color: colors.inkSoft, fontSize: 14, lineHeight: 21, textAlign: "center", marginTop: 9 }}>Good food, easier days. Let's make your kitchen feel a little more inspiring.</Text>
          </View>
          <View style={{ backgroundColor: colors.surface, borderRadius: 22, padding: 20, borderWidth: 1, borderColor: colors.line }}>
            <Text style={{ color: colors.ink, fontSize: 16, fontWeight: "800", marginBottom: 16 }}>Let's get to know you</Text>
            <Text style={{ color: colors.inkSoft, fontSize: 12, fontWeight: "700", marginBottom: 7 }}>YOUR NAME</Text>
            <TextInput value={name} onChangeText={(value) => { setName(value); setError(""); }} placeholder="Enter your name" placeholderTextColor={colors.muted} style={{ backgroundColor: colors.background, borderRadius: 13, paddingHorizontal: 14, height: 49, color: colors.ink, borderWidth: 1, borderColor: colors.line }} autoCapitalize="words" returnKeyType="next" />
            <Text style={{ color: colors.inkSoft, fontSize: 12, fontWeight: "700", marginBottom: 7, marginTop: 15 }}>EMAIL (OPTIONAL)</Text>
            <TextInput value={email} onChangeText={setEmail} placeholder="you@example.com" placeholderTextColor={colors.muted} keyboardType="email-address" autoCapitalize="none" style={{ backgroundColor: colors.background, borderRadius: 13, paddingHorizontal: 14, height: 49, color: colors.ink, borderWidth: 1, borderColor: colors.line }} returnKeyType="done" />
            {error ? <Text style={{ color: colors.danger, fontSize: 12, marginTop: 10 }}>{error}</Text> : null}
            <Pressable onPress={getStarted} style={{ backgroundColor: colors.dark, borderRadius: 14, height: 52, alignItems: "center", justifyContent: "center", marginTop: 18 }}>
              <Text style={{ color: colors.white, fontSize: 14, fontWeight: "800" }}>Get started</Text>
            </Pressable>
          </View>
          <Text style={{ color: colors.muted, fontSize: 11, textAlign: "center", marginTop: 18 }}>Your details stay on this device for now.</Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
