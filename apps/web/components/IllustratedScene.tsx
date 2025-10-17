'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { StoryNode } from '@storybook-3d/models';

interface IllustratedSceneProps {
  node: StoryNode;
  robotDialogue: string;
  onChoice: (choiceId: string) => void;
  showChoices: boolean;
}

export default function IllustratedScene({ 
  node, 
  robotDialogue, 
  onChoice, 
  showChoices 
}: IllustratedSceneProps) {
  
  // Scene backgrounds based on node
  const getSceneStyle = (nodeId: string) => {
    const scenes: Record<string, { bg: string; accent: string; elements: string[] }> = {
      start: { 
        bg: 'from-sky-300 via-blue-400 to-green-300', 
        accent: 'from-cyan-400 to-blue-500',
        elements: ['🌲', '🌳', '🏡', '⛰️', '☁️']
      },
      elder: { 
        bg: 'from-purple-300 via-indigo-400 to-blue-300', 
        accent: 'from-purple-400 to-indigo-500',
        elements: ['🏛️', '📚', '🕯️', '👴', '✨']
      },
      test: { 
        bg: 'from-indigo-300 via-purple-400 to-pink-300', 
        accent: 'from-purple-400 to-pink-500',
        elements: ['🔮', '✨', '💫', '🌟', '⭐']
      },
      hide: { 
        bg: 'from-orange-300 via-amber-400 to-yellow-300', 
        accent: 'from-orange-400 to-amber-500',
        elements: ['🌳', '🍂', '🌲', '🦋', '🌿']
      },
      justice: { 
        bg: 'from-green-300 via-emerald-400 to-teal-300', 
        accent: 'from-green-400 to-emerald-500',
        elements: ['⚖️', '🏛️', '📜', '⚔️', '🛡️']
      },
      consent: { 
        bg: 'from-cyan-300 via-sky-400 to-blue-300', 
        accent: 'from-cyan-400 to-sky-500',
        elements: ['🤝', '💙', '🕊️', '✨', '🌈']
      },
      amends: { 
        bg: 'from-green-300 via-lime-400 to-emerald-300', 
        accent: 'from-green-400 to-lime-500',
        elements: ['💚', '🌱', '🌸', '🦋', '☀️']
      },
      secret: { 
        bg: 'from-slate-300 via-gray-400 to-stone-300', 
        accent: 'from-slate-400 to-gray-500',
        elements: ['🔒', '🗝️', '📦', '🌙', '⭐']
      },
      reveal: { 
        bg: 'from-yellow-300 via-amber-400 to-orange-300', 
        accent: 'from-yellow-400 to-amber-500',
        elements: ['✨', '💫', '🌟', '⭐', '🌞']
      },
      destroy: { 
        bg: 'from-red-300 via-orange-400 to-pink-300', 
        accent: 'from-red-400 to-orange-500',
        elements: ['💥', '⚡', '🔥', '💫', '✨']
      },
    };
    return scenes[nodeId] || scenes.start;
  };

  const scene = getSceneStyle(node.id);

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <motion.div
        key={node.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        className={`absolute inset-0 bg-gradient-to-br ${scene.bg}`}
      />

      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Trees on left */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 0.7 }}
          transition={{ duration: 1 }}
          className="absolute bottom-0 left-0 text-9xl"
        >
          {scene.elements[0]}
        </motion.div>
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 0.6 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="absolute bottom-12 left-16 text-7xl"
        >
          {scene.elements[1]}
        </motion.div>

        {/* Elements on right */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 0.7 }}
          transition={{ duration: 1 }}
          className="absolute bottom-0 right-0 text-8xl"
        >
          {scene.elements[0]}
        </motion.div>
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 0.5 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="absolute top-20 right-20 text-6xl"
        >
          {scene.elements[2]}
        </motion.div>

        {/* Floating elements */}
        <motion.div
          animate={{ 
            y: [-10, 10, -10],
            x: [-5, 5, -5],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-32 left-1/4 text-5xl opacity-40"
        >
          {scene.elements[3]}
        </motion.div>
        <motion.div
          animate={{ 
            y: [10, -10, 10],
            x: [5, -5, 5],
            rotate: [0, -5, 5, 0]
          }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
          className="absolute top-24 right-1/4 text-4xl opacity-40"
        >
          {scene.elements[4]}
        </motion.div>

        {/* Ground/path */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-green-600/30 to-transparent"
        />
      </div>

      {/* Robot character (3D placeholder - will use actual 3D robot) */}
      <motion.div
        key={`robot-${node.id}`}
        initial={{ scale: 0, y: 100 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0, y: 100 }}
        transition={{ 
          type: 'spring',
          stiffness: 200,
          damping: 15 
        }}
        className="relative z-20 mb-32"
      >
        {/* Robot body - stylized 2D version matching the cute style */}
        <div className="relative">
          {/* Robot main body */}
          <motion.div
            animate={{ 
              y: [0, -8, 0],
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="relative"
          >
            {/* Body */}
            <div className="w-32 h-40 bg-gradient-to-br from-white to-gray-200 rounded-3xl border-8 border-gray-300 shadow-2xl relative">
              {/* Screen/chest */}
              <motion.div
                animate={{ 
                  backgroundColor: ['#06b6d4', '#0891b2', '#06b6d4'],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-2xl shadow-inner"
              />
              
              {/* Eyes */}
              <div className="absolute top-6 left-1/2 transform -translate-x-1/2 flex gap-4">
                <motion.div
                  animate={{ scaleY: [1, 0.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                  className="w-6 h-8 bg-cyan-400 rounded-full shadow-lg"
                />
                <motion.div
                  animate={{ scaleY: [1, 0.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                  className="w-6 h-8 bg-cyan-400 rounded-full shadow-lg"
                />
              </div>

              {/* Antenna */}
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-2 h-8 bg-gray-400 rounded-full"
              >
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-yellow-400 rounded-full shadow-lg" />
              </motion.div>

              {/* Arms */}
              <div className="absolute top-16 -left-8 w-6 h-12 bg-gradient-to-b from-cyan-400 to-cyan-500 rounded-full shadow-lg" />
              <div className="absolute top-16 -right-8 w-6 h-12 bg-gradient-to-b from-cyan-400 to-cyan-500 rounded-full shadow-lg" />
            </div>

            {/* Legs */}
            <div className="absolute -bottom-6 left-1/4 transform -translate-x-1/2 w-8 h-10 bg-gradient-to-b from-cyan-400 to-cyan-500 rounded-full shadow-lg" />
            <div className="absolute -bottom-6 right-1/4 transform translate-x-1/2 w-8 h-10 bg-gradient-to-b from-cyan-400 to-cyan-500 rounded-full shadow-lg" />
          </motion.div>
        </div>
      </motion.div>

      {/* Speech bubble with robot dialogue */}
      <AnimatePresence>
        {robotDialogue && (
          <motion.div
            initial={{ scale: 0, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="absolute top-12 left-1/2 transform -translate-x-1/2 z-30 max-w-2xl"
          >
            <div className={`bg-gradient-to-r ${scene.accent} p-6 rounded-3xl shadow-2xl border-6 border-white relative`}>
              {/* Speech bubble tail pointing to robot */}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2">
                <div className="w-0 h-0 border-l-[20px] border-r-[20px] border-t-[25px] border-l-transparent border-r-transparent border-t-white" />
              </div>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-2xl md:text-3xl font-black text-white text-center drop-shadow-lg px-4"
              >
                {robotDialogue}
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Choice buttons at bottom */}
      <AnimatePresence>
        {showChoices && node.choices.length > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 w-11/12 max-w-4xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {node.choices.map((choice, idx) => (
                <motion.button
                  key={choice.id}
                  initial={{ opacity: 0, y: 30, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: idx * 0.15 }}
                  whileHover={{ 
                    scale: 1.05,
                    y: -5,
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onChoice(choice.id)}
                  className="group relative bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400
                             hover:from-cyan-500 hover:via-blue-500 hover:to-cyan-500
                             text-white font-black text-xl md:text-2xl px-8 py-6 
                             rounded-3xl shadow-2xl border-6 border-white
                             transform transition-all overflow-hidden"
                >
                  {/* Shine effect on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30"
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 0.5 }}
                  />
                  
                  <span className="relative flex items-center justify-center gap-3">
                    <span className="text-3xl">✨</span>
                    <span>{choice.label}</span>
                  </span>

                  {/* Decorative corner elements */}
                  <div className="absolute top-2 left-2 text-2xl opacity-50">🌟</div>
                  <div className="absolute bottom-2 right-2 text-2xl opacity-50">💫</div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
