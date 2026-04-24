import React, { useState } from "react";
import { View, Text, Button, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";
import Board from "../components/Board";
import { createBoard, revealCell, checkWin } from "../utils/boardUtils";

export default function GameScreen() {
  const router = useRouter();
  const [board, setBoard] = useState(createBoard(8, 8, 10));
  const [gameOver, setGameOver] = useState(false);
  const [win, setWin] = useState(false);

  const handleCellPress = (row, col) => {
    if (gameOver || win) return;

    const result = revealCell(board, row, col);
    setBoard([...result.board]);

    if (result.gameOver) {
      setGameOver(true);
      Alert.alert("💣 Fim de jogo!", "Você clicou em uma mina!");
    } else if (checkWin(result.board)) {
      setWin(true);
      Alert.alert("🏆 Parabéns!", "Você venceu!");
    }
  };

  const handleRestart = () => {
    setBoard(createBoard(8, 8, 10));
    setGameOver(false);
    setWin(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💣 Campo Minado</Text>
      <Board board={board} onCellPress={handleCellPress} />
      <View style={styles.btnContainer}>
        <Button title="🔁 Reiniciar" onPress={handleRestart} />
        <Button title="🏠 Voltar" onPress={() => router.push("/")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 40,
  },
  title: {
    fontSize: 26,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 20,
  },
  btnContainer: {
    marginTop: 20,
    flexDirection: "row",
    gap: 10,
  },
});
