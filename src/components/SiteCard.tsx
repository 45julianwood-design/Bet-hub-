/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, Heart, ExternalLink, ShieldCheck } from 'lucide-react';
import { BettingSite } from '../data/betting_sites';
import { useStore } from '../store/useStore';
import { LogoImage } from './LogoImage';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SiteCardProps {
  site: BettingSite;
  isGhanaian: boolean;
}

export const SiteCard: React.FC<SiteCardProps> = ({ site, isGhanaian }) => {
  const { favorites, toggleFavorite, setSelectedSiteId } = useStore();
  const isFavorite = favorites.includes(site.id);
  
  const isGhanaLicensed = site.licenses.some(l => l.authority === "Gaming Commission of Ghana");
  const shouldHighlight = isGhanaian && isGhanaLicensed;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-700 transition-colors cursor-pointer",
        shouldHighlight && "ring-2 ring-emerald-500/50 border-emerald-500/50"
      )}
      onClick={() => setSelectedSiteId(site.id)}
    >
      <div className="p-4 flex gap-4">
        <LogoImage 
          src={site.logo_url} 
          alt={site.name} 
          className="w-16 h-16 rounded-lg flex-shrink-0"
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-white truncate">{site.name}</h3>
            <div className="flex items-center gap-1 text-yellow-500 text-sm font-medium">
              <Star className="w-4 h-4 fill-current" />
              {site.rating}
            </div>
          </div>
          
          <p className="text-zinc-400 text-xs line-clamp-2 mt-1">
            {site.description}
          </p>
          
          <div className="flex flex-wrap gap-2 mt-3">
            {isGhanaLicensed && (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3 h-3" />
                GGC Licensed
              </span>
            )}
            {site.categories.slice(0, 2).map(cat => (
              <span key={cat} className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 text-[10px] font-medium">
                {cat}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      <div className="px-4 py-3 bg-zinc-950/50 border-t border-zinc-800 flex items-center justify-between">
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(site.id);
          }}
          className={cn(
            "p-2 rounded-lg transition-colors",
            isFavorite ? "text-rose-500 bg-rose-500/10" : "text-zinc-500 hover:bg-zinc-800"
          )}
        >
          <Heart className={cn("w-5 h-5", isFavorite && "fill-current")} />
        </button>
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            window.open(site.website_url, '_blank');
          }}
          className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-bold rounded-lg transition-colors"
        >
          Visit Site
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};
