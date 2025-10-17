'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';

const MainMenuScene = dynamic(() => import('@/components/three/scenes/MainMenuScene'), { ssr: false });

export default function Home() {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const router = useRouter();

  const handleStartGame = () => {
    setIsTransitioning(true);
    // Wait for camera transition animation
    setTimeout(() => {
      router.push('/game-interactive');
    }, 2500);
  };

  return (
    <main className="h-screen w-full overflow-hidden relative bg-gradient-to-b from-sky-300 to-blue-400">
      <MainMenuScene isTransitioning={isTransitioning} />
      
      <AnimatePresence>
        {!isTransitioning && (
          <>
            {/* Title */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: -50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -50 }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
              className="absolute top-20 left-0 right-0 text-center pointer-events-none z-10"
            >
              <motion.h1
                className="text-7xl md:text-9xl font-black text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
                animate={{
                  textShadow: [
                    '0 8px 32px rgba(0,0,0,0.5)',
                    '0 8px 40px rgba(255,215,0,0.8)',
                    '0 8px 32px rgba(0,0,0,0.5)',
                  ],
                }}
                transition={{ duration: 2.5, repeat: Infinity }}
                style={{
                  background: 'linear-gradient(180deg, #FFD700 0%, #FFA500 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                🌟 QUEST ISLES 🌟
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-2xl md:text-3xl text-white font-bold drop-shadow-lg mt-4"
              >
                An Epic Interactive Adventure
              </motion.p>
            </motion.div>

            {/* Menu Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="absolute bottom-32 left-0 right-0 flex flex-col items-center gap-6 z-10"
            >
              <MenuButton
                onClick={handleStartGame}
                variant="primary"
                icon="🚀"
              >
                Start Adventure
              </MenuButton>
              
              <MenuButton
                onClick={() => router.push('/continue')}
                variant="secondary"
                icon="💾"
              >
                Continue Journey
              </MenuButton>
              
              <MenuButton
                onClick={() => router.push('/settings')}
                variant="tertiary"
                icon="⚙️"
              >
                Settings
              </MenuButton>
            </motion.div>

            {/* Robot Greeting Message */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2, duration: 0.5 }}
              className="absolute bottom-16 left-1/2 transform -translate-x-1/2 pointer-events-none"
            >
              <div className="bg-white/90 backdrop-blur-md rounded-full px-6 py-3 shadow-2xl border-2 border-cyan-400">
                <p className="text-cyan-600 font-bold text-sm">
                  👋 Hi! I'm Buddy, your guide through this adventure!
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Transition Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gradient-to-b from-blue-900 to-purple-900 z-20 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-center"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="text-8xl mb-6"
              >
                🌌
              </motion.div>
              <h2 className="text-4xl font-bold text-white mb-4">Entering Adventure...</h2>
              <p className="text-xl text-cyan-300">Get ready for your quest!</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

interface MenuButtonProps {
  onClick: () => void;
  variant: 'primary' | 'secondary' | 'tertiary';
  icon: string;
  children: React.ReactNode;
}

function MenuButton({ onClick, variant, icon, children }: MenuButtonProps) {
  const variants = {
    primary: 'bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 shadow-green-500/50',
    secondary: 'bg-gradient-to-r from-blue-400 to-cyan-500 hover:from-blue-500 hover:to-cyan-600 shadow-blue-500/50',
    tertiary: 'bg-gradient-to-r from-purple-400 to-pink-500 hover:from-purple-500 hover:to-pink-600 shadow-purple-500/50',
  };

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.95 }}
      className={`
        ${variants[variant]}
        px-12 py-5 rounded-full
        text-white font-black text-2xl
        shadow-2xl
        transform transition-all duration-200
        flex items-center gap-4
        border-4 border-white/30
        min-w-[320px] justify-center
        pointer-events-auto
      `}
    >
      <span className="text-3xl">{icon}</span>
      <span>{children}</span>
    </motion.button>
  );
}
