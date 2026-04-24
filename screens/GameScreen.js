import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, View } from 'react-native';
import Board from '../components/Board';
import { checkWin, createBoard, revealCell } from '../utils/boardUtils';

export default function GameScreen() {
  const [board, setBoard] = useState(createBoard(8, 8, 10));
  const [gameOver, setGameOver] = useState(false);
  const [win, setWin] = useState(false);

  const handleCellPress = (row, col) => {
    if (gameOver || win) return;

    const result = revealCell(board, row, col);
    setBoard([...result.board]);

    if (result.gameOver) {
      setGameOver(true);
      Alert.alert('💣 Fim de jogo!', 'Você clicou em uma mina!');
    } else if (checkWin(result.board)) {
      setWin(true);
      Alert.alert('🏆 Parabéns!', 'Você venceu o jogo!');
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
      <View style={styles.btn}>
        <Button title="Reiniciar" onPress={handleRestart} color="#1e90ff" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  btn: {
    marginTop: 20,
  },
});
