'use client';

import React, { forwardRef, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';

interface EternalSunshinePageProps {
  imagePath: string;
  alt: string;
  pageNumber?: number;
}

const EternalSunshinePage = forwardRef<HTMLDivElement, EternalSunshinePageProps>(
  ({ imagePath, alt, pageNumber }, ref) => {
    const fallbackImage = useMemo(
      () =>
        `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='800' height='1000'><rect width='100%' height='100%' fill='#E7B6C7'/><rect x='28' y='28' width='744' height='944' rx='18' ry='18' fill='none' stroke='#F2DCE4' stroke-width='3'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Georgia, serif' font-size='34' fill='#4A3F45'>Memory Placeholder</text></svg>`)}`,
      []
    );
    const [currentSrc, setCurrentSrc] = useState(imagePath);

    useEffect(() => {
      setCurrentSrc(imagePath);
    }, [imagePath]);

    const tamilPoem = `என் காகிதங்கள் காணாத கற்பனை,
உறைந்த ஏரியில் கைகள் கூப்பி கதைகள் பேசுவதும்,
பனிபொழிந்த கடலில் அவளைத் தேடுவதில்,
(சிறு சிரிப்புடன்) என் எண்ணங்களே கரைந்தோடினாலும்,
என் கவிதைகள் வேறு கதை சொல்லும்.`;

    return (
      <div
        ref={ref}
        className="relative w-full h-full p-6 flex items-center justify-center"
        style={{
          background: '#FFFDF8',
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
          }}
        />

        {/* Edge darkening */}
        <div
          className="absolute inset-0 pointer-events-none rounded"
          style={{
            boxShadow: 'inset 0 0 30px rgba(231, 182, 199, 0.15)',
          }}
        />

        {/* Main content container - horizontal layout on desktop, vertical on mobile */}
        <div className="relative flex flex-col md:flex-row items-center md:items-stretch justify-center gap-4 md:gap-6 w-full h-full">
          {/* Left side: Image (60% width on desktop) */}
          <div className="relative flex items-center justify-center w-full md:w-[60%] flex-shrink-0">
            <div
              className="relative rounded overflow-hidden"
              style={{
                border: '3px solid #F2DCE4',
                boxShadow: `
                  0 4px 12px rgba(0, 0, 0, 0.15),
                  inset 0 0 20px rgba(231, 182, 199, 0.1)
                `,
                maxWidth: '100%',
                maxHeight: '85%',
              }}
            >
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
          </div>

          {/* Right side: Tamil Poem (40% width on desktop) */}
          <div className="relative flex items-center justify-center w-full md:w-[40%] px-3 md:px-4">
            <div
              className="text-center md:text-left"
              style={{
                fontFamily: "'Crimson Text', serif",
                fontSize: '0.95rem',
                fontStyle: 'italic',
                color: '#5A4F54',
                lineHeight: '1.8',
                whiteSpace: 'pre-line',
                opacity: 0.9,
              }}
            >
              {tamilPoem}
            </div>
          </div>
        </div>

        {/* Page number */}
        {pageNumber && (
          <div
            className="absolute bottom-4 right-6 text-sm"
            style={{
              fontFamily: "'Crimson Text', serif",
              color: '#B8A5AB',
              fontStyle: 'italic',
            }}
          >
            {pageNumber}
          </div>
        )}
      </div>
    );
  }
);

EternalSunshinePage.displayName = 'EternalSunshinePage';

export default EternalSunshinePage;
