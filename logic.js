'use strict';

globalThis.Lab10Logic = (() => {
  const fruits = ['apple', 'orange', 'pear', 'lemon'];

  function shuffled(items, rng = Math.random) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function generateBoard(rng = Math.random) {
    const jackpot = rng() < 0.05;
    const portraitRow = jackpot ? Math.floor(rng() * 3) : -1;
    const board = Array.from({ length: 3 }, () => Array(3));

    for (let column = 0; column < 3; column++) {
      const columnFruits = shuffled(fruits, rng);
      let fruitIndex = 0;
      for (let row = 0; row < 3; row++) {
        board[row][column] = row === portraitRow
          ? 'portrait'
          : columnFruits[fruitIndex++];
      }
    }
    return { board, jackpot };
  }

  function winningRows(board) {
    return board.reduce((rows, row, index) => {
      if (row.length === 3 && row.every(symbol => symbol === row[0])) {
        rows.push(index);
      }
      return rows;
    }, []);
  }

  return { shuffled, generateBoard, winningRows };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = globalThis.Lab10Logic;
}
