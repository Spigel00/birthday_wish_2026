'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface BookCoverProps {
  onOpen: () => void;
}

const BookCover: React.FC<BookCoverProps> = ({ onOpen }) => {
  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8 }}
      onClick={onOpen}
      className="relative w-[320px] h-[460px] md:w-[400px] md:h-[550px] cursor-pointer group"
      style={{
        perspective: '1000px',
      }}
    >
      {/* Book Cover */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
        className="relative w-full h-full rounded-r-md shadow-2xl"
        style={{
          background: 'linear-gradient(135deg, #F4DDE8 0%, #E7B6C7 100%)',
          boxShadow: `
            -5px 0 15px rgba(0,0,0,0.1),
            inset -3px 0 8px rgba(0,0,0,0.05),
            inset 0 0 60px rgba(255,255,255,0.3)
          `,
        }}
      >
        {/* Left spine shadow */}
        <div
          className="absolute left-0 top-0 w-8 h-full"
          style={{
            background: 'linear-gradient(90deg, rgba(0,0,0,0.15) 0%, transparent 100%)',
          }}
        />

        {/* Decorative border */}
        <div
          className="absolute inset-8 border-2 rounded"
          style={{
            borderColor: '#F2DCE4',
            boxShadow: 'inset 0 0 20px rgba(255,255,255,0.3)',
          }}
        >
          {/* Inner decorative border */}
          <div
            className="absolute inset-2 border rounded"
            style={{
              borderColor: '#F2DCE4',
            }}
          />
        </div>

        {/* Title */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.h1
            className="text-4xl font-bold text-center px-8 mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: '#4A3F45',
              textShadow: '1px 1px 2px rgba(255,255,255,0.8)',
              letterSpacing: '0.05em',
            }}
          >
            A Book
            <br />
            of
            <br />
            Memories
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-sm text-center italic mt-4"
            style={{
              fontFamily: "'Crimson Text', serif",
              color: '#8B7B82',
            }}
          >
            Click to open
          </motion.p>
        </div>

        {/* Texture overlay */}
        <div
          className="absolute inset-0 rounded-r-md pointer-events-none opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.3'/%3E%3C/svg%3E")`,
            mixBlendMode: 'multiply',
          }}
        />

        {/* Shine effect on hover */}
        <motion.div
          className="absolute inset-0 rounded-r-md pointer-events-none opacity-0 group-hover:opacity-20"
          style={{
            background: 'linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.8) 50%, transparent 100%)',
          }}
          initial={{ x: '-100%' }}
          whileHover={{ x: '100%' }}
          transition={{ duration: 0.6 }}
        />
      </motion.div>
    </motion.div>
  );
};

export default BookCover;
