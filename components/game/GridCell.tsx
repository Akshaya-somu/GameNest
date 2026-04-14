import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

type Props = {
  value: string;
  onPress?: () => void;
  locked?: boolean;
  highlighted?: boolean;
  error?: boolean;
};

export default function GridCell({
  value,
  onPress,
  locked = false,
  highlighted = false,
  error = false,
}: Props) {
  return (
    <Pressable
      disabled={locked || !onPress}
      onPress={onPress}
      style={({ pressed }) => [
        styles.cell,
        locked && styles.locked,
        highlighted && styles.highlighted,
        error && styles.error,
        pressed && !locked && styles.pressed,
      ]}
    >
      <Text style={[styles.text, locked && styles.lockedText]}>{value}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cell: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
  },
  text: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "800",
  },
  locked: {
    backgroundColor: "rgba(163,255,18,0.14)",
    borderColor: "rgba(163,255,18,0.45)",
  },
  lockedText: {
    color: "#d6ff8a",
  },
  highlighted: {
    backgroundColor: "rgba(56,212,255,0.2)",
    borderColor: "rgba(56,212,255,0.6)",
  },
  error: {
    borderColor: "rgba(255,94,94,0.8)",
    backgroundColor: "rgba(74,15,15,0.88)",
  },
  pressed: {
    transform: [{ scale: 0.96 }],
  },
});
