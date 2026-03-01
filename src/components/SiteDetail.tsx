/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Star, Heart, ExternalLink, ShieldCheck, CreditCard, Globe, Tag } from 'lucide-react';
import { useStore } from '../store/useStore';
import { SEEDED_BETTING_SITES } from '../data/betting_sites';
import { LogoImage } from './LogoImage';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SiteDetail: React.FC = () => {
  const { selectedSiteId, setSelectedSiteId, favorites, toggleFavorite } = useStore();
  
  const site = SEEDED_BETTING_SITES.find(s => s.id === selectedSiteId);
  if (!site) return null;

  const isFavorite = favorites.includes(site.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: '100%' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '100%' }}
      className="fixed inset-0 bg-zinc-950 z-50 flex flex-col"
    >
      <div className="p-4 flex items-center justify-between border-b border-zinc-800">
        <button 
          onClick={() => setSelectedSiteId(null)}
          className="p-2 rounded-full hover:bg-zinc-900 text-zinc-400"
        >
          <X className="w-6 h-6" />
        </button>
        <h2 className="font-bold text-white">Site Details</h2>
        <button 
          onClick={() => toggleFavorite(site.id)}
          className={cn(
            "p-2 rounded-full transition-colors",
            isFavorite ? "text-rose-500 bg-rose-500/10" : "text-zinc-400 hover:bg-zinc-900"
          )}
        >
          <Heart className={cn("w-6 h-6", isFavorite && "fill-current")} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-6 space-y-8">
          {/* Header Section */}
          <div className="flex gap-6 items-start">
            <LogoImage 
              src={site.logo_url} 
              alt={site.name} 
              className="w-24 h-24 rounded-2xl border border-zinc-800"
            />
            <div className="flex-1 space-y-2">
              <h1 className="text-3xl font-bold text-white">{site.name}</h1>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-yellow-500 font-bold">
                  <Star className="w-5 h-5 fill-current" />
                  {site.rating}
                </div>
                <span className="text-zinc-600">|</span>
                <span className="text-zinc-400 text-sm">Official Directory</span>
              </div>
            </div>
          </div>

          {/* Bonus Info */}
          {site.bonus_info && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex items-start gap-3">
              <Tag className="w-5 h-5 text-emerald-500 mt-0.5" />
              <div>
                <p className="text-emerald-500 font-bold text-sm uppercase tracking-wider">Welcome Offer</p>
                <p className="text-white font-medium">{site.bonus_info}</p>
              </div>
            </div>
          )}

          {/* Description */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-wider">About</h3>
            <p className="text-zinc-300 leading-relaxed">{site.description}</p>
          </div>

          {/* Licenses */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Licensing</h3>
            <div className="grid gap-3">
              {site.licenses.map((license, idx) => (
                <div key={idx} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-500" />
                    <div>
                      <p className="text-white font-medium">{license.authority}</p>
                      <p className="text-zinc-500 text-xs">Expires: {license.expiry}</p>
                    </div>
                  </div>
                  <span className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-500 text-[10px] font-bold">ACTIVE</span>
                </div>
              ))}
            </div>
          </div>

          {/* Categories & Payments */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
                <Globe className="w-4 h-4" /> Categories
              </h3>
              <div className="flex flex-wrap gap-2">
                {site.categories.map(cat => (
                  <span key={cat} className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs">
                    {cat}
                  </span>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
                <CreditCard className="w-4 h-4" /> Payments
              </h3>
              <div className="flex flex-wrap gap-2">
                {site.payment_methods.map(pay => (
                  <span key={pay} className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs">
                    {pay}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Approved Countries */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Approved Regions</h3>
            <div className="flex flex-wrap gap-2">
              {site.approved_countries.map(country => (
                <span key={country} className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs">
                  {country}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-zinc-800 bg-zinc-950">
        <button
          onClick={() => window.open(site.website_url, '_blank')}
          className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors"
        >
          Open Official Website
          <ExternalLink className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
};
