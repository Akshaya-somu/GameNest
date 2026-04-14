import React, { useEffect } from "react";
import { StyleSheet, Text } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from "react-native-reanimated";

type Props = { visible: boolean };

export default function RankReveal({ visible }: Props) {
  const y = useSharedValue(36);
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.9);

  useEffect(() => {
    if (visible) {
      y.value = withDelay(
        120,
        withTiming(0, { duration: 320, easing: Easing.out(Easing.cubic) }),
      );
      opacity.value = withDelay(120, withTiming(1, { duration: 260 }));
      scale.value = withDelay(
        120,
        withSpring(1, { damping: 11, stiffness: 230 }),
      );
    }
  }, [visible]);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: y.value }, { scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={style}>
      <Text style={styles.rank}>🏆 Rank #3 / 1,200</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  rank: {
    color: "rgba(238,245,244,0.82)",
    marginTop: 6,
    fontSize: 15,
    letterSpacing: 0.2,
  },
});
