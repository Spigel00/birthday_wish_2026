'use client';

import React, { forwardRef, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface ImagePageProps {
  imagePath: string;
  alt: string;
  pageNumber?: number;
  caption?: string;
  backgroundImagePath?: string;
}

const ImagePage = forwardRef<HTMLDivElement, ImagePageProps>(
  ({ imagePath, alt, pageNumber, caption, backgroundImagePath }, ref) => {
    const fallbackImage = useMemo(
      () =>
        `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='800' height='1000'><rect width='100%' height='100%' fill='#E7B6C7'/><rect x='28' y='28' width='744' height='944' rx='18' ry='18' fill='none' stroke='#F2DCE4' stroke-width='3'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Georgia, serif' font-size='34' fill='#4A3F45'>Memory Placeholder</text></svg>`)}`,
      []
    );
    const [currentSrc, setCurrentSrc] = useState(imagePath);

    useEffect(() => {
      setCurrentSrc(imagePath);
    }, [imagePath]);

    return (
      <div
        ref={ref}
        className="relative w-full h-full p-8 flex flex-col items-center justify-center overflow-hidden"
        style={{
          background: backgroundImagePath
            ? `linear-gradient(rgba(255, 253, 248, 0.75), rgba(255, 253, 248, 0.75)), url('${backgroundImagePath}') center / cover no-repeat`
            : '#FFFDF8',
          boxShadow: `
            inset 0 0 40px rgba(231, 182, 199, 0.1),
            inset 2px 2px 10px rgba(0, 0, 0, 0.05),
            inset -2px -2px 10px rgba(0, 0, 0, 0.05)
          `,
          borderRadius: '4px',
        }}
      >
        {/* Animated background layer */}
        {backgroundImagePath && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            style={{
              backgroundImage: `url('${backgroundImagePath}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.25,
            }}
          />
        )}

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

        {/* Image container with vintage photo frame style */}
        <motion.div
          className="relative flex-1 flex items-center justify-center w-full"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div
            className="relative rounded overflow-hidden"
            style={{
              border: '3px solid #F2DCE4',
              boxShadow: `
                0 4px 12px rgba(0, 0, 0, 0.15),
                inset 0 0 20px rgba(231, 182, 199, 0.1)
              `,
              maxWidth: '90%',
              maxHeight: '90%',
            }}
          >
            {/* Replace this placeholder with the real image later */}
            <Image
              src={currentSrc}
              alt={alt}
              width={400}
              height={500}
              className="object-cover w-full h-full"
              onError={() => setCurrentSrc(fallbackImage)}
              style={{
                filter: 'sepia(0.05) brightness(0.98)',
              }}
            />

            {/* Vintage photo overlay */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 100%)',
                mixBlendMode: 'overlay',
              }}
            />
          </div>
        </motion.div>

        {/* Caption */}
        {caption && (
          <div
            className="relative mt-4 text-center italic text-sm max-w-xs"
            style={{
              fontFamily: "'Crimson Text', serif",
              color: '#8B7B82',
            }}
          >
            {caption}
          </div>
        )}

        {/* Page number */}
        {pageNumber && (
          <div
            className="absolute bottom-6 left-0 right-0 text-center text-sm"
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

ImagePage.displayName = 'ImagePage';

export default ImagePage;
