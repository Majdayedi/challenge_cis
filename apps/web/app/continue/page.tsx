'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function ContinuePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 to-blue-900 flex items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 max-w-2xl text-center"
      >
        <h1 className="text-5xl font-black text-white mb-6">💾 Continue Journey</h1>
        <p className="text-2xl text-cyan-300 mb-8">
          Save/Load system coming soon!
        </p>
        <p className="text-xl text-white/80 mb-8">
          Your progress will be automatically saved using localStorage in the next update.
        </p>
        <button
          onClick={() => router.push('/')}
          className="btn-primary text-2xl px-12 py-4"
        >
          🏠 Back to Menu
        </button>
      </motion.div>
    </div>
  );
}
