import React from "react";
import { Text, View } from "react-native";
import { colors } from "../theme/colors";

export default function SectionTitle({ title, action }: { title: string; action?: string }) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
      <Text style={{ color: colors.ink, fontSize: 19, fontWeight: "800", letterSpacing: -0.4 }}>{title}</Text>
      {action ? <Text style={{ color: colors.olive, fontSize: 12, fontWeight: "700" }}>{action}</Text> : null}
    </View>
  );
}
