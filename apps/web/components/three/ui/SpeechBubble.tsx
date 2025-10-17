'use client';

import { useRef, useState, useEffect } from 'react';
import { Html } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';

interface SpeechBubbleProps {
  text: string;
  visible: boolean;
  position?: [number, number, number];
  onComplete?: () => void;
}

export function SpeechBubble({ text, visible, position = [0, 2, 0], onComplete }: SpeechBubbleProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (visible && text) {
      setIsTyping(true);
      setDisplayedText('');
      let currentIndex = 0;
      
      const typingInterval = setInterval(() => {
        if (currentIndex < text.length) {
          setDisplayedText(text.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          setIsTyping(false);
          clearInterval(typingInterval);
          if (onComplete) {
            setTimeout(onComplete, 1000);
          }
        }
      }, 30); // Typing speed

      return () => clearInterval(typingInterval);
    }
  }, [text, visible, onComplete]);

  return (
    <Html position={position} center distanceFactor={6}>
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -10 }}
            transition={{ duration: 0.3 }}
            className="relative"
            style={{ width: '550px' }}
          >
            {/* Large speech bubble - BIGGER text for questions */}
            <div className="bg-gradient-to-br from-white to-blue-50 rounded-3xl px-10 py-8 shadow-2xl border-4 border-white relative backdrop-blur-sm">
              <p className="text-gray-900 text-3xl md:text-4xl font-black leading-relaxed text-center">
                {displayedText}
                {isTyping && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="inline-block w-1 h-8 bg-blue-500 ml-1"
                  />
                )}
              </p>
              
              {/* Dice icon in corner like reference */}
              <div className="absolute top-6 right-6 text-5xl">
                🎲
              </div>
              
              {/* Triangle pointer - centered below bubble */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
                <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[25px] border-t-white" />
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-[22px]">
                  <div className="w-0 h-0 border-l-[17px] border-l-transparent border-r-[17px] border-r-transparent border-t-[22px] border-t-gradient-to-br from-white to-blue-50" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Html>
  );
}
