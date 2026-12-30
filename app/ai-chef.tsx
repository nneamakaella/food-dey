import React, { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../components/Screen";
import TopBar from "../components/TopBar";
import Drawer from "../components/Drawer";
import { colors } from "../theme/colors";

export default function AIChefScreen() {
  const [drawer, setDrawer] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("Tell me what you are cooking or which ingredients you have. I can help with substitutions, cooking steps and troubleshooting. This screen is a prototype until an AI service is connected.");
  function ask() {
    if (!question.trim()) return;
    setAnswer(`You asked: "${question.trim()}"\n\nYour cooking assistant will respond here once the AI service is connected. For now, try asking about ingredient substitutions or how to rescue a dish.`);
    setQuestion("");
  }
  return (
    <Screen contentStyle={{ paddingTop: 8 }}>
      <Drawer visible={drawer} onClose={() => setDrawer(false)} />
      <TopBar title="AI Chef" subtitle="A helping hand in your kitchen" onMenu={() => setDrawer(true)} />
      <View style={{ backgroundColor: colors.dark, borderRadius: 23, padding: 20, marginTop: 16 }}>
        <View style={{ width: 48, height: 48, borderRadius: 16, backgroundColor: "#45483F", alignItems: "center", justifyContent: "center" }}><Ionicons name="sparkles" size={24} color={colors.accentLight} /></View>
        <Text style={{ color: colors.white, fontSize: 23, fontWeight: "800", marginTop: 14 }}>Let's figure it out together.</Text>
        <Text style={{ color: "#D0CEC4", fontSize: 12, lineHeight: 19, marginTop: 7 }}>Ask about a recipe, a missing ingredient, cooking time or a dish that is not going to plan.</Text>
      </View>
      <View style={{ marginTop: 22, backgroundColor: colors.surface, borderRadius: 20, padding: 18, borderWidth: 1, borderColor: colors.line }}>
        <Text style={{ color: colors.olive, fontWeight: "800", fontSize: 10, letterSpacing: 1.5 }}>YOUR COOKING ASSISTANT</Text>
        <Text style={{ color: colors.inkSoft, fontSize: 13, lineHeight: 21, marginTop: 12 }}>{answer}</Text>
      </View>
      <View style={{ marginTop: 16, backgroundColor: colors.surface, borderRadius: 16, borderWidth: 1, borderColor: colors.line, padding: 6, flexDirection: "row", alignItems: "center" }}>
        <TextInput value={question} onChangeText={setQuestion} placeholder="Ask your cooking question..." placeholderTextColor={colors.muted} multiline style={{ flex: 1, minHeight: 45, maxHeight: 100, paddingHorizontal: 10, color: colors.ink }} />
        <Pressable onPress={ask} style={{ backgroundColor: colors.dark, width: 43, height: 43, borderRadius: 13, alignItems: "center", justifyContent: "center" }}><Ionicons name="arrow-up" size={20} color={colors.white} /></Pressable>
      </View>
      <Text style={{ color: colors.muted, fontSize: 11, marginTop: 10 }}>AI responses are simulated in this starter; no AI API is connected yet.</Text>
    </Screen>
  );
}
