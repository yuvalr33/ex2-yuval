"use client";

import { useState } from "react";
import styles from "./page.module.css";

type SquareValue = "X" | "O" | null;

// Component for a single square on the board
function Square({
  value,
  onSquareClick,
}: {
  value: SquareValue;
  onSquareClick: () => void;
}) {
  return (
    <button className={styles.square} onClick={onSquareClick}>
      {value}
    </button>
  );
}

// Main game board component
function Board({
  xIsNext,
  squares,
  onPlay,
  onRestart,
}: {
  xIsNext: boolean;
  squares: SquareValue[];
  onPlay: (nextSquares: SquareValue[]) => void;
  onRestart: () => void;
}) {
  // Handles user click on a square
  function handleClick(i: number) {
    if (calculateWinner(squares) || squares[i]) return;
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    onPlay(nextSquares);
  }

  // Determine current game state
  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every((sq) => sq !== null);

  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (isDraw) {
    status = "It's a draw!";
  } else {
    status = `Next player: ${xIsNext ? "X" : "O"}`;
  }

  return (
    <div className={styles.boardContainer}>
      <div className={styles.status}>{status}</div>

      {/* Render 3x3 board layout */}
      <div className={styles.boardRow}>
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className={styles.boardRow}>
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className={styles.boardRow}>
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>

      {/* Show restart button only after win or draw */}
      {(winner || isDraw) && (
        <button className={styles.restartButton} onClick={onRestart}>
          Play Again
        </button>
      )}
    </div>
  );
}

// Root game component
export default function Game() {
  const [xIsNext, setXIsNext] = useState(true);
  const [squares, setSquares] = useState<Array<SquareValue>>(Array(9).fill(null));

  // Handles move updates
  function handlePlay(nextSquares: SquareValue[]) {
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  // Resets the board
  function handleRestart() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Tic-Tac-Toe</h1>
      <Board
        xIsNext={xIsNext}
        squares={squares}
        onPlay={handlePlay}
        onRestart={handleRestart}
      />
    </main>
  );
}

// Utility function to check winning combinations
function calculateWinner(squares: SquareValue[]): SquareValue {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
