import { useLocalSearchParams } from "expo-router";
import React from "react";
import ResultScreen from "../screens/ResultScreen";

export default function ResultsRoute() {
  const params = useLocalSearchParams<{
    game?: string;
    score?: string;
    summary?: string;
  }>();

  return (
    <ResultScreen
      recentResult={
        params.game && params.score
          ? {
              game: params.game,
              score: Number(params.score) || 0,
              summary: params.summary ?? "Round completed",
            }
          : undefined
      }
    />
  );
}
