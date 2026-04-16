import React, { useState, useEffect } from 'react';
import Board from './Board';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Trophy, Users } from 'lucide-react';
import confetti from 'canvas-confetti';

const Game = () => {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [winnerInfo, setWinnerInfo] = useState(null);

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
      [0, 4, 8], [2, 4, 6]             // diagonals
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line: lines[i] };
      }
    }
    return null;
  };

  const handleClick = (i) => {
    if (squares[i] || winnerInfo) return;

    const newSquares = squares.slice();
    newSquares[i] = xIsNext ? 'X' : 'O';
    setSquares(newSquares);
    setXIsNext(!xIsNext);
  };

  useEffect(() => {
    const info = calculateWinner(squares);
    if (info) {
      setWinnerInfo(info);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#a855f7', '#f43f5e']
      });
    } else if (!squares.includes(null)) {
      setWinnerInfo({ winner: 'Draw', line: [] });
    }
  }, [squares]);

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setWinnerInfo(null);
  };

  const status = winnerInfo
    ? winnerInfo.winner === 'Draw'
      ? "It's a Draw!"
      : `Winner: ${winnerInfo.winner}`
    : `Next Player: ${xIsNext ? 'X' : 'O'}`;

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-md">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-2"
      >
        <h1 className="text-4xl sm:text-5xl title-gradient py-2">Tic Tac Toe</h1>
        <p className="text-slate-400 font-medium">Glassmorphism Edition</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass p-2 sm:p-4 w-full shadow-2xl relative overflow-hidden"
      >
        <div className="flex justify-between items-center px-4 py-3 border-b border-white/10 mb-2">
          <div className="flex items-center gap-2">
            <Users size={18} className="text-indigo-400" />
            <span className="text-sm font-semibold tracking-wide uppercase text-slate-300">
              {status}
            </span>
          </div>
          {winnerInfo && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-yellow-400"
            >
              <Trophy size={20} />
            </motion.div>
          )}
        </div>

        <Board
          squares={squares}
          onClick={handleClick}
          winningSquares={winnerInfo?.line}
        />

        <div className="flex justify-center p-4 border-t border-white/10 mt-2">
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "rgba(99, 102, 241, 0.2)" }}
            whileTap={{ scale: 0.95 }}
            onClick={resetGame}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 font-semibold transition-colors hover:border-indigo-400"
          >
            <RotateCcw size={18} />
            Reset Match
          </motion.button>
        </div>

        {/* Decorative background elements */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-fuchsia-500/10 rounded-full blur-3xl pointer-events-none" />
      </motion.div>

      <div className="flex gap-4 text-xs font-medium text-slate-500 uppercase tracking-[0.2em]">
        <div className={`flex items-center gap-2 transition-colors ${xIsNext && !winnerInfo ? 'text-indigo-400' : ''}`}>
          <div className={`w-2 h-2 rounded-full ${xIsNext && !winnerInfo ? 'bg-indigo-400' : 'bg-slate-700'}`} />
          Player X
        </div>
        <div className={`flex items-center gap-2 transition-colors ${!xIsNext && !winnerInfo ? 'text-fuchsia-400' : ''}`}>
          <div className={`w-2 h-2 rounded-full ${!xIsNext && !winnerInfo ? 'bg-fuchsia-400' : 'bg-slate-700'}`} />
          Player O
        </div>
      </div>
    </div>
  );
};

export default Game;
