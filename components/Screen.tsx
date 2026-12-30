import React from "react";
import { ScrollView, StyleProp, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../theme/colors";

type Props = {
  children: React.ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
};

export default function Screen({ children, contentStyle }: Props) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[{ paddingHorizontal: 20, paddingBottom: 34 }, contentStyle]}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}
