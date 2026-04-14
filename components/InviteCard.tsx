import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function InviteCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Solve this week’s bonus puzzle!</Text>
      <Text style={styles.sub}>Invite 3 connections to unlock</Text>

      <View style={styles.button}>
        <Text style={{ color: "#fff" }}>Invite connections</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#2a2a2a",
    padding: 15,
    borderRadius: 15,
    marginTop: 20,
  },
  title: {
    color: "#fff",
    fontWeight: "bold",
  },
  sub: {
    color: "#aaa",
    marginVertical: 5,
  },
  button: {
    backgroundColor: "#444",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
});
