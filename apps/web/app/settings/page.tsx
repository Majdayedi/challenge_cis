'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/90 backdrop-blur-md rounded-2xl p-8 shadow-2xl"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-6">⚙️ Settings</h1>

          <div className="space-y-6">
            <div className="border-b pb-4">
              <h2 className="text-xl font-semibold mb-2">Audio</h2>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-6 h-6" defaultChecked />
                <span>Enable sound effects</span>
              </label>
            </div>

            <div className="border-b pb-4">
              <h2 className="text-xl font-semibold mb-2">Accessibility</h2>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-6 h-6" />
                <span>Reduce motion effects</span>
              </label>
            </div>

            <div className="border-b pb-4">
              <h2 className="text-xl font-semibold mb-2">Theme</h2>
              <select className="w-full p-3 border-2 border-gray-300 rounded-lg">
                <option>Bright & Colorful (Default)</option>
                <option>Soft Pastels</option>
                <option>High Contrast</option>
              </select>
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
