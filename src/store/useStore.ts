/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FilterState {
  categories: string[];
  paymentMethods: string[];
  countries: string[];
}

interface AppState {
  isAgeVerified: boolean;
  favorites: string[];
  searchQuery: string;
  filters: FilterState;
  isGhanaian: boolean;
  selectedSiteId: string | null;
  
  // Actions
  setAgeVerified: (verified: boolean) => void;
  toggleFavorite: (siteId: string) => void;
  setSearchQuery: (query: string) => void;
  setFilters: (filters: Partial<FilterState>) => void;
  setIsGhanaian: (isGhanaian: boolean) => void;
  setSelectedSiteId: (id: string | null) => void;
  resetFilters: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      isAgeVerified: false,
      favorites: [],
      searchQuery: '',
      filters: {
        categories: [],
        paymentMethods: [],
        countries: [],
      },
      isGhanaian: false,
      selectedSiteId: null,

      setAgeVerified: (verified) => set({ isAgeVerified: verified }),
      
      toggleFavorite: (siteId) => set((state) => ({
        favorites: state.favorites.includes(siteId)
          ? state.favorites.filter((id) => id !== siteId)
          : [...state.favorites, siteId],
      })),

      setSearchQuery: (query) => set({ searchQuery: query }),

      setFilters: (newFilters) => set((state) => ({
        filters: { ...state.filters, ...newFilters },
      })),

      setIsGhanaian: (isGhanaian) => set({ isGhanaian }),

      setSelectedSiteId: (id) => set({ selectedSiteId: id }),

      resetFilters: () => set({
        filters: {
          categories: [],
          paymentMethods: [],
          countries: [],
        },
        searchQuery: '',
      }),
    }),
    {
      name: 'bethub-storage',
      partialize: (state) => ({
        isAgeVerified: state.isAgeVerified,
        favorites: state.favorites,
      }),
    }
  )
);
