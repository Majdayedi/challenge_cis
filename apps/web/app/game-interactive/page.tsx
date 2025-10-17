'use client';

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Story, StoryNode } from '@storybook-3d/models';
import { getNode, initializeStats } from '@storybook-3d/engine';
import type { StatKey } from '@storybook-3d/models';
import LevelMap from '@/components/LevelMap';

const GameScene = dynamic(() => import('@/components/three/scenes/GameScene'), { ssr: false });

type GamePhase = 'robot-intro' | 'showing-map' | 'story-telling' | 'awaiting-choice' | 'transitioning' | 'ending';

export default function InteractiveGamePage() {
  const router = useRouter();
  const [story, setStory] = useState<Story | null>(null);
  const [currentNode, setCurrentNode] = useState<StoryNode | null>(null);
  const [stats, setStats] = useState<Record<StatKey, number>>({
    courage: 1,
    logic: 1,
    kindness: 1,
  });
  const [visitedNodes, setVisitedNodes] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [gamePhase, setGamePhase] = useState<GamePhase>('robot-intro');
  const [robotDialogue, setRobotDialogue] = useState('');
  const [storyText, setStoryText] = useState('');
  const [displayedText, setDisplayedText] = useState('');
  const [showMap, setShowMap] = useState(false);
  
  // Typewriter effect
  const typewriterIndex = useRef(0);

  // Load story on mount
  useEffect(() => {
    fetch('/api/stories/epic-quest')
      .then((r) => r.json())
      .then((s: Story) => {
        setStory(s);
        const startNode = getNode(s, s.startNodeId);
        setCurrentNode(startNode || null);
        setStats(initializeStats(s));
        setVisitedNodes([s.startNodeId]);
        setLoading(false);
        
        // Start with robot introduction
        setTimeout(() => {
          setRobotDialogue("👋 Hi there, friend! I'm Buddy, your guide on this magical adventure!");
          setTimeout(() => startStorySequence(startNode), 3000);
        }, 1000);
      })
      .catch((err) => {
        console.error('Failed to load story:', err);
        setLoading(false);
      });
  }, []);

  // Typewriter effect for story text
  useEffect(() => {
    if (storyText && gamePhase === 'story-telling') {
      typewriterIndex.current = 0;
      setDisplayedText('');
      
      const interval = setInterval(() => {
        if (typewriterIndex.current < storyText.length) {
          setDisplayedText(storyText.slice(0, typewriterIndex.current + 1));
          typewriterIndex.current++;
        } else {
          clearInterval(interval);
          // After story is told, show choices
          setTimeout(() => setGamePhase('awaiting-choice'), 500);
        }
      }, 30); // 30ms per character for typewriter effect

      return () => clearInterval(interval);
    }
  }, [storyText, gamePhase]);

  const startStorySequence = (node: StoryNode | null) => {
    if (!node) return;

    // Phase 1: Show map (shorter duration)
    setGamePhase('showing-map');
    setRobotDialogue("📍 Let me show you where we are...");
    setShowMap(true);

    setTimeout(() => {
      // Phase 2: Show choices directly (skip story text)
      setGamePhase('awaiting-choice');
      setShowMap(false);
      setRobotDialogue("You have to choose a path");
      setStoryText(node.text);
    }, 2500);
  };

  const handleChoice = (choiceId: string) => {
    if (!story || !currentNode) return;

    const choice = currentNode.choices.find((c) => c.id === choiceId);
    if (!choice) return;

    setGamePhase('transitioning');

    // Robot reacts enthusiastically
    const reactions = [
      "🎉 Great choice! Let's see what happens!",
      "✨ Bold move! The adventure continues!",
      "🌟 Fascinating! Let's find out!",
      "🚀 Onward we go!",
      "💫 Let's see where this leads!",
    ];
    setRobotDialogue(reactions[Math.floor(Math.random() * reactions.length)]);

    // Apply stat effects with visual feedback (faster timing)
    setTimeout(() => {
      if (choice.effects) {
        setStats((prev) => {
          const newStats = { ...prev };
          for (const [key, value] of Object.entries(choice.effects)) {
            newStats[key as StatKey] = (newStats[key as StatKey] || 0) + (value || 0);
          }
          return newStats;
        });
      }

      const nextNode = getNode(story, choice.leadsTo);
      if (nextNode) {
        setCurrentNode(nextNode);
        setVisitedNodes((prev) => [...prev, nextNode.id]);

        if (nextNode.ending) {
          // Handle ending
          setGamePhase('ending');
          setRobotDialogue("🎊 Wow! You've reached an ending!");
        } else {
          // Continue to next story beat (faster)
          setTimeout(() => startStorySequence(nextNode), 1500);
        }
      }
    }, 1500); // Reduced from 2500ms to 1500ms
  };

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-gradient-to-b from-purple-900 to-blue-900">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="text-8xl mb-6"
          >
            ✨
          </motion.div>
          <h2 className="text-4xl font-bold text-white">Loading Your Adventure...</h2>
        </motion.div>
      </div>
    );
  }

  if (!story || !currentNode) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-gradient-to-b from-red-900 to-orange-900">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Story Not Found</h2>
          <button onClick={() => router.push('/')} className="btn-primary">
            Return Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="h-screen w-full overflow-hidden relative">
      {/* 3D Background Scene - Always visible */}
      <div className="absolute inset-0 z-0">
        <GameScene 
          nodeId={currentNode.id}
          robotEmotion={gamePhase === 'story-telling' || gamePhase === 'awaiting-choice' ? 'happy' : 'thinking'}
          robotTalking={robotDialogue !== ''}
          robotDialogue={robotDialogue}
        />
      </div>

      {/* Stats Display - Top Left */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute top-6 left-6 flex flex-col gap-3 z-10"
      >
        {Object.entries(stats).map(([key, value]) => (
          <motion.div
            key={key}
            className="bg-white/95 backdrop-blur-md rounded-full px-6 py-3 shadow-2xl border-4 border-cyan-400"
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">
                {key === 'courage' ? '🦁' : key === 'logic' ? '🧠' : '💖'}
              </span>
              <div>
                <p className="text-xs font-bold text-gray-600 uppercase">{key}</p>
                <motion.p 
                  className="text-2xl font-black text-cyan-600"
                  key={value}
                  initial={{ scale: 1.5, color: '#fbbf24' }}
                  animate={{ scale: 1, color: '#0891b2' }}
                >
                  {value}
                </motion.p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Home Button - Top Right */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.2, rotate: 10 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => router.push('/')}
        className="absolute top-6 right-6 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 
                   text-white font-bold p-5 rounded-full shadow-2xl z-10 border-4 border-white/50"
      >
        <span className="text-3xl">🏠</span>
      </motion.button>

      {/* Level Map - FULL PAGE when showing */}
      <AnimatePresence>
        {showMap && story && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="absolute inset-0 flex items-center justify-center z-20 bg-black/30 backdrop-blur-sm"
          >
            <div className="w-11/12 h-5/6 max-w-6xl">
              <LevelMap story={story} currentNodeId={currentNode.id} visitedNodes={visitedNodes} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Choice Buttons - PERFECTLY CENTERED, side by side */}
      <AnimatePresence mode="wait">
        {gamePhase === 'awaiting-choice' && currentNode && !currentNode.ending && (
          <motion.div
            key={currentNode.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.4 }}
            className="absolute bottom-12 left-0 right-0 z-20 flex justify-center"
          >
            <div className="flex flex-row items-center gap-6">
              {currentNode.choices.map((choice, idx) => (
                <motion.button
                  key={choice.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1, duration: 0.3 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleChoice(choice.id)}
                  className={`
                    relative px-10 py-6 shadow-2xl
                    text-white font-black text-2xl md:text-3xl
                    border-4 border-white/50
                    transform transition-all
                    min-w-[280px] md:min-w-[320px]
                    ${idx === 0 
                      ? 'bg-gradient-to-br from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700' 
                      : 'bg-gradient-to-br from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700'
                    }
                  `}
                >
                  <span className="relative z-10">{choice.label}</span>
                  
                  {/* Shine effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0"
                    whileHover={{ opacity: 0.2 }}
                  />
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Robot Dialogue Bubble - REMOVED (speech shows in 3D scene instead) */}

      {/* Ending Screen - Overlay on 3D background */}
      <AnimatePresence>
        {gamePhase === 'ending' && currentNode && currentNode.ending && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ duration: 0.5 }}
            className="absolute bottom-0 left-0 right-0 p-6 z-30"
          >
            <div className="max-w-5xl mx-auto bg-gradient-to-r from-purple-900/95 to-pink-900/95 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border-8 border-yellow-400">
              <div className="text-center space-y-6">
                <motion.div
                  animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-9xl"
                >
                  🎉
                </motion.div>
                
                <div className="bg-yellow-400 inline-block px-12 py-4 rounded-full">
                  <h3 className="text-4xl md:text-5xl font-black text-purple-900">Chapter Complete!</h3>
                </div>
                
                <p className="text-2xl md:text-3xl text-white font-bold max-w-2xl mx-auto">
                  {currentNode.text}
                </p>

                <div className="flex flex-col md:flex-row gap-6 justify-center pt-6">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.location.reload()}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700
                               text-white font-black text-xl md:text-2xl px-12 py-6 rounded-full shadow-2xl border-6 border-white/40"
                  >
                    🔄 Play Again
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => router.push('/')}
                    className="bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700
                               text-white font-black text-xl md:text-2xl px-12 py-6 rounded-full shadow-2xl border-6 border-white/40"
                  >
                    🏠 Main Menu
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
