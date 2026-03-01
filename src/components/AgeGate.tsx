/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useStore } from '../store/useStore';
import { ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

export const AgeGate: React.FC = () => {
  const setAgeVerified = useStore((state) => state.setAgeVerified);

  const handleConfirm = () => {
    setAgeVerified(true);
  };

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50 p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl max-w-md w-full text-center space-y-6"
      >
        <div className="flex justify-center">
          <ShieldAlert className="w-16 h-16 text-emerald-500" />
        </div>
        
        <h1 className="text-2xl font-bold text-white">Age Verification</h1>
        
        <div className="space-y-4 text-zinc-400 text-sm leading-relaxed">
          <p>
            This app is an informational directory only. Gambling laws vary. 
            Verify legality in your jurisdiction. We do not promote or facilitate gambling.
          </p>
          <p className="font-bold text-emerald-500">18+ ONLY</p>
        </div>

        <button
          onClick={handleConfirm}
          className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-colors"
        >
          I AM 18+ AND I AGREE
        </button>
        
        <p className="text-xs text-zinc-500">
          By clicking, you confirm you are of legal gambling age in your region.
        </p>
      </motion.div>
    </div>
  );
};
