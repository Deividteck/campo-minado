export const createBoard = (rows, cols, mines) => {
  const board = Array(rows)
    .fill()
    .map(() =>
      Array(cols).fill().map(() => ({
        revealed: false,
        mine: false,
        adjacentMines: 0,
      }))
    );

  // coloca minas aleatórias
  let placed = 0;
  while (placed < mines) {
    const r = Math.floor(Math.random() * rows);
    const c = Math.floor(Math.random() * cols);
    if (!board[r][c].mine) {
      board[r][c].mine = true;
      placed++;
    }
  }

  // conta minas ao redor
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (!board[r][c].mine) {
        board[r][c].adjacentMines = countAdjacent(board, r, c);
      }
    }
  }

  return board;
};

const countAdjacent = (board, row, col) => {
  let count = 0;
  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      const newRow = row + i;
      const newCol = col + j;
      if (
        newRow >= 0 &&
        newRow < board.length &&
        newCol >= 0 &&
        newCol < board[0].length &&
        board[newRow][newCol].mine
      ) {
        count++;
      }
    }
  }
  return count;
};

export const revealCell = (board, row, col) => {
  const newBoard = board.map(r => r.map(c => ({ ...c })));
  const cell = newBoard[row][col];
  if (cell.revealed) return { board: newBoard, gameOver: false };

  cell.revealed = true;
  if (cell.mine) {
    return { board: newBoard, gameOver: true };
  }

  if (cell.adjacentMines === 0) {
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j++) {
        const newRow = row + i;
        const newCol = col + j;
        if (
          newRow >= 0 &&
          newRow < newBoard.length &&
          newCol >= 0 &&
          newCol < newBoard[0].length
        ) {
          revealCell(newBoard, newRow, newCol);
        }
      }
    }
  }

  return { board: newBoard, gameOver: false };
};

export const checkWin = (board) => {
  for (let row of board) {
    for (let cell of row) {
      if (!cell.mine && !cell.revealed) return false;
    }
  }
  return true;
};
