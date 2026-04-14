import React, { useEffect } from "react";
import { StyleSheet, Text } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";

type Props = { visible: boolean };

export default function ComboBadge({ visible }: Props) {
  const scale = useSharedValue(0.8);
  const flame = useSharedValue(1);
  const opacity = useSharedValue(0);
  const y = useSharedValue(28);

  useEffect(() => {
    if (visible) {
      y.value = withSequence(
        withTiming(-6, { duration: 210, easing: Easing.out(Easing.cubic) }),
        withSpring(0, { damping: 11, stiffness: 220 }),
      );
      scale.value = withSequence(
        withTiming(1.1, { duration: 180, easing: Easing.out(Easing.cubic) }),
        withSpring(1, { damping: 10, stiffness: 250 }),
      );
      opacity.value = withTiming(1, { duration: 260 });

      flame.value = withRepeat(
        withSequence(
          withTiming(1.2, { duration: 480, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 480, easing: Easing.inOut(Easing.ease) }),
        ),
        -1,
        true,
      );
    }
  }, [visible]);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: y.value }, { scale: scale.value }],
    opacity: opacity.value,
  }));

  const flameStyle = useAnimatedStyle(() => ({
    transform: [{ scale: flame.value }],
  }));

  return (
    <Animated.View style={[styles.badge, style]}>
      <Animated.Text style={[styles.emoji, flameStyle]}>🔥</Animated.Text>
      <Text style={styles.text}>7 Combo Streak</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    backgroundColor: "rgba(11,28,20,0.86)",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 18,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "rgba(54,255,153,0.78)",
    shadowColor: "#2fff98",
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    elevation: 6,
  },
  emoji: { fontSize: 20, marginRight: 6 },
  text: { color: "#d0ffe6", fontWeight: "700", fontSize: 16 },
});
