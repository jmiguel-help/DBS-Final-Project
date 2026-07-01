import React, { useState, useMemo } from 'react';
import { CURATED_PRODUCTS } from '../data';
import { Product, ScreenType } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Sliders, ShieldAlert, CheckCircle, ArrowRight, ShoppingBag, Filter, Check, SlidersHorizontal } from 'lucide-react';

interface GalleryScreenProps {
  setScreen: (screen: ScreenType) => void;
  userHasScanned: boolean;
  onAddToBag: (product: Product) => void;
  addedProductIds: string[];
}

export default function GalleryScreen({ setScreen, userHasScanned, onAddToBag, addedProductIds }: GalleryScreenProps) {
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'match' | 'priceAsc' | 'priceDesc'>('match');

  const luxuryBrands = ['All', 'Alexander McQueen', 'Saint Laurent', 'The Row', 'Amina Muaddi', 'Khaite'];

  // Sorting and filtering
  const sortedAndFilteredProducts = useMemo(() => {
    // Filter
    let items = CURATED_PRODUCTS.filter((p) => {
      return selectedBrand === 'All' || p.brand === selectedBrand;
    });

    // Sort
    if (sortBy === 'match') {
      items.sort((a, b) => b.matchScore - a.matchScore);
    } else if (sortBy === 'priceAsc' || sortBy === 'priceDesc') {
      // Helper to parse price string like "$2,890" -> 2890
      const getNumPrice = (pStr: string) => Number(pStr.replace(/[^0-9]/g, ''));
      items.sort((a, b) => {
        const pA = getNumPrice(a.price);
        const pB = getNumPrice(b.price);
        return sortBy === 'priceAsc' ? pA - pB : pB - pA;
      });
    }

    return items;
  }, [selectedBrand, sortBy]);

  return (
    <div id="gallery-screen-root" className="min-h-screen bg-transparent">
      
      {/* Header Area */}
      <div className="border-b border-stone-200 bg-white/80 py-12 px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="font-mono text-[9px] tracking-[0.25em] text-stone-500 uppercase font-semibold">
              Module 03 — Digital Atelier
            </span>
            <h1 className="font-serif text-3xl font-light text-stone-950 uppercase mt-1">
              Curated For You
            </h1>
            <p className="text-stone-600 font-sans text-xs mt-2 max-w-xl leading-relaxed">
              Luxury acquisitions optimized for your structural and proportional body parameters. Scan coordinates are cross-referenced continuously.
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <span className="font-mono text-[9px] text-stone-500 uppercase tracking-wider font-semibold">Sort by:</span>
            <select
              id="gallery-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-white border border-stone-200 px-3 py-1.5 text-xs text-stone-700 font-sans outline-none focus:border-stone-400 cursor-pointer font-medium shadow-xs"
            >
              <option value="match">Highest Match Score</option>
              <option value="priceDesc">Price: High to Low</option>
              <option value="priceAsc">Price: Low to High</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT COLUMN: Scan Sync status and retail filters */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Scan Status Guardbox */}
            <div className={`border p-6 space-y-4 shadow-xs ${
              userHasScanned 
                ? 'border-emerald-100 bg-emerald-50/70' 
                : 'border-amber-100 bg-amber-50/70'
            }`}>
              <div className="flex items-center space-x-2.5">
                {userHasScanned ? (
                  <>
                    <CheckCircle className="h-4.5 w-4.5 text-emerald-600" />
                    <span className="font-mono text-[9px] tracking-wider text-emerald-700 font-bold uppercase">Landmark Active</span>
                  </>
                ) : (
                  <>
                    <ShieldAlert className="h-4.5 w-4.5 text-amber-600" />
                    <span className="font-mono text-[9px] tracking-wider text-amber-700 font-bold uppercase">Awaiting Scan Coordinates</span>
                  </>
                )}
              </div>

              {userHasScanned ? (
                <div className="space-y-3 font-sans">
                  <p className="text-xs text-stone-800 leading-normal">
                    Sync loaded: <span className="text-stone-950 font-semibold">Athletic Inverted Triangle</span>
                  </p>
                  <p className="text-[11px] text-stone-600 leading-relaxed">
                    Sizing calculations are optimized to balance your broader biacromial shoulders and structural drape ratio.
                  </p>
                </div>
              ) : (
                <div className="space-y-3 font-sans">
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Personalized match scores are currently using standard model default sizes. Run the telemetry scanner to sync your biometric blueprint.
                  </p>
                  <button
                    id="btn-sidebar-scan"
                    onClick={() => setScreen('scanner')}
                    className="w-full flex items-center justify-center space-x-2 rounded-none bg-stone-950 py-2.5 text-[10px] font-bold tracking-widest text-white uppercase transition-all hover:bg-stone-850"
                  >
                    <span>Run Scanner</span>
                    <ArrowRight className="h-3.5 w-3.5 text-white" />
                  </button>
                </div>
              )}
            </div>

            {/* Brands sidebar selectors */}
            <div className="border border-stone-200 bg-white p-6 space-y-5 shadow-sm">
              <div className="flex items-center space-x-2 border-b border-stone-100 pb-3">
                <Sliders className="h-4 w-4 text-stone-900" />
                <span className="font-display text-xs font-semibold tracking-wider text-stone-950 uppercase">Retail Partners</span>
              </div>
              
              <div className="flex flex-col space-y-2.5 font-sans text-xs">
                {luxuryBrands.map((brand) => (
                  <button
                    key={brand}
                    id={`gallery-filter-brand-${brand.replace(/\s+/g, '-').toLowerCase()}`}
                    onClick={() => setSelectedBrand(brand)}
                    className={`text-left transition-colors duration-200 ${
                      selectedBrand === brand 
                        ? 'text-stone-950 font-semibold border-l-2 border-stone-950 pl-2' 
                        : 'text-stone-500 hover:text-stone-950 pl-2'
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Bento-style curations grid */}
          <div className="lg:col-span-9">
            
            {sortedAndFilteredProducts.length === 0 ? (
              <div className="border border-stone-200 bg-white p-16 text-center space-y-4 shadow-sm">
                <p className="text-stone-700 font-serif text-lg">No matching products found.</p>
                <p className="text-stone-500 font-sans text-xs max-w-sm mx-auto">
                  Try widening your brand coordinates selection to include all luxury partners.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <AnimatePresence mode="popLayout">
                  {sortedAndFilteredProducts.map((prod, idx) => {
                    const isAdded = addedProductIds.includes(prod.id);
                    return (
                      <motion.div
                        key={prod.id}
                        id={`product-card-${prod.id}`}
                        className="group border border-stone-200 bg-white flex flex-col justify-between hover:shadow-lg transition-all duration-300"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.2) }}
                      >
                        {/* Image wrapper */}
                        <div className="relative aspect-[4/5] overflow-hidden bg-stone-100 border-b border-stone-200">
                          <img 
                            id={`product-img-${prod.id}`}
                            src={prod.imageUrl} 
                            alt={prod.name} 
                            className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                          
                          {/* Match Score Badge (Screen 6 badge style) */}
                          <div className="absolute top-4 left-4 bg-emerald-600/90 backdrop-blur-md border border-emerald-500 px-2.5 py-1 flex items-center space-x-1.5 rounded-none shadow-sm">
                            <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                            <span className="font-mono text-[9px] font-bold text-white uppercase tracking-widest">
                              {prod.matchScore}% Match
                            </span>
                          </div>

                          {/* Top Tag category */}
                          <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md border border-stone-200 px-2.5 py-1 rounded-none font-mono text-[8px] text-stone-600 font-semibold uppercase shadow-xs">
                            {prod.tags[0]}
                          </div>
                        </div>

                        {/* Content & interactive workflow */}
                        <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[9px] tracking-wider text-stone-500 uppercase font-bold">
                                {prod.brand}
                              </span>
                              <span className="font-serif text-sm text-stone-900 font-semibold">
                                {prod.price}
                              </span>
                            </div>
                            
                            <h3 className="font-serif text-lg text-stone-950 font-normal group-hover:text-stone-700 transition-colors">
                              {prod.name}
                            </h3>
                            
                            {/* Proportions/Structural analysis bullet (Screen 6 explanation) */}
                            <p className="text-stone-600 font-sans text-xs leading-relaxed pt-2 border-t border-stone-100">
                              <span className="font-mono text-[8px] tracking-wider text-stone-500 uppercase font-bold block mb-1">Anatomical Harmony:</span>
                              {prod.compatibilityReason}
                            </p>
                          </div>

                          {/* Add to Bag workflow */}
                          <div className="pt-2">
                            <button
                              id={`product-add-btn-${prod.id}`}
                              onClick={() => onAddToBag(prod)}
                              className={`w-full flex items-center justify-center space-x-2 py-3.5 text-xs font-semibold tracking-widest uppercase transition-all duration-300 ${
                                isAdded 
                                  ? 'bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold' 
                                  : 'bg-stone-950 text-white hover:bg-stone-850 font-bold shadow-xs'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="h-4.5 w-4.5" />
                                  <span>Added to Bag</span>
                                </>
                              ) : (
                                <>
                                  <ShoppingBag className="h-4 w-4" />
                                  <span>Add To Bag</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}

          </div>

        </div>
      </div>

    </div>
  );
}
