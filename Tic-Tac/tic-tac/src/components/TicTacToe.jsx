import React, { useState } from "react";
import "./TicTacToe.css";

function Square({ value, onClick }) {
  return (
    <button className="square" onClick={onClick}>
      {value}
    </button>
  );
}

function calculateWinner(s) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (s[a] && s[a] === s[b] && s[a] === s[c]) {
      return s[a];
    }
  }
  return null;
}

export default function TicTacToe() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every(Boolean);

  function handleClick(i) {
    if (squares[i] || winner) return;
    const next = squares.slice();
    next[i] = xIsNext ? "X" : "O";
    setSquares(next);
    setXIsNext(!xIsNext);
  }

  function reset() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  let status;
  if (winner) status = `Winner: ${winner}`;
  else if (isDraw) status = "Draw";
  else status = `Next: ${xIsNext ? "X" : "O"}`;

  return (
    <div className="tic-tac-root">
      <h1>Welcome to Tic-Tac Game Dashboard</h1>
      <h2>Tic Tac Toe</h2>
      <div className="status">{status}</div>
      <div className="board">
        {[0, 1, 2].map((r) => (
          <div className="board-row" key={r}>
            {[0, 1, 2].map((c) => {
              const idx = r * 3 + c;
              return (
                <Square
                  key={idx}
                  value={squares[idx]}
                  onClick={() => handleClick(idx)}
                />
              );
            })}
          </div>
        ))}
      </div>
      <div className="controls">
        <button className="reset" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}
