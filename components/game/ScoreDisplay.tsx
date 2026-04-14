import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";

type Props = {
  label: string;
  score: number;
  progress: number;
};

export default function ScoreDisplay({ label, score, progress }: Props) {
  const safe = Math.max(0, Math.min(1, progress));

  const progressStyle = useAnimatedStyle(() => ({
    width: withTiming(`${safe * 100}%`, { duration: 280 }),
  }));

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.score}>{score}</Text>
      </View>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, progressStyle]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: "100%",
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    marginBottom: 14,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 9,
  },
  label: {
    color: "rgba(225,235,232,0.9)",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  score: {
    color: "#a3ff12",
    fontSize: 21,
    fontWeight: "900",
  },
  track: {
    height: 8,
    borderRadius: 99,
    backgroundColor: "rgba(255,255,255,0.12)",
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 99,
    backgroundColor: "#56f6a8",
  },
});
