import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect } from "react";
import { Pressable, Share, StyleSheet, Text } from "react-native";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";

type Props = {
  ready?: boolean;
  shareMessage?: string;
};

export default function ShareButton({
  ready = false,
  shareMessage = "I just completed an amazing run!",
}: Props) {
  const scale = useSharedValue(1);
  const glow = useSharedValue(0);
  const ripple = useSharedValue(0);
  const shimmer = useSharedValue(-1);

  const AnimatedGradient = Animated.createAnimatedComponent(LinearGradient);

  const handleShare = async () => {
    try {
      await Share.share({ message: shareMessage });
    } catch {
      // Keep interaction smooth if native share sheet is unavailable.
    }
  };

  useEffect(() => {
    if (ready) {
      glow.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
          withTiming(0.3, {
            duration: 1200,
            easing: Easing.inOut(Easing.ease),
          }),
        ),
        -1,
        true,
      );
      shimmer.value = withRepeat(
        withTiming(1, { duration: 1800, easing: Easing.linear }),
        -1,
        false,
      );
    } else {
      glow.value = withTiming(0, { duration: 200 });
      shimmer.value = -1;
    }
  }, [ready]);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: ready ? 1 : 0.62,
    shadowColor: "#a3ff12",
    shadowOpacity: ready ? 0.25 + glow.value * 0.35 : 0,
    shadowRadius: ready ? 8 + glow.value * 12 : 0,
    elevation: ready ? 4 + glow.value * 3 : 0,
  }));

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: interpolate(shimmer.value, [-1, 1], [-170, 170]) },
      { skewX: "-20deg" },
    ],
    opacity: ready ? 0.4 : 0,
  }));

  const rippleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(ripple.value, [0, 1], [0.4, 1.5]) }],
    opacity: interpolate(ripple.value, [0, 1], [0.2, 0]),
  }));

  return (
    <Pressable
      disabled={!ready}
      onPress={handleShare}
      onPressIn={() => {
        scale.value = withTiming(0.95, { duration: 100 });
        ripple.value = 0;
        ripple.value = withTiming(1, {
          duration: 340,
          easing: Easing.out(Easing.quad),
        });
      }}
      onPressOut={() => {
        scale.value = withSequence(
          withSpring(1.05, { damping: 9, stiffness: 280 }),
          withSpring(1, { damping: 10, stiffness: 260 }),
        );
      }}
    >
      <Animated.View style={[styles.button, style]}>
        <Animated.View
          pointerEvents="none"
          style={[styles.ripple, rippleStyle]}
        />
        <AnimatedGradient
          pointerEvents="none"
          colors={[
            "rgba(255,255,255,0)",
            "rgba(255,255,255,0.42)",
            "rgba(255,255,255,0)",
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.shimmer, shimmerStyle]}
        />
        <Text style={styles.text}>Share Result</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    marginTop: 12,
    paddingVertical: 17,
    paddingHorizontal: 42,
    borderRadius: 34,
    backgroundColor: "#1ff28b",
    alignItems: "center",
    overflow: "hidden",
    minWidth: 248,
  },
  ripple: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "rgba(255,255,255,0.55)",
  },
  shimmer: {
    position: "absolute",
    width: 92,
    height: 130,
  },
  text: {
    fontWeight: "800",
    fontSize: 18,
    color: "#05331d",
  },
});
