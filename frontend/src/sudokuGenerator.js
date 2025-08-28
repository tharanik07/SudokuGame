// Generates a full valid board using backtracking
export const generateFullGrid = () => {
  const grid = Array.from({ length: 9 }, () => Array(9).fill(0));

  const isValid = (grid, row, col, num) => {
    for (let i = 0; i < 9; i++) {
      if (grid[row][i] === num || grid[i][col] === num) return false;
    }

    const startRow = row - (row % 3);
    const startCol = col - (col % 3);

    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (grid[startRow + i][startCol + j] === num) return false;
      }
    }

    return true;
  };

  const fillGrid = () => {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (grid[row][col] === 0) {
          const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5);

          for (let num of nums) {
            if (isValid(grid, row, col, num)) {
              grid[row][col] = num;
              if (fillGrid()) return true;
              grid[row][col] = 0;
            }
          }
          return false;
        }
      }
    }
    return true;
  };

  fillGrid();
  return grid;
};

// Get clue count based on difficulty
export const getClueCountByDifficulty = (difficulty) => {
  const rand = Math.floor;
  switch (difficulty) {
    case "easy":
      return rand(Math.random() * 7) + 29;
    case "medium":
      return rand(Math.random() * 4) + 25;
    case "hard":
      return rand(Math.random() * 6) + 15;
    default:
      return 35;
  }
};

// Randomly remove cells to create puzzle
export const removeCells = (grid, removeCount) => {
  const puzzle = grid.map(row => [...row]);
  let removed = 0;

  while (removed < removeCount) {
    const row = Math.floor(Math.random() * 9);
    const col = Math.floor(Math.random() * 9);
    if (puzzle[row][col] !== 0) {
      puzzle[row][col] = 0;
      removed++;
    }
  }

  return puzzle;
};
