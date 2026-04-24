import React from 'react';
import { View, StyleSheet } from 'react-native';
import Cell from './Cell';

export default function Board({ board, onCellPress }) {
  return (
    <View style={styles.board}>
      {board.map((row, rIndex) => (
        <View key={rIndex} style={styles.row}>
          {row.map((cell, cIndex) => (
            <Cell key={cIndex} cell={cell} onPress={() => onCellPress(rIndex, cIndex)} />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    backgroundColor: '#2c2c2c',
    padding: 5,
    borderRadius: 10,
  },
  row: {
    flexDirection: 'row',
  },
});
