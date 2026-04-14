import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect } from "react";
import { Dimensions, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");
const CONTENT_WIDTH = width - 40;
const CARD_GAP = 12;
const CARD_WIDTH = (CONTENT_WIDTH - CARD_GAP) / 2;

const GAMES = [
  {
    id: "1",
    name: "Mini Sudoku",
    accent: "#00ff87",
    colors: ["#00c853", "#b2ff59"],
    preview: "grid",
  },
  {
    id: "2",
    name: "Tango",
    accent: "#ff6a00",
    colors: ["#ff512f", "#f09819"],
    preview: "puzzle",
  },
  {
    id: "3",
    name: "Queens",
    accent: "#8e44ad",
    colors: ["#8e2de2", "#4a00e0"],
    preview: "grid",
  },
  {
    id: "4",
    name: "Pinpoint",
    accent: "#00c6ff",
    colors: ["#2193b0", "#6dd5ed"], // blue 💙
    preview: "puzzle",
  },
  {
    id: "5",
    name: "Crossclimb",
    accent: "#ff9a9e",
    colors: ["#ff758c", "#ff7eb3"], // pink 💗
    preview: "grid",
  },
];

type CardProps = {
  item: (typeof GAMES)[number];
  index: number;
  scrollX: SharedValue<number>;
};

function PreviewGrid() {
  return (
    <View style={styles.previewGrid}>
      {[
        "1",
        "2",
        "3",
        "4",
        "",
        "1",
        "",
        "2",
        "3",
        "",
        "4",
        "",
        "2",
        "3",
        "1",
        "4",
      ].map((value, index) => (
        <View key={`${value}-${index}`} style={styles.gridCell}>
          <Text style={styles.gridCellText}>{value}</Text>
        </View>
      ))}
    </View>
  );
}

function PuzzlePreview() {
  return (
    <View style={styles.puzzlePreview}>
      <View style={[styles.piece, styles.piece1]} />
      <View style={[styles.piece, styles.piece2]} />
      <View style={[styles.piece, styles.piece3]} />
      <View style={[styles.piece, styles.piece4]} />
    </View>
  );
}

function GameCard({ item, index, scrollX }: CardProps) {
  const style = useAnimatedStyle(() => {
    const center = index * (CARD_WIDTH + CARD_GAP);
    const distance = Math.abs(scrollX.value - center);
    const normalized = Math.min(distance / (CARD_WIDTH + CARD_GAP), 1);

    return {
      transform: [
        { perspective: 1000 },
        {
          rotateY: `${interpolate(normalized, [0, 1], [0, 7], Extrapolation.CLAMP)}deg`,
        },
        {
          scale: interpolate(
            normalized,
            [0, 1],
            [1, 0.95],
            Extrapolation.CLAMP,
          ),
        },
        {
          translateY: interpolate(
            normalized,
            [0, 1],
            [0, 8],
            Extrapolation.CLAMP,
          ),
        },
      ],
      opacity: interpolate(normalized, [0, 1], [1, 0.88], Extrapolation.CLAMP),
    };
  });

  return (
    <Animated.View style={[styles.cardWrap, style]}>
      <Pressable>
        <LinearGradient
          colors={item.colors as [string, string]}
          style={styles.card}
        >
          <View style={styles.previewWrap}>
            {item.preview === "grid" ? <PreviewGrid /> : <PuzzlePreview />}
          </View>
          <View style={styles.nameRow}>
            <View style={[styles.dot, { backgroundColor: item.accent }]} />
            <Text style={styles.name}>{item.name}</Text>
          </View>
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
}

export default function GameCarousel() {
  const scrollX = useSharedValue(0);

  useEffect(() => {
    scrollX.value = withTiming(0, { duration: 1 });
  }, []);

  const onScroll = useAnimatedScrollHandler((event) => {
    scrollX.value = event.contentOffset.x;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Play another game</Text>
      <Animated.FlatList
        data={GAMES}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH + CARD_GAP}
        decelerationRate="fast"
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={{ width: CARD_GAP }} />}
        onScroll={onScroll}
        scrollEventThrottle={16}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <GameCard item={item} index={index} scrollX={scrollX} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    width: "100%",
  },
  title: {
    color: "#fff",
    marginBottom: 12,
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  listContent: {
    paddingRight: 2,
  },
  cardWrap: {
    width: CARD_WIDTH,
  },
  card: {
    height: 156,
    borderRadius: 26,
    padding: 14,
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOpacity: 0.32,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    overflow: "hidden",
  },
  previewWrap: {
    marginTop: 2,
    alignSelf: "flex-start",
  },
  previewGrid: {
    width: 76,
    height: 76,
    flexDirection: "row",
    flexWrap: "wrap",
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "rgba(255,255,255,0.14)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
  },
  gridCell: {
    width: "25%",
    height: "25%",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 0.5,
    borderColor: "rgba(255,255,255,0.24)",
  },
  gridCellText: {
    color: "rgba(255,255,255,0.95)",
    fontSize: 12,
    fontWeight: "700",
  },
  puzzlePreview: {
    width: 76,
    height: 76,
    borderRadius: 16,
    position: "relative",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    overflow: "hidden",
  },
  piece: {
    position: "absolute",
    borderRadius: 10,
    backgroundColor: "rgba(163,255,18,0.9)",
  },
  piece1: {
    width: 30,
    height: 18,
    top: 10,
    left: 8,
    backgroundColor: "rgba(137,206,244,0.95)",
  },
  piece2: {
    width: 18,
    height: 34,
    top: 8,
    right: 10,
    backgroundColor: "rgba(173,190,255,0.9)",
  },
  piece3: {
    width: 28,
    height: 20,
    bottom: 10,
    left: 18,
    backgroundColor: "rgba(255,255,255,0.92)",
  },
  piece4: {
    width: 20,
    height: 20,
    bottom: 9,
    right: 11,
    backgroundColor: "rgba(89,239,151,0.95)",
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 999,
  },
  name: {
    fontSize: 16,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 0.2,
  },
});
