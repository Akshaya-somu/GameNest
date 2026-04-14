import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  interpolate,
  interpolateColor,
  runOnJS,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import Svg, { Circle } from "react-native-svg";
import { COLORS } from "../theme/colors";

type Props = {
  finalScore: number;
  start: boolean;
  onFinish?: () => void;
};

const RING_SIZE = 220;
const RING_RADIUS = 97;
const CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const TARGET_PROGRESS = 0.75;

export default function ScoreCounter({ finalScore, start, onFinish }: Props) {
  const progress = useSharedValue(0);
  const emphasis = useSharedValue(0);
  const breathe = useSharedValue(0);
  const [score, setScore] = useState(0);
  const [ringOffset, setRingOffset] = useState(CIRCUMFERENCE);

  useAnimatedReaction(
    () => Math.floor(progress.value * finalScore),
    (value, prev) => {
      if (value !== prev) {
        runOnJS(setScore)(value);
      }
    },
    [finalScore],
  );

  useAnimatedReaction(
    () => CIRCUMFERENCE * (1 - progress.value * TARGET_PROGRESS),
    (value) => {
      runOnJS(setRingOffset)(value);
    },
    [],
  );

  useEffect(() => {
    if (!start) return;

    progress.value = withTiming(
      1,
      {
        duration: 700,
        easing: Easing.out(Easing.cubic),
      },
      () => {
        emphasis.value = withSequence(
          withSpring(1, { damping: 9, stiffness: 260 }),
          withSpring(0, { damping: 12, stiffness: 220 }),
        );
        breathe.value = withRepeat(
          withSequence(
            withTiming(1, {
              duration: 1600,
              easing: Easing.inOut(Easing.ease),
            }),
            withTiming(0, {
              duration: 1600,
              easing: Easing.inOut(Easing.ease),
            }),
          ),
          -1,
          true,
        );
        if (onFinish) runOnJS(onFinish)();
      },
    );
  }, [start]);

  const style = useAnimatedStyle(() => ({
    transform: [
      {
        scale:
          interpolate(progress.value, [0, 1], [0.86, 1.08]) +
          emphasis.value * 0.08 +
          breathe.value * 0.03,
      },
    ],
    color: interpolateColor(progress.value, [0, 1], ["#4f5a57", COLORS.neon]),
    textShadowColor: `rgba(163, 255, 18, ${0.12 + progress.value * 0.44 + breathe.value * 0.12})`,
    textShadowRadius: 5 + progress.value * 14 + breathe.value * 6,
    opacity: 0.45 + progress.value * 0.55,
  }));

  const haloStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale:
          0.8 +
          progress.value * 0.24 +
          emphasis.value * 0.08 +
          breathe.value * 0.06,
      },
    ],
    opacity: 0.07 + progress.value * 0.14 + breathe.value * 0.06,
  }));

  const scoreWrapStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + breathe.value * 0.02 }],
  }));

  return (
    <View style={styles.wrap}>
      <Animated.View style={[styles.halo, haloStyle]} />
      <Animated.View style={scoreWrapStyle}>
        <Svg width={RING_SIZE} height={RING_SIZE} style={styles.ring}>
          <Circle
            cx={RING_SIZE / 2}
            cy={RING_SIZE / 2}
            r={RING_RADIUS}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth={9}
            fill="none"
          />
          <Circle
            cx={RING_SIZE / 2}
            cy={RING_SIZE / 2}
            r={RING_RADIUS}
            stroke={COLORS.neon}
            strokeWidth={9}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={ringOffset}
            transform={`rotate(-90 ${RING_SIZE / 2} ${RING_SIZE / 2})`}
          />
        </Svg>
        <View style={styles.scoreCenter}>
          <Animated.Text style={[styles.score, style]}>{score}</Animated.Text>
          <Text style={styles.sub}>almost top rank</Text>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    justifyContent: "center",
  },
  halo: {
    position: "absolute",
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: "rgba(56,255,147,0.16)",
  },
  ring: {
    opacity: 0.95,
  },
  scoreCenter: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  score: {
    fontSize: 66,
    fontWeight: "bold",
    marginBottom: 2,
    letterSpacing: 0.8,
  },
  sub: {
    marginTop: 4,
    fontSize: 14,
    color: "rgba(230,255,240,0.72)",
    letterSpacing: 0.4,
    textTransform: "lowercase",
  },
});
