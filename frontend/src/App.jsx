import React, { useState, useEffect } from 'react';
import { generateFullGrid, getClueCountByDifficulty, removeCells } from './sudokuGenerator';

const App = () => {
  const [board, setBoard] = useState(Array(9).fill().map(() => Array(9).fill(null)));
  const [selectedCell, setSelectedCell] = useState([-1, -1]);
  const [seconds, setSeconds] = useState(0);
  const [solution, setSolution] = useState([]);
  const [puzzle, setPuzzle] = useState([]);
  const [difficulty, setDifficulty] = useState("easy");
  const [incorrectCells, setIncorrectCells] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    if (!gameStarted) return;

    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [gameStarted]);

  const formatTime = (secs) => {
    const minutes = Math.floor(secs / 60);
    const remainingSeconds = secs % 60;
    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
  };

  const startNewGame = () => {
    const fullGrid = generateFullGrid();
    const clues = getClueCountByDifficulty(difficulty);
    const puzzleGrid = removeCells(fullGrid, 81 - clues);
    setBoard(puzzleGrid);
    setPuzzle(puzzleGrid);
    setSolution(fullGrid);
    setSeconds(0);
    setSubmitted(false);
    setGameStarted(true);
    setShowPopup(false);
  };

  const handleCellClick = (row, col) => {
    setSelectedCell([row, col]);
  };

  const handleNumberInput = (num) => {
    if (selectedCell[0] === -1) return;
    const [row, col] = selectedCell;
    if (puzzle[row][col] !== null && puzzle[row][col] !== 0) return;

    const newBoard = [...board];
    newBoard[row] = [...newBoard[row]];
    newBoard[row][col] = num;
    setBoard(newBoard);
  };

  const showSolution = () => {
    setBoard(solution);
    setSubmitted(false);
    setShowPopup(false);
  };

  const submitSolution = () => {
    const wrongCells = [];

    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        const isClue = puzzle[row][col] !== 0;
        const userInput = board[row][col];
        const correctAnswer = solution[row][col];

        if (!isClue && userInput !== correctAnswer) {
          wrongCells.push([row, col]);
        }
      }
    }

    setIncorrectCells(wrongCells);
    setSubmitted(true);

    if (wrongCells.length === 0) {
      setShowPopup(true);
    }
  };

  const getColorClass = () => {
    switch (difficulty) {
      case "easy": return "text-green-600 border-green-400 ring-green-300";
      case "medium": return "text-yellow-600 border-yellow-400 ring-yellow-400";
      case "hard": return "text-red-600 border-red-600 ring-red-600";
      default: return "";
    }
  };

  return (
    <div className="flex justify-center items-start space-x-15 pt-5 p-10">
      <div className="flex flex-col items-center space-y-4">
        <div className='flex flex-row items-center space-x-4'>
          <p className="font-santino text-2xl">Sudoku Game</p>
        </div>

        <div className='pt-2'>
          <div className='flex items-center space-x-40 mb-4'>
            <div className='flex items-center space-x-2'>
              <div className="bg-green-600 rounded-md hover:bg-green-400 shadow-lg shadow-green-300">
                <button type='button' className="text-white font-serif px-2 py-2" onClick={startNewGame}>New Game</button>
              </div>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className={`px-2 py-2 rounded-md border shadow-sm focus:outline-none focus:ring-2 font-serif ${getColorClass()}`}
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            <div className="text-white font-mono bg-gray-700 px-3 py-2 rounded-md shadow">
              {formatTime(seconds)}
            </div>
          </div>

          {/* Sudoku Grid */}
          <div className="grid grid-cols-9 gap-0 border-2 border-gray-800">
            {board.map((row, rowIndex) =>
              row.map((cell, colIndex) => {
                const isSelected = selectedCell[0] === rowIndex && selectedCell[1] === colIndex;
                const isThickRight = colIndex % 3 === 2 && colIndex !== 8;
                const isThickBottom = rowIndex % 3 === 2 && rowIndex !== 8;
                const isClue = puzzle[rowIndex]?.[colIndex] !== null && puzzle[rowIndex]?.[colIndex] !== 0;

                let colorClass = '';
                if (!isClue && submitted && cell !== null) {
                  if (cell === solution[rowIndex][colIndex]) {
                    colorClass = 'text-green-600 font-semibold';
                  } else {
                    colorClass = 'text-red-600 font-semibold';
                  }
                } else if (isClue) {
                  colorClass = 'text-black font-bold';
                }

                return (
                  <div
                    key={`${rowIndex}-${colIndex}`}
                    className={`
                      w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center
                      border border-gray-400
                      ${isThickRight ? 'border-r-2 border-r-gray-800' : ''}
                      ${isThickBottom ? 'border-b-2 border-b-gray-800' : ''}
                      ${isSelected ? 'bg-blue-100' : 'bg-white'}
                      ${colorClass}
                      cursor-pointer text-xl hover:bg-gray-100
                    `}
                    onClick={() => handleCellClick(rowIndex, colIndex)}
                  >
                    {cell === 0 || cell === null ? '' : cell}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Side Panel Buttons */}
      <div className="flex flex-col items-center space-y-4 pl-10 pt-28">
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              className="w-12 h-12 bg-blue-500 text-white text-xl font-bold rounded-lg hover:bg-blue-600 active:bg-blue-700"
              onClick={() => handleNumberInput(num)}
            >
              {num}
            </button>
          ))}
        </div>
        <button
          className="w-36 py-2 bg-red-500 hover:bg-red-600 text-white font-bold rounded-lg"
          onClick={() => handleNumberInput(null)}
        >
          Clear
        </button>
        <button
          className="w-36 py-2 bg-green-600 hover:bg-green-600  text-white font-bold rounded-lg"
          onClick={showSolution}
        >
          Solution
        </button>
        <button
          className="w-36 py-2 bg-green-600 hover:bg-green-600  text-white font-bold rounded-lg"
          onClick={submitSolution}
        >
          Submit
        </button>
      </div>

      {/* Popup Modal */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center space-y-4">
            <h2 className="text-2xl font-bold text-green-700">🎉 Congratulations!</h2>
            <p className="text-lg">You solved the puzzle correctly!</p>
            <button
              onClick={() => setShowPopup(false)}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
