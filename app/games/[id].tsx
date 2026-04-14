import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Dimensions, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import GameHeader from "../../components/game/GameHeader";
import GridCell from "../../components/game/GridCell";
import ScoreDisplay from "../../components/game/ScoreDisplay";
import Timer from "../../components/game/Timer";
import { COLORS } from "../../theme/colors";

type GameId = "sudoku" | "tango" | "queens" | "pinpoint" | "crossclimb";
type Phase = "start" | "playing" | "finished";

const GAME_META: Record<
  GameId,
  { title: string; duration: number; accent: string }
> = {
  sudoku: { title: "Mini Sudoku", duration: 120, accent: "#6bff8d" },
  tango: { title: "Tango", duration: 90, accent: "#8fb7e8" },
  queens: { title: "Queens", duration: 110, accent: "#d7a9ff" },
  pinpoint: { title: "Pinpoint", duration: 35, accent: "#ffd166" },
  crossclimb: { title: "Crossclimb", duration: 100, accent: "#8de2ff" },
};

const SUDOKU_LOCKED = [
  "1",
  "",
  "",
  "4",
  "",
  "4",
  "",
  "",
  "2",
  "",
  "4",
  "",
  "",
  "1",
  "",
  "2",
];
const SUDOKU_SOLUTION = [
  "1",
  "2",
  "3",
  "4",
  "3",
  "4",
  "2",
  "1",
  "2",
  "3",
  "4",
  "1",
  "4",
  "1",
  "3",
  "2",
];

const TANGO_TARGET = [
  [0, 1, 0],
  [1, 1, 0],
  [0, 0, 1],
];

const CROSS_STEPS = [2, 4, 8, 16, 32];

function titleFromId(id: GameId) {
  return GAME_META[id]?.title ?? "Game";
}

function toGameId(input: string | string[] | undefined): GameId {
  const raw = Array.isArray(input) ? input[0] : input;
  if (
    raw === "sudoku" ||
    raw === "tango" ||
    raw === "queens" ||
    raw === "pinpoint" ||
    raw === "crossclimb"
  ) {
    return raw;
  }
  return "sudoku";
}

function randomTarget(maxX: number, maxY: number) {
  return {
    x: Math.max(6, Math.floor(Math.random() * maxX)),
    y: Math.max(6, Math.floor(Math.random() * maxY)),
  };
}

export default function GameScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const gameId = toGameId(params.id);

  const meta = GAME_META[gameId];
  const [phase, setPhase] = useState<Phase>("start");
  const [remainingTime, setRemainingTime] = useState(meta.duration);

  const [score, setScore] = useState(0);
  const [progress, setProgress] = useState(0);
  const [summary, setSummary] = useState("Finish the game to see your summary");

  const [sudokuCells, setSudokuCells] = useState<string[]>([...SUDOKU_LOCKED]);
  const [tangoCells, setTangoCells] = useState<number[][]>([
    [1, 0, 1],
    [0, 1, 1],
    [1, 0, 0],
  ]);
  const [queenCells, setQueenCells] = useState<boolean[][]>(
    Array.from({ length: 4 }).map(() =>
      Array.from({ length: 4 }).map(() => false),
    ),
  );
  const [crossStep, setCrossStep] = useState(0);
  const [target, setTarget] = useState(randomTarget(220, 220));
  const [hits, setHits] = useState(0);
  const redirectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const success = useSharedValue(0);
  const contentEntry = useSharedValue(0);

  const boardWidth = useMemo(
    () => Math.min(320, Dimensions.get("window").width - 44),
    [],
  );

  useEffect(() => {
    contentEntry.value = withTiming(1, {
      duration: 420,
      easing: Easing.out(Easing.cubic),
    });
  }, []);

  const contentStyle = useAnimatedStyle(() => ({
    opacity: contentEntry.value,
    transform: [{ translateY: (1 - contentEntry.value) * 18 }],
  }));

  const successStyle = useAnimatedStyle(() => ({
    opacity: success.value,
    transform: [{ scale: 0.92 + success.value * 0.1 }],
  }));

  const finishGame = (reason: string) => {
    if (phase !== "playing") return;

    setPhase("finished");
    const efficiency = Math.max(
      0,
      Math.round((remainingTime / meta.duration) * 100),
    );
    const finalScore = Math.max(0, score + efficiency * 8);
    const finalSummary = `${reason} · ${efficiency}% time efficiency`;

    setScore(finalScore);
    setSummary(finalSummary);

    success.value = withSequence(
      withTiming(1, { duration: 260, easing: Easing.out(Easing.quad) }),
      withDelay(130, withTiming(1, { duration: 1 })),
    );

    if (redirectTimeoutRef.current) {
      clearTimeout(redirectTimeoutRef.current);
    }

    redirectTimeoutRef.current = setTimeout(() => {
      goResult(finalScore, finalSummary);
    }, 650);
  };

  const resetGame = () => {
    if (redirectTimeoutRef.current) {
      clearTimeout(redirectTimeoutRef.current);
      redirectTimeoutRef.current = null;
    }

    setPhase("start");
    setRemainingTime(meta.duration);
    setScore(0);
    setProgress(0);
    setSummary("Finish the game to see your summary");

    setSudokuCells([...SUDOKU_LOCKED]);
    setTangoCells([
      [1, 0, 1],
      [0, 1, 1],
      [1, 0, 0],
    ]);
    setQueenCells(
      Array.from({ length: 4 }).map(() =>
        Array.from({ length: 4 }).map(() => false),
      ),
    );
    setCrossStep(0);
    setHits(0);
    setTarget(randomTarget(220, 220));
    success.value = withTiming(0, { duration: 120 });
  };

  const startGame = () => {
    setRemainingTime(meta.duration);
    setPhase("playing");
    success.value = withTiming(0, { duration: 120 });
  };

  const goResult = (finalScore = score, finalSummary = summary) => {
    router.replace({
      pathname: "/results",
      params: {
        game: titleFromId(gameId),
        score: String(finalScore),
        summary: finalSummary,
      },
    });
  };

  useEffect(() => {
    return () => {
      if (redirectTimeoutRef.current) {
        clearTimeout(redirectTimeoutRef.current);
      }
    };
  }, []);

  const onSudokuPress = (index: number) => {
    if (phase !== "playing") return;
    if (SUDOKU_LOCKED[index]) return;

    setSudokuCells((prev) => {
      const current = prev[index] ? Number(prev[index]) : 0;
      const nextValue = current >= 4 ? "1" : String(current + 1);
      const updated = [...prev];
      updated[index] = nextValue;

      let correctCount = 0;
      for (let i = 0; i < updated.length; i += 1) {
        if (updated[i] === SUDOKU_SOLUTION[i]) correctCount += 1;
      }

      const p = correctCount / 16;
      setProgress(p);
      setScore(Math.round(p * 900));

      if (updated.every((cell, i) => cell === SUDOKU_SOLUTION[i])) {
        finishGame("Sudoku solved");
      }

      return updated;
    });
  };

  const onTangoPress = (r: number, c: number) => {
    if (phase !== "playing") return;

    setTangoCells((prev) => {
      const updated = prev.map((row) => [...row]);
      updated[r][c] = updated[r][c] === 1 ? 0 : 1;

      let matches = 0;
      for (let i = 0; i < 3; i += 1) {
        for (let j = 0; j < 3; j += 1) {
          if (updated[i][j] === TANGO_TARGET[i][j]) matches += 1;
        }
      }

      const p = matches / 9;
      setProgress(p);
      setScore(Math.round(p * 820));

      if (matches === 9) {
        finishGame("Pattern matched");
      }

      return updated;
    });
  };

  const onQueenPress = (r: number, c: number) => {
    if (phase !== "playing") return;

    setQueenCells((prev) => {
      const updated = prev.map((row) => [...row]);
      updated[r][c] = !updated[r][c];

      const queens: Array<{ r: number; c: number }> = [];
      for (let i = 0; i < 4; i += 1) {
        for (let j = 0; j < 4; j += 1) {
          if (updated[i][j]) queens.push({ r: i, c: j });
        }
      }

      let conflicts = 0;
      for (let i = 0; i < queens.length; i += 1) {
        for (let j = i + 1; j < queens.length; j += 1) {
          const a = queens[i];
          const b = queens[j];
          const sameRow = a.r === b.r;
          const sameCol = a.c === b.c;
          const sameDiag = Math.abs(a.r - b.r) === Math.abs(a.c - b.c);
          if (sameRow || sameCol || sameDiag) conflicts += 1;
        }
      }

      const p = Math.max(0, Math.min(1, queens.length / 4 - conflicts * 0.2));
      setProgress(p);
      setScore(Math.round(Math.max(0, queens.length * 220 - conflicts * 110)));

      if (queens.length === 4 && conflicts === 0) {
        finishGame("Queens placed perfectly");
      }

      return updated;
    });
  };

  const onPinpointHit = () => {
    if (phase !== "playing") return;

    const nextHits = hits + 1;
    setHits(nextHits);
    const p = nextHits / 8;
    setProgress(Math.min(1, p));
    setScore(nextHits * 140);
    setTarget(randomTarget(220, 220));

    if (nextHits >= 8) {
      finishGame("Perfect reaction run");
    }
  };

  const onCrossSelect = (value: number) => {
    if (phase !== "playing") return;

    const expected = CROSS_STEPS[crossStep];
    const ok = value === expected;

    if (ok) {
      const nextStep = crossStep + 1;
      setCrossStep(nextStep);
      setProgress(nextStep / CROSS_STEPS.length);
      setScore((prev) => prev + 200);
      if (nextStep >= CROSS_STEPS.length) {
        finishGame("Ladder completed");
      }
      return;
    }

    setScore((prev) => Math.max(0, prev - 70));
  };

  useEffect(() => {
    if (phase !== "playing") return;

    const id = setInterval(() => {
      setRemainingTime((prev) => {
        if (prev <= 0) {
          clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase === "playing" && remainingTime <= 0) {
      finishGame("Time is up");
    }
  }, [phase, remainingTime]);

  const renderBoard = () => {
    if (gameId === "sudoku") {
      return (
        <View style={styles.grid4}>
          {sudokuCells.map((value, index) => (
            <GridCell
              key={`s-${index}`}
              value={value}
              locked={Boolean(SUDOKU_LOCKED[index])}
              onPress={() => onSudokuPress(index)}
            />
          ))}
        </View>
      );
    }

    if (gameId === "tango") {
      return (
        <View style={styles.stack}>
          <Text style={styles.helper}>Match the target pattern</Text>
          <View style={styles.tangoRow}>
            <View>
              <Text style={styles.subLabel}>Target</Text>
              <View style={styles.grid3}>
                {TANGO_TARGET.flat().map((value, i) => (
                  <View
                    key={`tt-${i}`}
                    style={[
                      styles.tangoCell,
                      value === 1 ? styles.tangoBlue : styles.tangoRed,
                      styles.tangoLocked,
                    ]}
                  />
                ))}
              </View>
            </View>
            <View>
              <Text style={styles.subLabel}>Your board</Text>
              <View style={styles.grid3}>
                {tangoCells.flatMap((row, r) =>
                  row.map((value, c) => (
                    <Pressable
                      key={`tb-${r}-${c}`}
                      onPress={() => onTangoPress(r, c)}
                    >
                      <View
                        style={[
                          styles.tangoCell,
                          value === 1 ? styles.tangoBlue : styles.tangoRed,
                        ]}
                      />
                    </Pressable>
                  )),
                )}
              </View>
            </View>
          </View>
        </View>
      );
    }

    if (gameId === "queens") {
      return (
        <View style={styles.stack}>
          <Text style={styles.helper}>
            Place 4 queens with no row, column, or diagonal conflicts
          </Text>
          <View style={styles.grid4}>
            {queenCells.flatMap((row, r) =>
              row.map((isQueen, c) => (
                <GridCell
                  key={`q-${r}-${c}`}
                  value={isQueen ? "Q" : ""}
                  highlighted={(r + c) % 2 === 0}
                  onPress={() => onQueenPress(r, c)}
                />
              )),
            )}
          </View>
        </View>
      );
    }

    if (gameId === "pinpoint") {
      return (
        <View style={styles.stack}>
          <Text style={styles.helper}>Hit 8 targets before time runs out</Text>
          <View
            style={[styles.pinBoard, { width: boardWidth, height: boardWidth }]}
          >
            <Pressable
              onPress={onPinpointHit}
              style={[
                styles.target,
                {
                  left: Math.min(target.x, boardWidth - 48),
                  top: Math.min(target.y, boardWidth - 48),
                },
              ]}
            >
              <View style={styles.targetCore} />
            </Pressable>
          </View>
        </View>
      );
    }

    return (
      <View style={styles.stack}>
        <Text style={styles.helper}>
          Fill the doubling ladder: 2 → 4 → 8 → 16 → 32
        </Text>
        <View style={styles.crossTrack}>
          {CROSS_STEPS.map((step, index) => (
            <View
              key={`step-${step}`}
              style={[
                styles.crossNode,
                index < crossStep && styles.crossNodeDone,
              ]}
            >
              <Text style={styles.crossNodeText}>
                {index < crossStep ? step : "?"}
              </Text>
            </View>
          ))}
        </View>
        <View style={styles.choiceRow}>
          {[2, 4, 6, 8, 12, 16, 24, 32].map((value) => (
            <Pressable
              key={`pick-${value}`}
              onPress={() => onCrossSelect(value)}
              style={styles.choiceBtn}
            >
              <Text style={styles.choiceText}>{value}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    );
  };

  return (
    <LinearGradient colors={["#0d1212", COLORS.bg]} style={styles.page}>
      <Animated.View style={[styles.content, contentStyle]}>
        <GameHeader
          title={meta.title}
          onBack={() => router.back()}
          timer={
            <Timer
              remainingSeconds={remainingTime}
              running={phase === "playing"}
            />
          }
        />

        <ScoreDisplay
          label="Progress Score"
          score={score}
          progress={progress}
        />

        {phase === "start" ? (
          <View style={styles.startCard}>
            <Text style={styles.startTitle}>Ready for {meta.title}?</Text>
            <Text style={styles.startSub}>
              Complete the puzzle quickly for bonus score.
            </Text>
            <Pressable
              onPress={startGame}
              style={[styles.actionBtn, { backgroundColor: meta.accent }]}
            >
              <Text style={styles.actionText}>Play</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.gameCard}>{renderBoard()}</View>
        )}

        {phase === "finished" && (
          <Animated.View style={[styles.finishCard, successStyle]}>
            <Text style={styles.finishTitle}>Round Complete</Text>
            <Text style={styles.finishScore}>{score}</Text>
            <Text style={styles.finishSummary}>{summary}</Text>
            <View style={styles.finishActions}>
              <Pressable onPress={resetGame} style={styles.secondaryBtn}>
                <Text style={styles.secondaryText}>Replay</Text>
              </Pressable>
              <Pressable onPress={() => goResult()} style={styles.primaryBtn}>
                <Text style={styles.primaryText}>Back to Results</Text>
              </Pressable>
            </View>
          </Animated.View>
        )}
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 20,
  },
  startCard: {
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    backgroundColor: "rgba(255,255,255,0.05)",
    padding: 18,
    alignItems: "center",
    marginTop: 4,
  },
  startTitle: {
    color: "#fff",
    fontSize: 23,
    fontWeight: "900",
    marginBottom: 8,
    textAlign: "center",
  },
  startSub: {
    color: "rgba(230,238,241,0.8)",
    fontSize: 14,
    marginBottom: 16,
    textAlign: "center",
  },
  actionBtn: {
    borderRadius: 14,
    paddingHorizontal: 26,
    paddingVertical: 11,
  },
  actionText: {
    color: "#06110d",
    fontWeight: "900",
    fontSize: 15,
  },
  gameCard: {
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    backgroundColor: "rgba(255,255,255,0.04)",
    padding: 14,
  },
  stack: {
    alignItems: "center",
  },
  helper: {
    color: "rgba(233,244,242,0.88)",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center",
  },
  subLabel: {
    color: "rgba(223,238,232,0.9)",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 6,
    textAlign: "center",
  },
  grid4: {
    width: 248,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "center",
  },
  grid3: {
    width: 168,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  tangoRow: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  tangoCell: {
    width: 48,
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  tangoBlue: {
    backgroundColor: "#4ec9ff",
  },
  tangoRed: {
    backgroundColor: "#ff6978",
  },
  tangoLocked: {
    opacity: 0.84,
  },
  pinBoard: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    backgroundColor: "rgba(13,22,22,0.95)",
  },
  target: {
    position: "absolute",
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,93,93,0.88)",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.55)",
    alignItems: "center",
    justifyContent: "center",
  },
  targetCore: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  crossTrack: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  crossNode: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.07)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
  },
  crossNodeDone: {
    backgroundColor: "rgba(95,255,148,0.2)",
    borderColor: "rgba(95,255,148,0.6)",
  },
  crossNodeText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
  },
  choiceRow: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    justifyContent: "center",
  },
  choiceBtn: {
    width: 64,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
  },
  choiceText: {
    color: "#f8fffb",
    fontWeight: "800",
    fontSize: 16,
  },
  finishCard: {
    marginTop: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(111,255,180,0.55)",
    padding: 14,
    backgroundColor: "rgba(16,33,27,0.94)",
    alignItems: "center",
  },
  finishTitle: {
    color: "#dbffea",
    fontSize: 16,
    fontWeight: "800",
  },
  finishScore: {
    color: "#a3ff12",
    fontSize: 36,
    fontWeight: "900",
    marginVertical: 2,
  },
  finishSummary: {
    color: "rgba(225,238,233,0.88)",
    fontSize: 13,
    textAlign: "center",
    marginBottom: 12,
  },
  finishActions: {
    width: "100%",
    flexDirection: "row",
    gap: 10,
  },
  secondaryBtn: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
    paddingVertical: 10,
    alignItems: "center",
  },
  secondaryText: {
    color: "#fff",
    fontWeight: "700",
  },
  primaryBtn: {
    flex: 1,
    borderRadius: 12,
    backgroundColor: "#8bff64",
    paddingVertical: 10,
    alignItems: "center",
  },
  primaryText: {
    color: "#10200f",
    fontWeight: "900",
  },
});
