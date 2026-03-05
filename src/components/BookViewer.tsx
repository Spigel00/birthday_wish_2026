'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import BookCover from './BookCover';
import TextPage from './TextPage';
import ImagePage from './ImagePage';
import EternalSunshinePage from './EternalSunshinePage';
import FinalPage from './FinalPage';

// Dynamically import HTMLFlipBook to avoid SSR issues
const HTMLFlipBook: any = dynamic(() => import('react-pageflip').then(mod => mod.default), {
  ssr: false,
});

const finalSpreadBackground = '/images/daisies-and-wildflowers-in-the-garden-photo.webp';
const spread1Background = '/images/Meet Me In Montauk_.jpeg';

const BookViewer: React.FC = () => {
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const bookRef = useRef<any>(null);

  const isFinalSpreadActive = currentPage === 10 || currentPage === 11;
  const isSpread1Active = currentPage === 2 || currentPage === 3;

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
      {/* Background nature audio */}
      <audio
        autoPlay
        loop
        style={{ display: 'none' }}
      >
        <source src="/audio/nature-sound.mp3" type="audio/mpeg" />
      </audio>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="min-h-screen flex items-center justify-center p-4"
        style={{
          background: isFinalSpreadActive
            ? `linear-gradient(rgba(255, 253, 248, 0.45), rgba(255, 253, 248, 0.45)), url('${finalSpreadBackground}') center / cover no-repeat`
            : isSpread1Active
            ? `linear-gradient(rgba(255, 253, 248, 0.5), rgba(255, 253, 248, 0.5)), url('${spread1Background}') center / cover no-repeat`
            : undefined,
        }}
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
            onFlip={(e: any) => setCurrentPage(e.data)}
          >
            {/* Page 1: Intro */}
            <div className="page">
              <TextPage
                content={`To someone who defined me to me`}
                pageNumber={1}
                isTitle={true}
              />
            </div>

            {/* Page 2: Empty (for two-page spread effect) */}
            <div className="page">
              <TextPage content="" />
            </div>

            {/* SPREAD 1 */}
            {/* Page 3: Eternal Sunshine Image with Tamil Poem */}
            <div className="page">
              <EternalSunshinePage
                imagePath="/images/eternal.jpeg"
                alt="Eternal Sunshine of the Spotless Mind"
                pageNumber={3}
              />
            </div>

            {/* Page 4: Reflection about memories */}
            <div className="page">
              <TextPage
                content={`Memories are curious things.\nLooking for places to hide, sometimes quiet corners to rest.\nThey trail back through the past, yet never truly leave the present.\nStill carrying a small hope that the past might return again.\nBut sometimes, it simply is what it is.\nAnd even if the journey feels senseless, the destination was worth it.`}
              />
            </div>

            {/* SPREAD 2 */}
            {/* Page 5: Poem/Reflection */}
            <div className="page">
              <TextPage
                content={`People often judge quickly, seeing only what they expect to see.\nBut you — you accepted me as I was.\nThrough long nights of calls and small conversations throughout the day, there was never a moment of hesitation.\nYou were my Earth, and I was your moon — quietly orbiting, finding each other through every dusk and dawn.\nHow it all truly felt... well, perhaps that belongs in a book.`}
                pageNumber={5}
              />
            </div>

            {/* Page 6: Tamasha Image */}
            <div className="page">
              <ImagePage
                imagePath="/images/tamasha-placeholder.jpeg"
                alt="Tamasha"
                pageNumber={6}
              />
            </div>

            {/* SPREAD 3 */}
            {/* Page 7: Throne of Glass Image */}
            <div className="page">
              <ImagePage
                imagePath="/images/throne-placeholder.jpeg"
                alt="Throne of Glass"
                pageNumber={7}
              />
            </div>

            {/* Page 8: Reflection about strength and growth */}
            <div className="page">
              <TextPage
                content={`You were many things in my story —\na friend when I needed one,\na quiet strength when days felt uncertain.\n\nA home where conversations were easy,\nand nights where the stars felt a little closer.\n\nYou were the stars\nto the blank pages of mine,\n\nand somehow,\nyou are still the poems of mine.`}
                pageNumber={8}
              />
            </div>

            {/* SPREAD 4 */}
            {/* Page 9: This Is Us Image */}
            <div className="page">
              <ImagePage
                imagePath="/images/thisisus-placeholder.jpeg"
                alt="This Is Us"
                pageNumber={9}
              />
            </div>

            {/* Page 10: Reflection about time and memories */}
            <div className="page">
              <TextPage
                content={`Some people enter our lives quietly,\nbecoming part of ordinary days.\n\nAnd before we realize it,\nthey have written a chapter\nin our story.\n\nNot every chapter lasts forever,\nbut some are simply worth having.`}
                pageNumber={10}
              />
            </div>

            {/* FINAL SPREAD */}
            {/* Page 11: Gratitude note */}
            <div className="page">
              <TextPage
                content={`Thank you\nfor being part of my story.\n For the long talks and acceptance.\n I know it will never be the same\n but...think of me in when you need something.`}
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
