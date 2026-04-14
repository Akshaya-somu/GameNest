import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  title: string;
  onBack: () => void;
  timer: React.ReactNode;
};

export default function GameHeader({ title, onBack, timer }: Props) {
  return (
    <View style={styles.wrap}>
      <Pressable onPress={onBack} style={styles.backButton}>
        <Text style={styles.backText}>Back</Text>
      </Pressable>

      <LinearGradient colors={["#1f2f2b", "#111a18"]} style={styles.titlePill}>
        <Text style={styles.title}>{title}</Text>
      </LinearGradient>

      <View style={styles.timerWrap}>{timer}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  backButton: {
    minWidth: 64,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(163,255,18,0.35)",
    backgroundColor: "rgba(20,28,25,0.9)",
  },
  backText: {
    color: "#d8ffe6",
    fontWeight: "700",
    fontSize: 13,
    textAlign: "center",
  },
  titlePill: {
    flex: 1,
    marginHorizontal: 12,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "rgba(163,255,18,0.24)",
  },
  title: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: 0.3,
  },
  timerWrap: {
    minWidth: 88,
    alignItems: "flex-end",
  },
});
