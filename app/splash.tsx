import React, { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

export default function SplashScreen() {
  useEffect(() => {
    const timer = setTimeout(async function () {
      const name = await AsyncStorage.getItem("fooddey_user_name");

      if (name) {
        router.replace("/(tabs)");
      } else {
        router.replace("/welcome");
      }
    }, 2000);

    return function () {
      clearTimeout(timer);
    };
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.food}>Food</Text>
        <Text style={styles.dey}>Dey</Text>
      </View>

      <Text style={styles.tagline}>
        Good food. Better living.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#292C27",
    justifyContent: "center",
    alignItems: "center",
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  food: {
    fontSize: 42,
    fontWeight: "700",
    color: "#FFFCF6",
    letterSpacing: 1,
  },
  dey: {
    fontSize: 42,
    fontWeight: "700",
    color: "#B78B4B",
    marginLeft: 6,
  },
  tagline: {
    fontSize: 13,
    color: "#E8D6B5",
    marginTop: 12,
    letterSpacing: 2,
  },
});