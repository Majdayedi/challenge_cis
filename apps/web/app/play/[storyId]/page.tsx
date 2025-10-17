'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Story, StoryNode, StatKey } from '@storybook-3d/models';
import { getNode, applyEffects, initializeStats } from '@storybook-3d/engine';
import Link from 'next/link';

interface PlayPageProps {
  params: {
    storyId: string;
  };
}

export default function PlayPage({ params }: PlayPageProps) {
  const [story, setStory] = useState<Story | null>(null);
  const [currentNode, setCurrentNode] = useState<StoryNode | null>(null);
  const [stats, setStats] = useState<Record<StatKey, number>>({
    courage: 1,
    logic: 1,
    kindness: 1,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/stories/${params.storyId}`)
      .then((r) => r.json())
      .then((s: Story) => {
        setStory(s);
        const startNode = getNode(s, s.startNodeId);
        setCurrentNode(startNode || null);
        setStats(initializeStats(s));
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load story:', err);
        setLoading(false);
      });
  }, [params.storyId]);

  const handleChoice = (leadsTo: string, effects?: Partial<Record<StatKey, number>>) => {
    if (!story) return;

    // Apply stat effects
    setStats((prev) => applyEffects(prev, effects));

    // Move to next node
    const nextNode = getNode(story, leadsTo);
    setCurrentNode(nextNode || null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-2xl font-bold text-gray-700"
        >
          Loading story...
        </motion.div>
      </div>
    );
  }

  if (!story || !currentNode) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-100 to-orange-100">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-red-600 mb-4">Story not found</h1>
          <Link href="/" className="btn-primary">
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8 flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800">{story.title}</h1>
            <p className="text-gray-600 mt-1">{story.synopsis}</p>
          </div>
          <Link href="/" className="btn-secondary text-sm">
            🏠 Home
          </Link>
        </motion.div>

        {/* Stats Display */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6 flex gap-4 flex-wrap"
        >
          {Object.entries(stats).map(([key, value]) => (
            <div
              key={key}
              className="bg-white/80 backdrop-blur-md rounded-lg px-4 py-2 shadow-md"
            >
              <span className="font-semibold capitalize">{key}: </span>
              <span className="text-blue-600 font-bold">{value}</span>
            </div>
          ))}
        </motion.div>

        {/* Story Node */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentNode.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="bg-white/90 backdrop-blur-md rounded-2xl p-8 shadow-2xl"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
              {currentNode.title}
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">{currentNode.text}</p>

            {/* Ending */}
            {currentNode.ending ? (
              <div className="space-y-4">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="text-center py-6"
                >
                  <p className="text-4xl mb-4">🎉</p>
                  <p className="text-xl font-semibold text-purple-600">The End!</p>
                </motion.div>
                <Link href="/" className="btn-primary w-full block text-center">
                  Play Again
                </Link>
              </div>
            ) : (
              /* Choices */
              <div className="space-y-3">
                {currentNode.choices.map((choice, idx) => (
                  <motion.button
                    key={choice.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleChoice(choice.leadsTo, choice.effects)}
                    className="btn-primary w-full text-left flex items-start gap-3"
                  >
                    <span className="text-2xl">→</span>
                    <span className="flex-1">{choice.label}</span>
                  </motion.button>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
