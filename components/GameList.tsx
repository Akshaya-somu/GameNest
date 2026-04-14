import React from "react";
import { StyleSheet, Text, View } from "react-native";

const games = [
  "Mini Sudoku #245",
  "Tango #553",
  "Queens #713",
  "Pinpoint #713",
  "Crossclimb #713",
];

export default function GameList() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Play another game</Text>

      {games.map((g, i) => (
        <View key={i} style={styles.card}>
          <Text style={styles.text}>{g}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    width: "100%",
  },
  title: {
    color: "#fff",
    fontSize: 18,
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#1a1a1a",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  text: {
    color: "#fff",
  },
});
