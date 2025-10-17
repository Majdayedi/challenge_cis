'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Story, StoryNode } from '@storybook-3d/models';
import { getNode, initializeStats } from '@storybook-3d/engine';
import type { StatKey } from '@storybook-3d/models';

const GameScene = dynamic(() => import('@/components/three/scenes/GameScene'), { ssr: false });

export default function GamePage() {
  const router = useRouter();
  const [story, setStory] = useState<Story | null>(null);
  const [currentNode, setCurrentNode] = useState<StoryNode | null>(null);
  const [stats, setStats] = useState<Record<StatKey, number>>({
    courage: 1,
    logic: 1,
    kindness: 1,
  });
  const [loading, setLoading] = useState(true);
  const [robotDialogue, setRobotDialogue] = useState('');
  const [showChoices, setShowChoices] = useState(false);

  useEffect(() => {
    // Load the enhanced story
    fetch('/api/stories/epic-quest')
      .then((r) => r.json())
      .then((s: Story) => {
        setStory(s);
        const startNode = getNode(s, s.startNodeId);
        setCurrentNode(startNode || null);
        setStats(initializeStats(s));
        setLoading(false);
        
        // Robot introduces the scene
        setTimeout(() => {
          setRobotDialogue("Let's begin your adventure! Choose wisely...");
          setTimeout(() => setShowChoices(true), 2000);
        }, 1000);
      })
      .catch((err) => {
        console.error('Failed to load story:', err);
        setLoading(false);
      });
  }, []);

  const handleChoice = (choiceId: string) => {
    if (!story || !currentNode) return;

    const choice = currentNode.choices.find((c) => c.id === choiceId);
    if (!choice) return;

    setShowChoices(false);

    // Robot reacts to choice
    const reactions = [
      "Interesting choice! Let's see what happens...",
      "Bold move! I wonder where this leads...",
      "Fascinating! Your journey continues...",
      "That's the spirit! Onward we go!",
    ];
    setRobotDialogue(reactions[Math.floor(Math.random() * reactions.length)]);

    // Apply effects and move to next node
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
      setCurrentNode(nextNode || null);

      setTimeout(() => {
        if (nextNode?.ending) {
          setRobotDialogue("Congratulations! You've completed this chapter!");
        } else {
          setRobotDialogue("What will you do next?");
          setTimeout(() => setShowChoices(true), 1500);
        }
      }, 1000);
    }, 2000);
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
          <button
            onClick={() => router.push('/')}
            className="btn-primary"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="h-screen w-full overflow-hidden relative">
      <GameScene 
        nodeId={currentNode.id}
        robotEmotion="happy"
        robotTalking={robotDialogue !== ''}
      />

      {/* Stats Display */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute top-6 left-6 flex flex-col gap-3 z-10"
      >
        {Object.entries(stats).map(([key, value]) => (
          <motion.div
            key={key}
            className="bg-white/90 backdrop-blur-md rounded-full px-6 py-3 shadow-xl border-2 border-cyan-400"
            whileHover={{ scale: 1.05 }}
          >
            <span className="font-black text-gray-800 capitalize text-lg">{key}: </span>
            <span className="font-black text-cyan-600 text-xl">{value}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Story Text Panel */}
      <AnimatePresence>
        <motion.div
          key={currentNode.id}
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ duration: 0.5 }}
          className="absolute bottom-0 left-0 right-0 p-8 z-10"
        >
          <div className="max-w-5xl mx-auto bg-gradient-to-r from-purple-900/95 to-blue-900/95 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border-4 border-cyan-400">
            <h2 className="text-4xl font-black text-cyan-300 mb-4">{currentNode.title}</h2>
            <p className="text-2xl text-white leading-relaxed mb-6">{currentNode.text}</p>

            {/* Choices */}
            <AnimatePresence>
              {showChoices && !currentNode.ending && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  {currentNode.choices.map((choice, idx) => (
                    <motion.button
                      key={choice.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.15 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleChoice(choice.id)}
                      className="bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 
                                 text-white font-bold text-xl p-6 rounded-2xl shadow-2xl 
                                 border-4 border-white/30 transform transition-all"
                    >
                      <span className="text-3xl mr-3">→</span>
                      {choice.label}
                    </motion.button>
                  ))}
                </motion.div>
              )}

              {currentNode.ending && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-6"
                >
                  <div className="text-8xl">🎉</div>
                  <h3 className="text-4xl font-black text-yellow-300">Chapter Complete!</h3>
                  <button
                    onClick={() => router.push('/')}
                    className="btn-primary text-2xl px-12 py-4"
                  >
                    Return to Menu
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Home Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        onClick={() => router.push('/')}
        className="absolute top-6 right-6 bg-red-500 hover:bg-red-600 text-white font-bold p-4 rounded-full shadow-xl z-10"
      >
        🏠
      </motion.button>
    </main>
  );
}
