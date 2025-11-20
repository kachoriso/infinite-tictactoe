import React from 'react';
import { useGameState } from './hooks/useGameState';
import { Board } from './components/Board';
import { GameInfo } from './components/GameInfo';
import './App.css';

function App() {
  const { board, xMoves, oMoves, turn, winner, handleMove, resetGame } = useGameState();

  const nextToRemoveIndex = !winner && (turn === 'X' ? xMoves : oMoves).length === 3
    ? (turn === 'X' ? xMoves[0] : oMoves[0])
    : null;

  return (
    <div className="app-container">
      <h1 className="title">INFINITE TIC-TAC-TOE</h1>
      <GameInfo turn={turn} winner={winner} onReset={resetGame} />
      <Board
        board={board}
        onCellClick={handleMove}
        nextToRemoveIndex={nextToRemoveIndex}
      />
      <div className="rules">
        <p>Max 3 pieces per player.</p>
        <p>4th piece removes the oldest one.</p>
      </div>
    </div>
  );
}

export default App;
