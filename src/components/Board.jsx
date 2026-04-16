import React from 'react';
import Square from './Square';
import { motion } from 'framer-motion';

const Board = ({ squares, onClick, winningSquares }) => {
  const renderSquare = (i) => {
    return (
      <Square
        key={i}
        value={squares[i]}
        onClick={() => onClick(i)}
        isWinner={winningSquares && winningSquares.includes(i)}
      />
    );
  };

  const container = {
    hidden: { opacity: 0, scale: 0.9 },
    show: {
      opacity: 1,
      scale: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-[320px] sm:max-w-[400px] mx-auto p-4 sm:p-6"
    >
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <motion.div key={i} variants={item}>
          {renderSquare(i)}
        </motion.div>
      ))}
    </motion.div>
  );
};

export default Board;
