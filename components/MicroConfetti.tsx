import React, { useEffect, useMemo } from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

const { width, height } = Dimensions.get("window");

const COLORS = ["#35ff9f", "#f3d777", "#ff6bff", "#7cf7ff", "#ffdd44"];

type Piece = {
  id: number;
  left: number;
  top: number;
  size: number;
  vx: number;
  vy: number;
  rotationSpeed: number;
  heightRatio: number;
  color: string;
};

type Props = {
  burstKey: number;
};

function ConfettiPiece({
  piece,
  burstKey,
}: {
  piece: Piece;
  burstKey: number;
}) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = 0;
    progress.value = withTiming(1, {
      duration: 1500,
      easing: Easing.out(Easing.cubic),
    });
  }, [burstKey]);

  const style = useAnimatedStyle(() => {
    const p = progress.value;
    const gravity = 220;

    return {
      transform: [
        { translateX: piece.vx * p * 1.8 },
        { translateY: piece.vy * p + gravity * p * p },
        { rotate: `${piece.rotationSpeed * p * 3}deg` },
        { scale: interpolate(p, [0, 0.3, 1], [0.6, 1.1, 0.4]) },
      ],
      opacity: interpolate(p, [0, 0.1, 0.85, 1], [0, 1, 1, 0]),
    };
  });

  return (
    <Animated.View
      style={[
        styles.piece,
        {
          left: piece.left,
          top: piece.top,
          width: piece.size,
          height: piece.size * piece.heightRatio,
          backgroundColor: piece.color,
        },
        style,
      ]}
    />
  );
}

export default function MicroConfetti({ burstKey }: Props) {
  const pieces = useMemo<Piece[]>(
    () =>
      Array.from({ length: 40 }).map((_, id) => ({
        id,
        left: width * 0.25 + Math.random() * (width * 0.5),
        top: Math.min(230, height * 0.26) + Math.random() * 28,
        size: 5 + Math.random() * 8,
        vx: (Math.random() - 0.5) * 180,
        vy: -(140 + Math.random() * 140),
        rotationSpeed: (Math.random() - 0.5) * 520,
        heightRatio: 0.6 + Math.random() * 0.8,
        color: COLORS[id % COLORS.length],
      })),
    [burstKey],
  );

  if (!burstKey) return null;

  return (
    <View pointerEvents="none" style={styles.layer}>
      {pieces.map((piece) => (
        <ConfettiPiece
          key={`${burstKey}-${piece.id}`}
          piece={piece}
          burstKey={burstKey}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  layer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 20,
    elevation: 20,
  },
  piece: {
    position: "absolute",
    borderRadius: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
  },
});
