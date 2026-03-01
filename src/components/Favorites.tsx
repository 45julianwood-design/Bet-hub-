/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import { Heart } from 'lucide-react';
import { useStore } from '../store/useStore';
import { SEEDED_BETTING_SITES } from '../data/betting_sites';
import { SiteCard } from './SiteCard';

export const Favorites: React.FC = () => {
  const { favorites, isGhanaian } = useStore();
  
  const favoriteSites = useMemo(() => {
    return SEEDED_BETTING_SITES.filter(site => favorites.includes(site.id));
  }, [favorites]);

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 bg-zinc-950 sticky top-0 z-20 border-b border-zinc-800">
        <h1 className="text-xl font-bold text-white">Your Favorites</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-24">
        {favoriteSites.length > 0 ? (
          favoriteSites.map(site => (
            <SiteCard key={site.id} site={site} isGhanaian={isGhanaian} />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-zinc-500 space-y-4">
            <Heart className="w-12 h-12 opacity-20" />
            <p className="text-center">You haven't added any favorites yet.</p>
            <p className="text-xs text-zinc-600">Tap the heart icon on any site to save it here.</p>
          </div>
        )}
      </div>
    </div>
  );
};
