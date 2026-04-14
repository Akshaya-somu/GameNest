import React, { useEffect, useMemo } from "react";
import { StyleSheet, Text } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

type Props = {
  remainingSeconds: number;
  running: boolean;
};

function format(seconds: number) {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function Timer({ remainingSeconds, running }: Props) {
  const pulse = useSharedValue(0);

  const lowTime = useMemo(() => remainingSeconds <= 10, [remainingSeconds]);

  useEffect(() => {
    if (!running || !lowTime) {
      pulse.value = withTiming(0, {
        duration: 180,
        easing: Easing.out(Easing.quad),
      });
      return;
    }

    pulse.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 420, easing: Easing.inOut(Easing.quad) }),
        withTiming(0, { duration: 420, easing: Easing.inOut(Easing.quad) }),
      ),
      -1,
      false,
    );
  }, [running, lowTime]);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + pulse.value * 0.08 }],
    shadowOpacity: 0.22 + pulse.value * 0.35,
  }));

  return (
    <Animated.View style={[styles.wrap, style, lowTime && styles.lowWrap]}>
      <Text style={[styles.text, lowTime && styles.lowText]}>
        {format(remainingSeconds)}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "rgba(24,31,29,0.95)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    shadowColor: "#000",
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  lowWrap: {
    borderColor: "rgba(255,99,99,0.55)",
    backgroundColor: "rgba(62,15,15,0.92)",
  },
  text: {
    color: "#dff3ea",
    fontWeight: "800",
    fontSize: 14,
    letterSpacing: 0.4,
  },
  lowText: {
    color: "#ffd3d3",
  },
});
