'use client';

import { motion } from 'framer-motion';
import { Story } from '@storybook-3d/models';

interface LevelMapProps {
  story: Story;
  currentNodeId: string;
  visitedNodes: string[];
}

export default function LevelMap({ story, currentNodeId, visitedNodes }: LevelMapProps) {
  // Define level positions and metadata
  const levels = [
    { id: 'start', number: 1, x: 15, y: 75, emoji: '🌟', title: 'Discovery', color: '#fbbf24' },
    { id: 'elder', number: 2, x: 30, y: 60, emoji: '👴', title: 'Elder', color: '#60a5fa' },
    { id: 'test', number: 3, x: 45, y: 50, emoji: '🔮', title: 'Test', color: '#a78bfa' },
    { id: 'hide', number: 4, x: 60, y: 60, emoji: '🤫', title: 'Hide', color: '#fb923c' },
    { id: 'justice', number: 5, x: 75, y: 45, emoji: '⚖️', title: 'Justice', color: '#34d399' },
    { id: 'consent', number: 6, x: 25, y: 35, emoji: '🤝', title: 'Consent', color: '#22d3ee' },
    { id: 'amends', number: 7, x: 50, y: 30, emoji: '💚', title: 'Amends', color: '#86efac' },
    { id: 'secret', number: 8, x: 70, y: 25, emoji: '🔒', title: 'Secret', color: '#cbd5e1' },
    { id: 'reveal', number: 9, x: 40, y: 15, emoji: '✨', title: 'Reveal', color: '#fde047' },
    { id: 'destroy', number: 10, x: 85, y: 30, emoji: '💥', title: 'Destroy', color: '#f87171' },
  ];

  const getLevelData = (nodeId: string) => levels.find(l => l.id === nodeId);
  const isVisited = (nodeId: string) => visitedNodes.includes(nodeId);
  const isCurrent = (nodeId: string) => nodeId === currentNodeId;

  // Get connections
  const connections: Array<{ from: string; to: string }> = [];
  story.nodes.forEach((node) => {
    node.choices.forEach((choice) => {
      connections.push({ from: node.id, to: choice.leadsTo });
    });
  });

  const currentLevel = getLevelData(currentNodeId);
  const visitedCount = visitedNodes.length;

  return (
    <div className="relative w-full h-96 rounded-3xl overflow-hidden border-8 border-amber-400 shadow-2xl">
      {/* Background with paper/parchment texture */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-50 to-amber-100">
        {/* Mountains illustration */}
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon points="0,60 20,30 40,50 60,20 80,45 100,35 100,100 0,100" fill="#d97706" opacity="0.3" />
          <polygon points="10,70 30,45 50,60 70,40 90,55 100,100 0,100" fill="#92400e" opacity="0.2" />
        </svg>

        {/* Decorative castle/village in background */}
        <div className="absolute bottom-20 left-1/4 opacity-30">
          <div className="text-6xl">🏰</div>
        </div>
        <div className="absolute bottom-16 right-1/4 opacity-30">
          <div className="text-4xl">🏡</div>
        </div>
      </div>

      {/* Title Banner */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="absolute top-6 left-1/2 transform -translate-x-1/2 z-30"
      >
        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 px-8 py-3 rounded-full shadow-xl border-4 border-white">
          <h3 className="text-2xl font-black text-white drop-shadow-lg flex items-center gap-3">
            🗺️ YOUR JOURNEY MAP
          </h3>
        </div>
      </motion.div>

      {/* Progress indicator */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border-4 border-cyan-400 z-30"
      >
        <p className="text-lg font-black text-gray-800">
          Level {currentLevel?.number || 1} / {levels.length}
        </p>
      </motion.div>

      {/* SVG for paths */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 10 }}>
        <defs>
          {/* Dotted path for locked connections */}
          <pattern id="dottedPath" patternUnits="userSpaceOnUse" width="10" height="10">
            <circle cx="5" cy="5" r="2" fill="#9ca3af" />
          </pattern>
        </defs>
        
        {connections.map(({ from, to }, idx) => {
          const fromLevel = getLevelData(from);
          const toLevel = getLevelData(to);
          if (!fromLevel || !toLevel) return null;

          const isPathActive = isVisited(from);
          
          return (
            <motion.line
              key={`${from}-${to}-${idx}`}
              x1={`${fromLevel.x}%`}
              y1={`${fromLevel.y}%`}
              x2={`${toLevel.x}%`}
              y2={`${toLevel.y}%`}
              stroke={isPathActive ? '#06b6d4' : '#d1d5db'}
              strokeWidth={isPathActive ? 4 : 3}
              strokeDasharray={isPathActive ? '0' : '8,4'}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ 
                pathLength: isPathActive ? 1 : 0.5,
                opacity: 1 
              }}
              transition={{ duration: 1, delay: idx * 0.1 }}
            />
          );
        })}
      </svg>

      {/* Level nodes */}
      {levels.map((level, idx) => {
        const visited = isVisited(level.id);
        const current = isCurrent(level.id);
        const locked = !visited && !current;

        return (
          <motion.div
            key={level.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${level.x}%`, top: `${level.y}%`, zIndex: current ? 25 : 20 }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: current ? [1, 1.15, 1] : visited ? 1 : 0.85,
              opacity: 1,
            }}
            transition={{ 
              duration: current ? 0.6 : 0.5,
              delay: idx * 0.1,
              repeat: current ? Infinity : 0,
              repeatDelay: 1,
            }}
          >
            {/* Level badge */}
            <div
              className={`
                relative w-20 h-20 rounded-full flex flex-col items-center justify-center
                border-4 shadow-2xl cursor-pointer transform transition-all
                ${current 
                  ? 'bg-gradient-to-br from-yellow-400 to-orange-400 border-white scale-110 animate-pulse' 
                  : visited 
                    ? 'bg-gradient-to-br from-green-400 to-emerald-500 border-white hover:scale-110' 
                    : 'bg-gradient-to-br from-gray-400 to-gray-500 border-gray-300 opacity-60'
                }
              `}
              style={{
                backgroundColor: !locked && !current ? level.color : undefined,
              }}
            >
              {/* Level number */}
              <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white border-3 border-gray-800 flex items-center justify-center shadow-lg z-10">
                <span className="text-sm font-black text-gray-800">{level.number}</span>
              </div>

              {/* Emoji/Icon */}
              <span className="text-3xl filter drop-shadow-lg">
                {locked ? '🔒' : current ? '📍' : visited ? level.emoji : '❓'}
              </span>

              {/* Sparkles for current level */}
              {current && (
                <>
                  <motion.div
                    className="absolute -top-2 -left-2 text-2xl"
                    animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    ✨
                  </motion.div>
                  <motion.div
                    className="absolute -bottom-2 -right-2 text-2xl"
                    animate={{ rotate: -360, scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  >
                    ✨
                  </motion.div>
                </>
              )}

              {/* Checkmark for completed */}
              {visited && !current && (
                <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-green-500 border-3 border-white flex items-center justify-center">
                  <span className="text-sm">✓</span>
                </div>
              )}

              {/* Glow effect for current */}
              {current && (
                <motion.div
                  className="absolute inset-0 rounded-full bg-yellow-400"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              )}
            </div>

            {/* Level title (only show for visited or current) */}
            {(visited || current) && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="absolute top-full mt-3 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
              >
                <div className="bg-white/95 backdrop-blur-sm px-4 py-1 rounded-full shadow-lg border-2 border-gray-300">
                  <p className="text-xs font-bold text-gray-800">{level.title}</p>
                </div>
              </motion.div>
            )}
          </motion.div>
        );
      })}

      {/* Legend at bottom */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-4 z-30"
      >
        <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg border-2 border-gray-300">
          <span className="text-xs font-bold text-gray-700 flex items-center gap-2">
            <span className="text-lg">📍</span> Current
          </span>
        </div>
        <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg border-2 border-gray-300">
          <span className="text-xs font-bold text-gray-700 flex items-center gap-2">
            <span className="text-lg">✓</span> Completed
          </span>
        </div>
        <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg border-2 border-gray-300">
          <span className="text-xs font-bold text-gray-700 flex items-center gap-2">
            <span className="text-lg">🔒</span> Locked
          </span>
        </div>
      </motion.div>
    </div>
  );
}
