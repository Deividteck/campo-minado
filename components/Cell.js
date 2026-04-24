import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function Cell({ cell, onPress }) {
  const getCellContent = () => {
    if (!cell.revealed) return '';
    if (cell.mine) return '💣';
    return cell.adjacentMines > 0 ? cell.adjacentMines : '';
  };

  return (
    <TouchableOpacity
      style={[styles.cell, cell.revealed ? styles.revealed : styles.hidden]}
      onPress={onPress}
    >
      <Text style={styles.text}>{getCellContent()}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cell: {
    width: 40,
    height: 40,
    margin: 2,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hidden: {
    backgroundColor: '#444',
  },
  revealed: {
    backgroundColor: '#ddd',
  },
  text: {
    fontWeight: 'bold',
    fontSize: 18,
  },
});
