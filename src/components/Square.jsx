import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Circle } from 'lucide-react';

const Square = ({ value, onClick, isWinner }) => {
  return (
    <motion.button
      whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.08)", scale: 0.98 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={`relative w-full aspect-square flex items-center justify-center text-4xl sm:text-5xl border-[0.5px] border-white/10 glass cursor-pointer overflow-hidden transition-all duration-300 ${
        isWinner ? 'bg-indigo-500/20 border-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.3)]' : ''
      }`}
      onClick={onClick}
      style={{
        outline: 'none',
        borderRadius: '12px'
      }}
    >
      <AnimatePresence mode="wait">
        {value === 'X' && (
          <motion.div
            key="X"
            initial={{ scale: 0, rotate: -45, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="text-indigo-400"
          >
            <X size={48} strokeWidth={2.5} />
          </motion.div>
        )}
        {value === 'O' && (
          <motion.div
            key="O"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="text-fuchsia-400"
          >
            <Circle size={44} strokeWidth={2.5} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle hover glow effect */}
      <motion.div
        className="absolute inset-0 bg-white/5 opacity-0 hover:opacity-100 transition-opacity"
      />
    </motion.button>
  );
};

export default Square;
