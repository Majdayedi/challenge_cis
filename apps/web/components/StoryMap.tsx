'use client';

import { motion } from 'framer-motion';
import { Story, StoryNode } from '@storybook-3d/models';

interface StoryMapProps {
  story: Story;
  currentNodeId: string;
  visitedNodes: string[];
}

export default function StoryMap({ story, currentNodeId, visitedNodes }: StoryMapProps) {
  // Create a visual tree structure of the story
  const getNodePosition = (nodeId: string): { x: number; y: number } => {
    // Map node positions for visualization
    const positions: Record<string, { x: number; y: number }> = {
      start: { x: 50, y: 10 },
      elder: { x: 25, y: 35 },
      test: { x: 50, y: 35 },
      hide: { x: 75, y: 35 },
      justice: { x: 15, y: 60 },
      consent: { x: 35, y: 60 },
      amends: { x: 55, y: 60 },
      secret: { x: 65, y: 60 },
      reveal: { x: 75, y: 60 },
      destroy: { x: 85, y: 60 },
    };
    return positions[nodeId] || { x: 50, y: 50 };
  };

  // Get connections between nodes
  const getConnections = () => {
    const connections: Array<{ from: string; to: string }> = [];
    story.nodes.forEach((node) => {
      node.choices.forEach((choice) => {
        connections.push({ from: node.id, to: choice.leadsTo });
      });
    });
    return connections;
  };

  const connections = getConnections();
  const isNodeVisited = (nodeId: string) => visitedNodes.includes(nodeId);
  const isCurrentNode = (nodeId: string) => nodeId === currentNodeId;

  return (
    <div className="relative w-full h-64 bg-gradient-to-b from-purple-900/50 to-blue-900/50 rounded-2xl border-4 border-cyan-400 overflow-hidden">
      {/* Title */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-20">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-yellow-400 px-6 py-2 rounded-full shadow-lg"
        >
          <h3 className="text-xl font-black text-purple-900">📍 YOUR JOURNEY</h3>
        </motion.div>
      </div>

      {/* SVG for connections */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
        {connections.map(({ from, to }, idx) => {
          const fromPos = getNodePosition(from);
          const toPos = getNodePosition(to);
          const isActive = isNodeVisited(from) || isCurrentNode(from);
          
          return (
            <motion.line
              key={`${from}-${to}-${idx}`}
              x1={`${fromPos.x}%`}
              y1={`${fromPos.y}%`}
              x2={`${toPos.x}%`}
              y2={`${toPos.y}%`}
              stroke={isActive ? '#06b6d4' : '#4b5563'}
              strokeWidth={isActive ? 3 : 2}
              strokeDasharray={isActive ? '0' : '5,5'}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: isActive ? 1 : 0.3 }}
              transition={{ duration: 1 }}
            />
          );
        })}
      </svg>

      {/* Story nodes */}
      {story.nodes.map((node) => {
        const pos = getNodePosition(node.id);
        const visited = isNodeVisited(node.id);
        const current = isCurrentNode(node.id);
        
        return (
          <motion.div
            key={node.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${pos.x}%`, top: `${pos.y}%`, zIndex: 10 }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: current ? [1, 1.2, 1] : visited ? 1 : 0.7,
              opacity: visited || current ? 1 : 0.5,
            }}
            transition={{ 
              duration: current ? 0.8 : 0.5,
              repeat: current ? Infinity : 0,
              repeatDelay: 1,
            }}
          >
            {/* Node circle */}
            <div
              className={`
                w-12 h-12 rounded-full flex items-center justify-center
                border-4 shadow-xl relative
                ${current 
                  ? 'bg-yellow-400 border-yellow-200 animate-pulse' 
                  : visited 
                    ? 'bg-green-500 border-green-300' 
                    : 'bg-gray-600 border-gray-500'
                }
              `}
            >
              <span className="text-2xl">
                {current ? '📍' : visited ? '✅' : node.ending ? '🏆' : '🔒'}
              </span>
            </div>

            {/* Node label (only for current and visited) */}
            {(current || visited) && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
              >
                <div className="bg-white/90 px-3 py-1 rounded-full shadow-lg">
                  <p className="text-xs font-bold text-gray-800 text-center">
                    {node.title.length > 20 ? node.title.slice(0, 17) + '...' : node.title}
                  </p>
                </div>
              </motion.div>
            )}

            {/* Sparkle effect for current node */}
            {current && (
              <>
                <motion.div
                  className="absolute inset-0 rounded-full bg-yellow-400"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.div
                  className="absolute top-0 right-0"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                >
                  <span className="text-2xl">✨</span>
                </motion.div>
              </>
            )}
          </motion.div>
        );
      })}

      {/* Legend */}
      <div className="absolute bottom-3 left-3 flex gap-4 text-white text-xs font-bold z-20">
        <div className="flex items-center gap-2 bg-black/30 px-3 py-1 rounded-full">
          <span className="text-lg">📍</span> You Are Here
        </div>
        <div className="flex items-center gap-2 bg-black/30 px-3 py-1 rounded-full">
          <span className="text-lg">✅</span> Visited
        </div>
        <div className="flex items-center gap-2 bg-black/30 px-3 py-1 rounded-full">
          <span className="text-lg">🔒</span> Locked
        </div>
      </div>
    </div>
  );
}
