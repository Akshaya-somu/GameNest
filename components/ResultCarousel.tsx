import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect } from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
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

const { width } = Dimensions.get("window");
const CONTENT_WIDTH = width - 40;
const CARD_WIDTH = Math.min(230, CONTENT_WIDTH * 0.74);
const CARD_GAP = 12;

const CARDS = [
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

type Props = {
  visible?: boolean;
};

function ResultCard({
  item,
  index,
  scrollX,
}: {
  item: (typeof CARDS)[number];
  index: number;
  scrollX: SharedValue<number>;
}) {
  const cardStyle = useAnimatedStyle(() => {
    const center = index * (CARD_WIDTH + CARD_GAP);
    const distance = Math.abs(scrollX.value - center);
    const normalized = Math.min(distance / (CARD_WIDTH + CARD_GAP), 1);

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
    <Animated.View style={[styles.cardWrap, cardStyle]}>
      <LinearGradient
        colors={item.colors as [string, string]}
        style={styles.card}
      >
        <Text style={styles.icon}>{item.icon}</Text>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>{item.subtitle}</Text>
        <Text style={styles.footer}>{item.footer}</Text>
      </LinearGradient>
    </Animated.View>
  );
}

export default function ResultCarousel({ visible = true }: Props) {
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
    <Animated.View style={[styles.container, revealStyle]}>
      <Animated.FlatList
        data={CARDS}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH + CARD_GAP}
        snapToAlignment="center"
        decelerationRate="fast"
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={{ width: CARD_GAP }} />}
        onScroll={onScroll}
        scrollEventThrottle={16}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <ResultCard item={item} index={index} scrollX={scrollX} />
        )}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    width: "100%",
  },
  listContent: {
    paddingHorizontal: 6,
    paddingRight: 20,
  },
  cardWrap: {
    width: CARD_WIDTH,
  },
  card: {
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
  icon: {
    fontSize: 26,
    marginBottom: 4,
    textAlign: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 0.2,
    textAlign: "center",
  },
  subtitle: {
    color: "rgba(244,248,250,0.92)",
    marginTop: 4,
    fontSize: 15,
    textAlign: "center",
  },
  footer: {
    marginTop: 6,
    color: "rgba(230,238,241,0.84)",
    fontSize: 13,
    textAlign: "center",
  },
});
