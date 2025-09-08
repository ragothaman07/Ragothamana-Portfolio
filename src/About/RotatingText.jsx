import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'framer-motion';

export default function RotatingText({
  words = [
    'Engineer',
    'Developer',
    'Problem Solver',
    'Genius',
    'God',
    'Ragothaman T V',
  ],
  intervalMs = 2000,
}) {
  const [index, setIndex] = useState(0);
  const wordRef = useRef(null);
  const intervalRef = useRef(null);
  const tweenRef = useRef(null);

  // start interval
  useEffect(() => {
    if (wordRef.current) gsap.set(wordRef.current, { yPercent: 100, opacity: 0 });

    intervalRef.current = setInterval(() => {
      setIndex((i) => {
        if (i + 1 >= words.length) {
          clearInterval(intervalRef.current); // ✅ stop at last word
          return i; // don't cycle
        }
        return i + 1;
      });
    }, intervalMs);

    return () => {
      clearInterval(intervalRef.current);
      if (tweenRef.current) tweenRef.current.kill();
    };
  }, [intervalMs, words.length]);

  // animate each word
  useEffect(() => {
    const el = wordRef.current;
    if (!el) return;

    if (tweenRef.current) tweenRef.current.kill();
    gsap.set(el, { yPercent: 100, opacity: 0 });
    tweenRef.current = gsap.to(el, {
      yPercent: 0,
      opacity: 1,
      duration: 0.45,
      ease: 'power3.out',
    });

    return () => {
      if (tweenRef.current) tweenRef.current.kill();
    };
  }, [index]);

  return (
    <span className="inline-flex items-center">
      {/* Just the rotating word without "I'm" */}
      <div className="relative overflow-hidden inline-flex items-center h-[2.5rem]">
        <AnimatePresence mode="wait">
          <motion.span
            ref={wordRef}
            key={words[index]}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="text-3xl font-bold whitespace-nowrap "
            aria-live="polite"
            role="status"
          >
            {words[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </span>
  );
}
