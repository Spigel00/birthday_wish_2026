'use client';

import React, { forwardRef } from 'react';

interface TextPageProps {
  content: string | React.ReactNode;
  pageNumber?: number;
  isTitle?: boolean;
}

const TextPage = forwardRef<HTMLDivElement, TextPageProps>(
  ({ content, pageNumber, isTitle = false }, ref) => {
    return (
      <div
        ref={ref}
        className="relative w-full h-full p-12 flex flex-col"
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

        {/* Content */}
        <div className="relative flex-1 flex items-center justify-center">
          {isTitle ? (
            <h1
              className="text-4xl md:text-5xl text-center leading-relaxed"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: '#4A3F45',
                fontWeight: 600,
              }}
            >
              {content}
            </h1>
          ) : (
            <div
              className="text-lg md:text-xl leading-loose text-center max-w-md whitespace-pre-line"
              style={{
                fontFamily: "'Crimson Text', serif",
                color: '#4A3F45',
              }}
            >
              {content}
            </div>
          )}
        </div>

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

TextPage.displayName = 'TextPage';

export default TextPage;
