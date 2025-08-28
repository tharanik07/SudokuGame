import React, { useState } from 'react';

const SudokuBoard = () => {
  const [board, setBoard] = useState(
    Array(9).fill().map(() => Array(9).fill(null))
  );
  const [selectedCell, setSelectedCell] = useState([-1, -1]);

  const handleCellClick = (row, col) => {
    setSelectedCell([row, col]);
  };

  const handleNumberInput = (num) => {
    if (selectedCell[0] === -1) return;
    
    const [row, col] = selectedCell;
    const newBoard = [...board];
    newBoard[row] = [...newBoard[row]];
    newBoard[row][col] = num;
    setBoard(newBoard);
  };


  return (
    <div className="flex flex-col items-center p-4">
        
      {/* Sudoku Board */}
      <div className="grid grid-cols-9 gap-0 border-2 border-gray-800">
        {board.map((row, rowIndex) => (
          row.map((cell, colIndex) => {
            const isSelected = selectedCell[0] === rowIndex && selectedCell[1] === colIndex;
            const isThickRight = colIndex % 3 === 2 && colIndex !== 8;
            const isThickBottom = rowIndex % 3 === 2 && rowIndex !== 8;
            
            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`
                  w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center
                  border border-gray-400
                  ${isThickRight ? 'border-r-2 border-r-gray-800' : ''}
                  ${isThickBottom ? 'border-b-2 border-b-gray-800' : ''}
                  ${isSelected ? 'bg-blue-100' : 'bg-white'}
                  cursor-pointer text-xl font-medium
                  hover:bg-gray-100
                `}
                onClick={() => handleCellClick(rowIndex, colIndex)}
              >
                {cell}
              </div>
            );
          })
        ))}
      </div>

      {/* Number Pad */}
      <div className="grid grid-cols-5 gap-2 mt-6">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 'Clear'].map((num) => (
          <button
            key={num}
            className={`
              w-12 h-12 flex items-center justify-center
              bg-blue-500 text-white font-bold rounded-lg
              hover:bg-blue-600 active:bg-blue-700
              text-xl
              ${num === 'Clear' ? 'col-span-5 w-full bg-red-500 hover:bg-red-600' : ''}
            `}
            onClick={() => num === 'Clear' ? handleNumberInput(null) : handleNumberInput(num)}
          >
            {num}
          </button>
        ))}
      </div>
      <div className="bg-green-600 rounded-md hover:bg-green-400 shadow-lg shadow-green-300">
            <button type='button' className="text-white font-serif px-2 py-2">Solution</button>
            </div>
    </div>
  );
};

export default SudokuBoard;