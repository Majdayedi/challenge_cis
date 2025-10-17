'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function CreditsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/90 backdrop-blur-md rounded-2xl p-8 shadow-2xl"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">✨ Credits</h1>

          <div className="space-y-6 text-center">
            <div>
              <h2 className="text-2xl font-semibold text-purple-600 mb-2">Storybook Isles</h2>
              <p className="text-gray-600">
                A whimsical 3D storytelling adventure for curious minds
              </p>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-xl font-semibold mb-4">Built With</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-bold">Frontend</p>
                  <p className="text-gray-600">Next.js, React, TypeScript</p>
                  <p className="text-gray-600">Three.js, React Three Fiber</p>
                  <p className="text-gray-600">Framer Motion, Tailwind CSS</p>
                </div>
                <div>
                  <p className="font-bold">Backend</p>
                  <p className="text-gray-600">Nest.js, TypeScript</p>
                  <p className="text-gray-600">Swagger API Docs</p>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-xl font-semibold mb-2">Special Thanks</h3>
              <p className="text-gray-600">
                To all the dreamers, storytellers, and adventurers who inspire us to create
                magical experiences! 🌟
              </p>
            </div>
          </div>

          <div className="mt-8">
            <Link href="/" className="btn-primary w-full block text-center">
              🏠 Back to Home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
