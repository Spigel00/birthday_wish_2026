'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import BookCover from './BookCover';
import TextPage from './TextPage';
import ImagePage from './ImagePage';
import FinalPage from './FinalPage';

// Dynamically import HTMLFlipBook to avoid SSR issues
const HTMLFlipBook: any = dynamic(() => import('react-pageflip').then(mod => mod.default), {
  ssr: false,
});

const BookViewer: React.FC = () => {
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const bookRef = useRef<any>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)');

    const handleChange = () => {
      setIsMobile(mediaQuery.matches);
    };

    handleChange();
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  const handleOpenBook = () => {
    setIsBookOpen(true);
  };

  if (!isBookOpen) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <BookCover onOpen={handleOpenBook} />
      </div>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="min-h-screen flex items-center justify-center p-4"
      >
        <div className="relative">
          <HTMLFlipBook
            width={isMobile ? 320 : 450}
            height={isMobile ? 500 : 600}
            size="fixed"
            minWidth={280}
            maxWidth={1000}
            minHeight={400}
            maxHeight={1533}
            maxShadowOpacity={0.5}
            showCover={false}
            mobileScrollSupport={true}
            ref={bookRef}
            className="book-flipper"
            style={{ margin: '0 auto' }}
            startPage={0}
            drawShadow={true}
            flippingTime={800}
            usePortrait={isMobile}
            startZIndex={0}
            autoSize={false}
            clickEventForward={true}
            useMouseEvents={true}
            swipeDistance={30}
            showPageCorners={true}
            disableFlipByClick={false}
          >
            {/* Page 1: Intro */}
            <div className="page">
              <TextPage
                content={`Some people enter our lives quietly\nand leave behind entire chapters.`}
                pageNumber={1}
                isTitle={true}
              />
            </div>

            {/* Page 2: Empty (for two-page spread effect) */}
            <div className="page">
              <TextPage content="" />
            </div>

            {/* SPREAD 1 */}
            {/* Page 3: Eternal Sunshine Image */}
            <div className="page">
              {/* Replace this placeholder with the real image later */}
              <ImagePage
                imagePath="/images/eternal-placeholder.jpg"
                alt="Eternal Sunshine of the Spotless Mind"
                pageNumber={3}
              />
            </div>

            {/* Page 4: Reflection about memories */}
            <div className="page">
              <TextPage
                content={`Memories are curious things.\n\nSome fade with time,\nwhile others crystallize,\nbecoming more vivid\nwith each passing year.\n\nYou are one of those\nunforgettable moments,\npreserved perfectly\nin the gallery of my heart.`}
                pageNumber={4}
              />
            </div>

            {/* SPREAD 2 */}
            {/* Page 5: Poem/Reflection */}
            <div className="page">
              <TextPage
                content={`In the theater of life,\nwe all wear masks.\n\nBut with the right person,\nthe mask slips,\nand we discover\nwho we truly are\nbeneath the performance.\n\nThank you for seeing\nthe real me.`}
                pageNumber={5}
              />
            </div>

            {/* Page 6: Tamasha Image */}
            <div className="page">
              {/* Replace this placeholder with the real image later */}
              <ImagePage
                imagePath="/images/tamasha-placeholder.jpg"
                alt="Tamasha"
                pageNumber={6}
              />
            </div>

            {/* SPREAD 3 */}
            {/* Page 7: Throne of Glass Image */}
            <div className="page">
              {/* Replace this placeholder with the real image later */}
              <ImagePage
                imagePath="/images/throne-placeholder.jpg"
                alt="Throne of Glass"
                pageNumber={7}
              />
            </div>

            {/* Page 8: Reflection about strength and growth */}
            <div className="page">
              <TextPage
                content={`Some stories teach us\nto be brave.\n\nSome teach us\nto be kind.\n\nBut the best stories—\nand the best people—\nteach us to be both.\n\nYou&apos;ve written yourself\ninto my story\nas one of its greatest chapters.`}
                pageNumber={8}
              />
            </div>

            {/* SPREAD 4 */}
            {/* Page 9: This Is Us Image */}
            <div className="page">
              {/* Replace this placeholder with the real image later */}
              <ImagePage
                imagePath="/images/thisisus-placeholder.jpg"
                alt="This Is Us"
                pageNumber={9}
              />
            </div>

            {/* Page 10: Reflection about time and memories */}
            <div className="page">
              <TextPage
                content={`Time moves forward,\nbut certain people\nleave permanent marks\non our lives.\n\nThey change the way\nwe see the world,\nthe way we understand love,\nthe way we tell our stories.\n\nYou are one of those people.`}
                pageNumber={10}
              />
            </div>

            {/* FINAL SPREAD */}
            {/* Page 11: Gratitude note */}
            <div className="page">
              <TextPage
                content={`Thank you\nfor being part of my story.\n\nFor the laughter,\nthe conversations,\nthe quiet moments,\nand everything in between.\n\nFor being exactly who you are—\nkind, thoughtful, and unforgettable.\n\nThis book is for you,\nfilled with memories\nand reflections\nof how much you mean to me.`}
                pageNumber={11}
              />
            </div>

            {/* Page 12: Birthday wish with animation */}
            <div className="page">
              <FinalPage pageNumber={12} />
            </div>
          </HTMLFlipBook>

        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default BookViewer;
