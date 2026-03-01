/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from './store/useStore';
import { AgeGate } from './components/AgeGate';
import { Discover } from './components/Discover';
import { Favorites } from './components/Favorites';
import { SiteDetail } from './components/SiteDetail';
import { Navigation } from './components/Navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ShieldCheck, Info } from 'lucide-react';

const AboutScreen = () => (
  <div className="flex flex-col h-full">
    <div className="p-4 bg-zinc-950 sticky top-0 z-20 border-b border-zinc-800">
      <h1 className="text-xl font-bold text-white">About BetHub</h1>
    </div>
    <div className="p-6 space-y-8 overflow-y-auto pb-24">
      <div className="space-y-4">
        <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center">
          <ShieldCheck className="w-10 h-10 text-emerald-500" />
        </div>
        <h2 className="text-2xl font-bold text-white">Official Directory</h2>
        <p className="text-zinc-400 leading-relaxed">
          BetHub Directory is a curated list of licensed and approved online betting platforms. 
          Our mission is to provide accurate, up-to-date information for users in Ghana and beyond.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Legal Disclaimer</h3>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-sm text-zinc-400 leading-relaxed">
          <p>
            This app is an informational directory only. Gambling laws vary by jurisdiction. 
            Always verify the legality of any platform in your region before participating. 
            We do not promote, facilitate, or process any gambling transactions.
          </p>
          <p className="mt-4 font-bold text-emerald-500">Responsible Gambling: 18+ Only.</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Data Source</h3>
        <p className="text-zinc-400 text-sm">
          Information is sourced from official regulatory bodies including the 
          <span className="text-white font-medium"> Gaming Commission of Ghana</span>.
        </p>
      </div>

      <div className="pt-8 text-center">
        <p className="text-zinc-600 text-xs">Version 1.0.0 (2026 Edition)</p>
      </div>
    </div>
  </div>
);

export default function App() {
  const { isAgeVerified, selectedSiteId } = useStore();
  const [activeTab, setActiveTab] = useState<'discover' | 'favorites' | 'about'>('discover');

  if (!isAgeVerified) {
    return <AgeGate />;
  }

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-emerald-500/30">
      <div className="max-w-md mx-auto h-screen relative bg-zinc-950 overflow-hidden flex flex-col shadow-2xl">
        
        <main className="flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            {activeTab === 'discover' && (
              <motion.div
                key="discover"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="h-full"
              >
                <Discover />
              </motion.div>
            )}
            {activeTab === 'favorites' && (
              <motion.div
                key="favorites"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="h-full"
              >
                <Favorites />
              </motion.div>
            )}
            {activeTab === 'about' && (
              <motion.div
                key="about"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="h-full"
              >
                <AboutScreen />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

        <AnimatePresence>
          {selectedSiteId && <SiteDetail />}
        </AnimatePresence>
      </div>
    </div>
  );
}
