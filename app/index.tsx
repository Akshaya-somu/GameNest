import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { COLORS } from "../theme/colors";

type GameRouteId = "sudoku" | "tango" | "queens" | "pinpoint" | "crossclimb";

const GAMES: Array<{
  id: GameRouteId;
  name: string;
  subtitle: string;
  colors: [string, string];
}> = [
  {
    id: "sudoku",
    name: "Mini Sudoku",
    subtitle: "4x4 speed puzzle",
    colors: ["#0e6e42", "#37cf89"],
  },
  {
    id: "tango",
    name: "Tango",
    subtitle: "Pattern matching",
    colors: ["#213b57", "#6ca2d5"],
  },
  {
    id: "queens",
    name: "Queens",
    subtitle: "No-conflict queen placement",
    colors: ["#3f2655", "#b88cff"],
  },
  {
    id: "pinpoint",
    name: "Pinpoint",
    subtitle: "Reaction and accuracy",
    colors: ["#7d4f0f", "#ffd166"],
  },
  {
    id: "crossclimb",
    name: "Crossclimb",
    subtitle: "Climb the logic ladder",
    colors: ["#1b3c57", "#7dd8ff"],
  },
];

export default function Home() {
  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.hero}>
        <View style={styles.brandBadge}>
          <Text style={styles.brandBadgeText}>Puzzle Arcade</Text>
        </View>
        <Text style={styles.kicker}>GameNest</Text>
        <Text style={styles.title}>Pick a game and start your run</Text>
        <Text style={styles.subtitle}>
          Mobile-first puzzles with fast rounds and score challenges.
        </Text>
      </View>

      <View style={styles.grid}>
        {GAMES.map((game) => (
          <Pressable
            key={game.id}
            onPress={() => router.push(`/games/${game.id}` as never)}
            style={styles.cardWrap}
          >
            <LinearGradient colors={game.colors} style={styles.card}>
              <Text style={styles.cardTitle}>{game.name}</Text>
              <Text style={styles.cardSub}>{game.subtitle}</Text>
              <Text style={styles.cardCta}>Play now</Text>
            </LinearGradient>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 64,
    paddingBottom: 44,
  },
  hero: {
    marginBottom: 24,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.1)",
  },
  brandBadge: {
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 5,
    backgroundColor: "rgba(138,255,187,0.16)",
    borderWidth: 1,
    borderColor: "rgba(138,255,187,0.35)",
    marginBottom: 10,
  },
  brandBadgeText: {
    color: "#d7ffea",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.7,
    textTransform: "uppercase",
  },
  kicker: {
    color: "#dcffee",
    fontSize: 42,
    fontWeight: "900",
    letterSpacing: 0.5,
    lineHeight: 46,
    textShadowColor: "rgba(88,255,169,0.28)",
    textShadowRadius: 16,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "900",
    marginTop: 10,
    lineHeight: 35,
  },
  subtitle: {
    color: "rgba(236,243,241,0.85)",
    marginTop: 10,
    fontSize: 14,
    lineHeight: 20,
  },
  grid: {
    gap: 12,
  },
  cardWrap: {
    borderRadius: 24,
    overflow: "hidden",
  },
  card: {
    minHeight: 118,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: 16,
    paddingVertical: 14,
    justifyContent: "space-between",
  },
  cardTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "900",
  },
  cardSub: {
    color: "rgba(244,248,250,0.95)",
    fontSize: 13,
    marginTop: 2,
  },
  cardCta: {
    marginTop: 8,
    color: "#101b16",
    backgroundColor: "rgba(255,255,255,0.86)",
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontWeight: "800",
    fontSize: 12,
  },
});
