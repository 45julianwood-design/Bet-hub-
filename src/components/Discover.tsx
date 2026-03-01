/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { Search, Filter, X, MapPin } from 'lucide-react';
import { useStore } from '../store/useStore';
import { SEEDED_BETTING_SITES } from '../data/betting_sites';
import { SiteCard } from './SiteCard';
import { motion, AnimatePresence } from 'motion/react';

export const Discover: React.FC = () => {
  const { 
    searchQuery, setSearchQuery, 
    filters, setFilters, 
    isGhanaian, setIsGhanaian,
    resetFilters 
  } = useStore();
  
  const [showFilters, setShowFilters] = useState(false);

  const categories = useMemo(() => Array.from(new Set(SEEDED_BETTING_SITES.flatMap(s => s.categories))), []);
  const paymentMethods = useMemo(() => Array.from(new Set(SEEDED_BETTING_SITES.flatMap(s => s.payment_methods))), []);

  const filteredSites = useMemo(() => {
    return SEEDED_BETTING_SITES.filter(site => {
      const matchesSearch = 
        site.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        site.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        site.categories.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesCategory = filters.categories.length === 0 || 
        filters.categories.some(c => site.categories.includes(c));
        
      const matchesPayment = filters.paymentMethods.length === 0 ||
        filters.paymentMethods.some(p => site.payment_methods.includes(p));
        
      return matchesSearch && matchesCategory && matchesPayment;
    }).sort((a, b) => {
      // Prioritize Ghana licensed sites if user is in Ghana
      if (isGhanaian) {
        const aLicensed = a.licenses.some(l => l.authority === "Gaming Commission of Ghana");
        const bLicensed = b.licenses.some(l => l.authority === "Gaming Commission of Ghana");
        if (aLicensed && !bLicensed) return -1;
        if (!aLicensed && bLicensed) return 1;
      }
      return b.rating - a.rating;
    });
  }, [searchQuery, filters, isGhanaian]);

  const toggleCategory = (cat: string) => {
    const newCats = filters.categories.includes(cat)
      ? filters.categories.filter(c => c !== cat)
      : [...filters.categories, cat];
    setFilters({ categories: newCats });
  };

  const togglePayment = (pay: string) => {
    const newPay = filters.paymentMethods.includes(pay)
      ? filters.paymentMethods.filter(p => p !== pay)
      : [...filters.paymentMethods, pay];
    setFilters({ paymentMethods: newPay });
  };

  const detectLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        // In a real app, we'd use a reverse geocoding API or IP-based check
        // For this demo, we'll simulate detecting Ghana
        setIsGhanaian(true);
      });
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 space-y-4 bg-zinc-950 sticky top-0 z-20 border-b border-zinc-800">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-white">BetHub Directory</h1>
          <button 
            onClick={detectLocation}
            className={`flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-full transition-colors ${
              isGhanaian ? 'bg-emerald-500/10 text-emerald-500' : 'bg-zinc-800 text-zinc-400'
            }`}
          >
            <MapPin className="w-3 h-3" />
            {isGhanaian ? 'Ghana Detected' : 'Detect Location'}
          </button>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              type="text"
              placeholder="Search sites, categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2.5 rounded-xl border transition-colors ${
              showFilters || filters.categories.length > 0 || filters.paymentMethods.length > 0
                ? 'bg-emerald-600 border-emerald-500 text-white' 
                : 'bg-zinc-900 border-zinc-800 text-zinc-400'
            }`}
          >
            <Filter className="w-5 h-5" />
          </button>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-2 pb-4 space-y-4 border-t border-zinc-800 mt-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Filters</h3>
                  <button onClick={resetFilters} className="text-xs text-emerald-500 font-bold">Reset All</button>
                </div>
                
                <div className="space-y-2">
                  <p className="text-xs font-medium text-zinc-400">Categories</p>
                  <div className="flex flex-wrap gap-2">
                    {categories.map(cat => (
                      <button
                        key={cat}
                        onClick={() => toggleCategory(cat)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          filters.categories.includes(cat)
                            ? 'bg-emerald-500 text-white'
                            : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-medium text-zinc-400">Payment Methods</p>
                  <div className="flex flex-wrap gap-2">
                    {paymentMethods.map(pay => (
                      <button
                        key={pay}
                        onClick={() => togglePayment(pay)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          filters.paymentMethods.includes(pay)
                            ? 'bg-emerald-500 text-white'
                            : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                        }`}
                      >
                        {pay}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-24">
        {filteredSites.length > 0 ? (
          filteredSites.map(site => (
            <SiteCard key={site.id} site={site} isGhanaian={isGhanaian} />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-zinc-500 space-y-4">
            <Search className="w-12 h-12 opacity-20" />
            <p>No sites found matching your criteria.</p>
            <button onClick={resetFilters} className="text-emerald-500 font-bold">Clear all filters</button>
          </div>
        )}
      </div>
    </div>
  );
};
