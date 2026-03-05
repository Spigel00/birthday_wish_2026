'use client';

import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';

interface FinalPageProps {
  pageNumber?: number;
  backgroundImagePath?: string;
}

const FinalPage = forwardRef<HTMLDivElement, FinalPageProps>(
  ({ pageNumber, backgroundImagePath }, ref) => {
    // Animation variants for particles
    const particleVariants = {
      animate: (i: number) => ({
        y: [0, -100, 0],
        x: [0, Math.sin(i) * 30, 0],
        opacity: [0, 1, 0],
        scale: [0.5, 1, 0.5],
        transition: {
          duration: 3,
          repeat: Infinity,
          repeatDelay: Math.random() * 2,
          delay: Math.random() * 2,
          ease: 'easeInOut' as const,
        },
      }),
    };

    return (
      <div
        ref={ref}
        className="relative w-full h-full p-12 flex flex-col overflow-hidden"
        style={{
          background: backgroundImagePath
            ? `linear-gradient(rgba(255, 253, 248, 0.7), rgba(255, 253, 248, 0.7)), url('${backgroundImagePath}') center / cover no-repeat`
            : '#FFFDF8',
          boxShadow: `
            inset 0 0 40px rgba(231, 182, 199, 0.1),
            inset 2px 2px 10px rgba(0, 0, 0, 0.05),
            inset -2px -2px 10px rgba(0, 0, 0, 0.05)
          `,
          borderRadius: '4px',
        }}
      >
        {/* Paper texture overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20 rounded"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='paperTexture'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23paperTexture)' opacity='0.15'/%3E%3C/svg%3E")`,
            opacity: backgroundImagePath ? 0.08 : undefined,
          }}
        />

        {/* Edge darkening */}
        <div
          className="absolute inset-0 pointer-events-none rounded"
          style={{
            boxShadow: 'inset 0 0 30px rgba(231, 182, 199, 0.15)',
          }}
        />

        {/* Floating particles animation */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={particleVariants}
              animate="animate"
              className="absolute"
              style={{
                left: `${10 + (i * 5)}%`,
                bottom: '10%',
              }}
            >
              {i % 3 === 0 ? (
                // Heart
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#E7B6C7" opacity="0.6">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              ) : i % 3 === 1 ? (
                // Star
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#E7B6C7" opacity="0.6">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ) : (
                // Circle sparkle
                <div
                  className="rounded-full"
                  style={{
                    width: '10px',
                    height: '10px',
                    background: '#E7B6C7',
                    opacity: 0.6,
                    boxShadow: '0 0 10px rgba(231, 182, 199, 0.8)',
                  }}
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Content */}
        <div className="relative flex-1 flex flex-col items-center justify-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-center"
          >
            <motion.h2
              className="text-5xl md:text-6xl mb-8"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: '#4A3F45',
                fontWeight: 700,
              }}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{
                duration: 0.8,
                delay: 1,
                ease: 'easeOut',
              }}
            >
              பிறந்தநாள் வாழ்த்துக்கள்
            </motion.h2>

            <motion.div
              className="text-xl md:text-2xl leading-relaxed max-w-md"
              style={{
                fontFamily: "'Crimson Text', serif",
                color: '#4A3F45',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
            >
              <p className="mb-4">
                May this year bring you
              </p>
              <p className="mb-4">
                all the joy and warmth
              </p>
              <p>
                you&apos;ve brought into the lives of others.
              </p>
            </motion.div>

            {/* Glowing accent */}
            <motion.div
              className="mt-8"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 1,
                delay: 2,
                ease: 'easeOut',
              }}
            >
              <div
                className="inline-block px-6 py-2 rounded-full"
                style={{
                  background: 'rgba(231, 182, 199, 0.3)',
                  boxShadow: '0 0 20px rgba(231, 182, 199, 0.5)',
                }}
              >
                <span
                  className="text-sm italic"
                  style={{
                    fontFamily: "'Crimson Text', serif",
                    color: '#4A3F45',
                  }}
                >
                  With love and gratitude ✨
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Page number */}
        {pageNumber && (
          <div
            className="absolute bottom-6 left-0 right-0 text-center text-sm z-10"
            style={{
              fontFamily: "'Crimson Text', serif",
              color: '#8B7B82',
            }}
          >
            {pageNumber}
          </div>
        )}
      </div>
    );
  }
);

FinalPage.displayName = 'FinalPage';

export default FinalPage;
