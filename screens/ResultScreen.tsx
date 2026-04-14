import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Dimensions,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  Easing,
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { COLORS } from "../theme/colors";

import ComboBadge from "../components/ComboBadge";
import MicroConfetti from "../components/MicroConfetti";
import RankReveal from "../components/RankReveal";
import ScoreCounter from "../components/ScoreCounter";
import ShareButton from "../components/ShareButton";

const { width } = Dimensions.get("window");
const CONTENT_WIDTH = width - 40;
const CARD_GAP = 12;
const CARD_WIDTH = (CONTENT_WIDTH - CARD_GAP) / 2;
const RESULT_CARD_WIDTH = Math.min(230, CONTENT_WIDTH * 0.74);
const RESULT_CARD_GAP = 12;

type GameRouteId = "sudoku" | "tango" | "queens" | "pinpoint" | "crossclimb";

type RecentResult = {
  game: string;
  score: number;
  summary: string;
};

const RESULT_CARDS = [
  {
    id: "1",
    icon: "⏱",
    title: "0:44",
    subtitle: "Fast solve!",
    footer: "Today avg: 1:10",
    colors: ["#ff8a3d", "#f25f4c"],
  },
  {
    id: "2",
    icon: "🔥",
    title: "On Fire",
    subtitle: "7-day streak",
    footer: "Keep it going!",
    colors: ["#2e3636", "#111d1a"],
  },
  {
    id: "3",
    icon: "🏆",
    title: "Rank #3",
    subtitle: "Among 1,200 players",
    footer: "Strong momentum",
    colors: ["#1d2430", "#10171f"],
  },
];

const GAMES = [
  {
    id: "sudoku",
    name: "Mini Sudoku",
    puzzleId: "#245",
    accent: "#35ff9f",
    colors: ["#0ca65a", "#b9f6de"],
    preview: "grid",
  },
  {
    id: "tango",
    name: "Tango",
    puzzleId: "#553",
    accent: "#8fb7e8",
    colors: ["#34495e", "#8fa5bb"],
    preview: "puzzle",
  },
  {
    id: "queens",
    name: "Queens",
    puzzleId: "#713",
    accent: "#e7c6ff",
    colors: ["#4b1d61", "#d8b4fe"],
    preview: "queens",
  },
  {
    id: "pinpoint",
    name: "Pinpoint",
    puzzleId: "#713",
    accent: "#ffd166",
    colors: ["#12395a", "#8ad7ff"],
    preview: "pinpoint",
  },
  {
    id: "crossclimb",
    name: "Crossclimb",
    puzzleId: "#713",
    accent: "#9ad3ff",
    colors: ["#15364d", "#5f9bc2"],
    preview: "crossclimb",
  },
];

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

function QueensPreview() {
  return (
    <View style={styles.previewPanel}>
      {Array.from({ length: 16 }).map((_, index) => (
        <View
          key={`q-${index}`}
          style={[
            styles.boardCell,
            {
              backgroundColor:
                index % 2 === 0
                  ? "rgba(255,255,255,0.9)"
                  : "rgba(79,52,103,0.92)",
            },
          ]}
        />
      ))}
      <View style={styles.queenDot} />
      <View style={[styles.queenDot, { top: 50, left: 38 }]} />
    </View>
  );
}

function PinpointPreview() {
  return (
    <View style={styles.previewPanel}>
      <View style={styles.pinLineH} />
      <View style={styles.pinLineV} />
      <View style={styles.pinNode} />
      <View style={[styles.pinNode, { top: 10, right: 12, left: undefined }]} />
      <View
        style={[styles.pinNode, { bottom: 12, left: 12, top: undefined }]}
      />
      <View
        style={[
          styles.pinNode,
          { bottom: 12, right: 12, left: undefined, top: undefined },
        ]}
      />
    </View>
  );
}

function CrossclimbPreview() {
  return (
    <View style={styles.previewPanel}>
      {["C", "R", "O", "S", "S", "C", "L", "I", "M"].map((char, index) => (
        <View key={`c-${index}`} style={styles.crossCell}>
          <Text style={styles.crossCellText}>{char}</Text>
        </View>
      ))}
    </View>
  );
}

function ResultInsightCard({
  item,
  index,
  scrollX,
}: {
  item: (typeof RESULT_CARDS)[number];
  index: number;
  scrollX: SharedValue<number>;
}) {
  const cardStyle = useAnimatedStyle(() => {
    const center = index * (RESULT_CARD_WIDTH + RESULT_CARD_GAP);
    const distance = Math.abs(scrollX.value - center);
    const normalized = Math.min(
      distance / (RESULT_CARD_WIDTH + RESULT_CARD_GAP),
      1,
    );

    return {
      transform: [
        {
          scale: interpolate(normalized, [0, 1], [1, 0.9], Extrapolation.CLAMP),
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
      opacity: interpolate(normalized, [0, 1], [1, 0.78], Extrapolation.CLAMP),
    };
  });

  return (
    <Animated.View style={[styles.resultCardWrap, cardStyle]}>
      <LinearGradient
        colors={item.colors as [string, string]}
        style={styles.resultCard}
      >
        <Text style={styles.resultIcon}>{item.icon}</Text>
        <Text style={styles.resultTitle}>{item.title}</Text>
        <Text style={styles.resultSubtitle}>{item.subtitle}</Text>
        <Text style={styles.resultFooter}>{item.footer}</Text>
      </LinearGradient>
    </Animated.View>
  );
}

function ResultInsightsCarousel({ visible = true }: { visible?: boolean }) {
  const reveal = useSharedValue(0);
  const scrollX = useSharedValue(0);

  useEffect(() => {
    reveal.value = withTiming(visible ? 1 : 0, {
      duration: 320,
      easing: Easing.out(Easing.cubic),
    });
  }, [visible]);

  const revealStyle = useAnimatedStyle(() => ({
    opacity: reveal.value,
    transform: [{ translateY: interpolate(reveal.value, [0, 1], [16, 0]) }],
  }));

  const onScroll = useAnimatedScrollHandler((event) => {
    scrollX.value = event.contentOffset.x;
  });

  return (
    <Animated.View style={[styles.resultContainer, revealStyle]}>
      <Animated.FlatList
        data={RESULT_CARDS}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={RESULT_CARD_WIDTH + RESULT_CARD_GAP}
        snapToAlignment="center"
        decelerationRate="fast"
        contentContainerStyle={styles.resultListContent}
        ItemSeparatorComponent={() => (
          <View style={{ width: RESULT_CARD_GAP }} />
        )}
        onScroll={onScroll}
        scrollEventThrottle={16}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <ResultInsightCard item={item} index={index} scrollX={scrollX} />
        )}
      />
    </Animated.View>
  );
}

function GameCard({
  item,
  index,
  scrollX,
  onPressGame,
}: {
  item: (typeof GAMES)[number];
  index: number;
  scrollX: SharedValue<number>;
  onPressGame: (id: GameRouteId) => void;
}) {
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
      <Pressable onPress={() => onPressGame(item.id as GameRouteId)}>
        <LinearGradient
          colors={item.colors as [string, string]}
          style={styles.card}
        >
          <View style={styles.previewWrap}>
            {item.preview === "grid" ? (
              <PreviewGrid />
            ) : item.preview === "puzzle" ? (
              <PuzzlePreview />
            ) : item.preview === "queens" ? (
              <QueensPreview />
            ) : item.preview === "pinpoint" ? (
              <PinpointPreview />
            ) : (
              <CrossclimbPreview />
            )}
          </View>
          <View style={styles.nameRow}>
            <View style={[styles.dot, { backgroundColor: item.accent }]} />
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.subName}>{item.puzzleId}</Text>
            </View>
          </View>
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
}

function GameCarousel({
  onPressGame,
}: {
  onPressGame: (id: GameRouteId) => void;
}) {
  const scrollX = useSharedValue(0);

  useEffect(() => {
    scrollX.value = withTiming(0, { duration: 1 });
  }, []);

  const onScroll = useAnimatedScrollHandler((event) => {
    scrollX.value = event.contentOffset.x;
  });

  return (
    <View style={styles.gameContainer}>
      <Text style={styles.gameTitle}>Play another game</Text>
      <Animated.FlatList
        data={GAMES}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH + CARD_GAP}
        snapToAlignment="center"
        decelerationRate="fast"
        contentContainerStyle={styles.gameListContent}
        ItemSeparatorComponent={() => <View style={{ width: CARD_GAP }} />}
        onScroll={onScroll}
        scrollEventThrottle={16}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <GameCard
            item={item}
            index={index}
            scrollX={scrollX}
            onPressGame={onPressGame}
          />
        )}
      />
    </View>
  );
}

export default function ResultScreen({
  recentResult,
}: {
  recentResult?: RecentResult;
}) {
  const router = useRouter();
  const finalScore = recentResult?.score ?? 2840;

  const [scoreStart, setScoreStart] = useState(false);
  const [comboVisible, setComboVisible] = useState(false);
  const [rankVisible, setRankVisible] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(false);
  const [shareReady, setShareReady] = useState(false);
  const [confettiBurst, setConfettiBurst] = useState(0);

  useEffect(() => {
    setScoreStart(false);
    setComboVisible(false);
    setRankVisible(false);
    setCardsVisible(false);
    setShareReady(false);

    const steps = [
      setTimeout(() => setScoreStart(true), 300),
      setTimeout(() => setComboVisible(true), 1000),
      setTimeout(() => setRankVisible(true), 1200),
      setTimeout(() => setCardsVisible(true), 1500),
      setTimeout(() => setShareReady(true), 2000),
    ];

    return () => {
      steps.forEach((timer) => clearTimeout(timer));
    };
  }, [recentResult?.game, recentResult?.score]);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: COLORS.bg }}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      bounces={true}
    >
      <View style={styles.container}>
        <View style={styles.statusBar}>
          <Text style={styles.statusText}>2:20</Text>
          <Text style={styles.statusText}>LTE 🔋 80%</Text>
        </View>

        {recentResult ? (
          <LinearGradient
            colors={["#12372d", "#0f211d"]}
            style={styles.recentResultCard}
          >
            <Text style={styles.recentResultLabel}>Latest game completed</Text>
            <Text style={styles.recentResultTitle}>
              {recentResult.game} · {recentResult.score}
            </Text>
            <Text style={styles.recentResultSummary}>
              {recentResult.summary}
            </Text>
          </LinearGradient>
        ) : null}

        <View pointerEvents="none" style={[styles.radial, styles.greenGlow]} />

        {/* SCORE */}
        <View style={styles.scoreSection}>
          <ScoreCounter
            finalScore={finalScore}
            start={scoreStart}
            onFinish={() => setConfettiBurst((prev) => prev + 1)}
          />
        </View>
        <MicroConfetti burstKey={confettiBurst} />

        {/* COMBO + RANK */}
        <View style={styles.comboSection}>
          <ComboBadge visible={comboVisible} />
        </View>
        <View style={styles.rankSection}>
          <RankReveal visible={rankVisible} />
        </View>

        {/* RESULT CARDS */}
        <View style={styles.cardsSection}>
          <ResultInsightsCarousel visible={cardsVisible} />
        </View>

        {/* SHARE */}
        <View style={styles.shareSection}>
          <ShareButton
            ready={shareReady}
            shareMessage={`I scored ${recentResult?.score ?? finalScore} in ${recentResult?.game ?? "today's run"}. Can you beat this?`}
          />
        </View>

        {/* GAMES */}
        <GameCarousel
          onPressGame={(id) => router.push(`/games/${id}` as never)}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 86,
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 10,
    alignItems: "center",
    minHeight: "100%",
  },
  statusBar: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
    paddingHorizontal: 4,
  },
  statusText: {
    color: "rgba(244,248,246,0.94)",
    fontSize: 22,
    fontWeight: "700",
  },
  recentResultCard: {
    width: "100%",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(120,255,184,0.45)",
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginBottom: 12,
  },
  recentResultLabel: {
    color: "rgba(215,255,231,0.86)",
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  recentResultTitle: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "900",
    marginTop: 4,
  },
  recentResultSummary: {
    color: "rgba(230,238,241,0.9)",
    fontSize: 13,
    marginTop: 4,
  },
  radial: {
    position: "absolute",
    borderRadius: 999,
    opacity: 0.08,
  },
  greenGlow: {
    width: 290,
    height: 290,
    top: 45,
    backgroundColor: "#2dffa0",
  },
  scoreSection: {
    marginTop: 2,
    marginBottom: 14,
  },
  comboSection: {
    marginTop: 2,
  },
  rankSection: {
    marginTop: 10,
  },
  cardsSection: {
    width: "100%",
    marginTop: 14,
  },
  resultContainer: {
    marginTop: 10,
    width: "100%",
  },
  resultListContent: {
    paddingHorizontal: 6,
    paddingRight: 20,
  },
  resultCardWrap: {
    width: RESULT_CARD_WIDTH,
  },
  resultCard: {
    minHeight: 150,
    borderRadius: 24,
    paddingVertical: 16,
    paddingHorizontal: 14,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    shadowColor: "#000",
    shadowOpacity: 0.34,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 9 },
    elevation: 9,
  },
  resultIcon: {
    fontSize: 26,
    marginBottom: 4,
    textAlign: "center",
  },
  resultTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 0.2,
    textAlign: "center",
  },
  resultSubtitle: {
    color: "rgba(244,248,250,0.92)",
    marginTop: 4,
    fontSize: 15,
    textAlign: "center",
  },
  resultFooter: {
    marginTop: 6,
    color: "rgba(230,238,241,0.84)",
    fontSize: 13,
    textAlign: "center",
  },
  shareSection: {
    marginTop: 18,
    marginBottom: 10,
  },
  gameContainer: {
    marginTop: 24,
    width: "100%",
  },
  gameTitle: {
    color: "#fff",
    marginBottom: 12,
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  gameListContent: {
    paddingRight: 10,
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
    alignItems: "center",
    justifyContent: "center",
  },
  previewPanel: {
    width: 76,
    height: 76,
    borderRadius: 16,
    backgroundColor: "rgba(9,16,28,0.42)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.26)",
    flexDirection: "row",
    flexWrap: "wrap",
    overflow: "hidden",
    position: "relative",
  },
  boardCell: {
    width: "25%",
    height: "25%",
    borderWidth: 0.4,
    borderColor: "rgba(255,255,255,0.25)",
  },
  queenDot: {
    position: "absolute",
    width: 9,
    height: 9,
    borderRadius: 999,
    top: 18,
    left: 20,
    backgroundColor: "#ffd6ff",
    borderWidth: 1,
    borderColor: "rgba(60,29,88,0.75)",
  },
  pinLineH: {
    position: "absolute",
    top: 38,
    left: 12,
    right: 12,
    height: 1,
    backgroundColor: "rgba(130,205,255,0.8)",
  },
  pinLineV: {
    position: "absolute",
    left: 38,
    top: 12,
    bottom: 12,
    width: 1,
    backgroundColor: "rgba(130,205,255,0.8)",
  },
  pinNode: {
    position: "absolute",
    width: 7,
    height: 7,
    borderRadius: 999,
    backgroundColor: "#9be8ff",
    top: 10,
    left: 12,
  },
  crossCell: {
    width: "33.33%",
    height: "33.33%",
    borderWidth: 0.5,
    borderColor: "rgba(255,255,255,0.24)",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  crossCellText: {
    color: "rgba(230,245,255,0.95)",
    fontSize: 11,
    fontWeight: "700",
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
  subName: {
    fontSize: 12,
    fontWeight: "700",
    color: "rgba(222,238,242,0.78)",
    marginTop: 1,
  },
});
