import { useState, useCallback } from 'react';

const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
  [0, 4, 8], [2, 4, 6]             // Diagonals
];

export function useGameState() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xMoves, setXMoves] = useState([]);
  const [oMoves, setOMoves] = useState([]);
  const [turn, setTurn] = useState('X');
  const [winner, setWinner] = useState(null);

  const checkWinner = useCallback((currentBoard) => {
    for (const combo of WINNING_COMBINATIONS) {
      const [a, b, c] = combo;
      if (currentBoard[a] && currentBoard[a] === currentBoard[b] && currentBoard[a] === currentBoard[c]) {
        return currentBoard[a];
      }
    }
    return null;
  }, []);

  const handleMove = useCallback((index) => {
    if (board[index] || winner) return;

    const currentMoves = turn === 'X' ? xMoves : oMoves;
    const setCurrentMoves = turn === 'X' ? setXMoves : setOMoves;
    
    let newBoard = [...board];
    let newMoves = [...currentMoves, index];

    // Infinite Logic: Remove oldest move if more than 3
    if (newMoves.length > 3) {
      const removedIndex = newMoves.shift();
      newBoard[removedIndex] = null;
    }

    newBoard[index] = turn;
    
    setBoard(newBoard);
    setCurrentMoves(newMoves);

    const newWinner = checkWinner(newBoard);
    if (newWinner) {
      setWinner(newWinner);
    } else {
      setTurn(turn === 'X' ? 'O' : 'X');
    }
  }, [board, xMoves, oMoves, turn, winner, checkWinner]);

  const resetGame = useCallback(() => {
    setBoard(Array(9).fill(null));
    setXMoves([]);
    setOMoves([]);
    setTurn('X');
    setWinner(null);
  }, []);

  return {
    board,
    xMoves,
    oMoves,
    turn,
    winner,
    handleMove,
    resetGame
  };
}
