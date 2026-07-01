import React, { useState, useMemo } from 'react';
import { ARCHIVE_LOOKS } from '../data';
import { Look, ScreenType } from '../types';
import { Search, Bookmark, Filter, Grid, SlidersHorizontal, Check, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ArchiveScreenProps {
  setScreen: (screen: ScreenType) => void;
  bookmarkedLookIds: string[];
  toggleBookmark: (id: string) => void;
}

export default function ArchiveScreen({ setScreen, bookmarkedLookIds, toggleBookmark }: ArchiveScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVibeTab, setSelectedVibeTab] = useState<string>('All');
  
  // Sidebar filter state
  const [selectedBodyShape, setSelectedBodyShape] = useState<string>('All');
  const [selectedOccasion, setSelectedOccasion] = useState<string>('All');
  const [selectedArchVibe, setSelectedArchVibe] = useState<string>('All');

  // Load more simulation
  const [visibleCount, setVisibleCount] = useState(6);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const vibeTabs = ['All', 'Minimalist', 'Brutalist', 'Organic', 'Industrial'];
  
  const bodyShapes = ['All', 'Hourglass Architecture', 'Athletic Structure', 'Petite Frame', 'Tall Elegant'];
  const occasions = ['All', 'Fine Dining', 'Gallery Opening', 'High Tea', 'Gala Reception', 'Cocktail Lounge'];
  const archVibes = ['All', 'Minimalist', 'Brutalist', 'Organic', 'Industrial'];

  // Staggered looks list calculation
  const filteredLooks = useMemo(() => {
    return ARCHIVE_LOOKS.filter((look) => {
      // 1. Search filter (title, subtitle, tags)
      const matchesSearch = 
        look.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        look.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        look.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      // 2. Vibe Tab filter
      const matchesTab = selectedVibeTab === 'All' || look.vibe === selectedVibeTab;

      // 3. Sidebar Body Shape filter
      const matchesBody = selectedBodyShape === 'All' || look.shape === selectedBodyShape;

      // 4. Sidebar Occasion filter
      const matchesOccasion = selectedOccasion === 'All' || look.occasion === selectedOccasion;

      // 5. Sidebar Arch Vibe filter
      const matchesArch = selectedArchVibe === 'All' || look.vibe === selectedArchVibe;

      return matchesSearch && matchesTab && matchesBody && matchesOccasion && matchesArch;
    });
  }, [searchQuery, selectedVibeTab, selectedBodyShape, selectedOccasion, selectedArchVibe]);

  // Load more action
  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + 3);
      setIsLoadingMore(false);
    }, 800);
  };

  // Reset filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedVibeTab('All');
    setSelectedBodyShape('All');
    setSelectedOccasion('All');
    setSelectedArchVibe('All');
  };

  return (
    <div id="archive-screen-root" className="min-h-screen bg-transparent">
      
      {/* 1. Header Hero Panel */}
      <div className="border-b border-stone-200 bg-white/80 py-12 px-6 sm:px-8 lg:px-12 text-center">
        <div className="mx-auto max-w-4xl space-y-4">
          <span className="font-mono text-[9px] tracking-[0.3em] text-stone-500 uppercase font-semibold">
            Silhouette Catalogue
          </span>
          <h1 className="font-serif text-4xl font-light text-stone-950 tracking-tight uppercase">
            The Archive
          </h1>
          <p className="mx-auto max-w-xl text-stone-600 font-sans text-xs sm:text-sm leading-relaxed">
            Peruse historical structural compilations of avant-garde drapes. Search by design context, proportion blueprints, or architectural concepts.
          </p>
        </div>
      </div>

      {/* 2. Search & Vibe Tabs Controls */}
      <div className="border-b border-stone-200 bg-[#fbfaf8]/95 sticky top-[64px] z-30 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 py-5 flex flex-col md:flex-row items-center justify-between gap-5">
          
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
            <input
              id="search-archive-input"
              type="text"
              placeholder="Search the archive..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-stone-200 py-2.5 pl-10 pr-4 text-xs text-stone-900 placeholder-stone-400 outline-none transition-all focus:border-stone-400 font-sans shadow-xs"
            />
          </div>

          {/* Aesthetic Pills / Trending Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto scrollbar-none py-1">
            <span className="font-mono text-[9px] text-stone-500 uppercase tracking-wider mr-2 hidden lg:inline font-semibold">Aesthetic:</span>
            {vibeTabs.map((vibe) => (
              <button
                key={vibe}
                id={`archive-vibe-tab-${vibe}`}
                onClick={() => setSelectedVibeTab(vibe)}
                className={`flex-shrink-0 rounded-full px-4 py-1.5 text-[10px] font-semibold tracking-wider uppercase transition-all duration-300 ${
                  selectedVibeTab === vibe 
                    ? 'bg-stone-950 text-white font-bold shadow-xs' 
                    : 'bg-white text-stone-600 border border-stone-200 hover:text-stone-950 shadow-xs'
                }`}
              >
                {vibe}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* 3. Filter Grid Composition */}
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT: Sidebar Filters */}
          <div className="lg:col-span-3 space-y-8">
            
            <div className="border border-stone-200 bg-white p-6 space-y-6 shadow-sm">
              
              <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                <div className="flex items-center space-x-2">
                  <Filter className="h-4 w-4 text-stone-900" />
                  <span className="font-display text-xs font-semibold tracking-wider text-stone-950 uppercase">Filter Panel</span>
                </div>
                {(selectedBodyShape !== 'All' || selectedOccasion !== 'All' || selectedArchVibe !== 'All' || searchQuery !== '') && (
                  <button 
                    id="btn-reset-filters"
                    onClick={handleResetFilters}
                    className="font-mono text-[9px] text-stone-500 hover:text-stone-950 uppercase tracking-wider font-semibold"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* Filter 1: Body Architecture */}
              <div className="space-y-3">
                <h5 className="font-mono text-[10px] tracking-wider text-stone-500 uppercase font-bold">Body Architecture</h5>
                <div className="flex flex-col space-y-2">
                  {bodyShapes.map((shape) => (
                    <label 
                      key={shape} 
                      className="flex items-center space-x-2 text-xs text-stone-600 hover:text-stone-950 cursor-pointer select-none"
                    >
                      <input
                        type="radio"
                        name="bodyShape"
                        checked={selectedBodyShape === shape}
                        onChange={() => setSelectedBodyShape(shape)}
                        className="accent-stone-950 h-3.5 w-3.5 rounded-none"
                      />
                      <span className={selectedBodyShape === shape ? 'text-stone-950 font-semibold' : ''}>{shape}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Filter 2: Occasion Context */}
              <div className="space-y-3">
                <h5 className="font-mono text-[10px] tracking-wider text-stone-500 uppercase font-bold">Occasion Context</h5>
                <div className="flex flex-col space-y-2">
                  {occasions.map((occ) => (
                    <label 
                      key={occ} 
                      className="flex items-center space-x-2 text-xs text-stone-600 hover:text-stone-950 cursor-pointer select-none"
                    >
                      <input
                        type="radio"
                        name="occasion"
                        checked={selectedOccasion === occ}
                        onChange={() => setSelectedOccasion(occ)}
                        className="accent-stone-950 h-3.5 w-3.5 rounded-none"
                      />
                      <span className={selectedOccasion === occ ? 'text-stone-950 font-semibold' : ''}>{occ}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Filter 3: Architectural Vibe */}
              <div className="space-y-3">
                <h5 className="font-mono text-[10px] tracking-wider text-stone-500 uppercase font-bold">Architectural Vibe</h5>
                <div className="flex flex-col space-y-2">
                  {archVibes.map((vibe) => (
                    <label 
                      key={vibe} 
                      className="flex items-center space-x-2 text-xs text-stone-600 hover:text-stone-950 cursor-pointer select-none"
                    >
                      <input
                        type="radio"
                        name="archVibe"
                        checked={selectedArchVibe === vibe}
                        onChange={() => setSelectedArchVibe(vibe)}
                        className="accent-stone-950 h-3.5 w-3.5 rounded-none"
                      />
                      <span className={selectedArchVibe === vibe ? 'text-stone-950 font-semibold' : ''}>{vibe}</span>
                    </label>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* RIGHT: Staggered Look Cards Grid */}
          <div className="lg:col-span-9 space-y-12">
            
            {filteredLooks.length === 0 ? (
              <div className="border border-stone-200 bg-white p-16 text-center space-y-4 shadow-sm">
                <p className="text-stone-700 font-serif text-lg">No archival compilations found.</p>
                <p className="text-stone-500 font-sans text-xs max-w-sm mx-auto">
                  Adjust your search keyword or sidebar coordinates to view historical drapery profiles matching other constraints.
                </p>
                <button
                  id="btn-clear-filters"
                  onClick={handleResetFilters}
                  className="rounded-none border border-stone-200 bg-white px-6 py-2.5 text-xs font-semibold tracking-wider text-stone-850 uppercase hover:bg-stone-50 transition-colors shadow-xs"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div>
                {/* Visual grid layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <AnimatePresence mode="popLayout">
                    {filteredLooks.slice(0, visibleCount).map((look, idx) => {
                      const isBookmarked = bookmarkedLookIds.includes(look.id);
                      return (
                        <motion.div
                          key={look.id}
                          id={`look-card-${look.id}`}
                          className="group border border-stone-200 bg-white flex flex-col justify-between hover:shadow-lg transition-all duration-300"
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.3) }}
                        >
                          {/* Image view */}
                          <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone-100 border-b border-stone-200">
                            <img 
                              id={`look-img-${look.id}`}
                              src={look.imageUrl} 
                              alt={look.title} 
                              className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                              referrerPolicy="no-referrer"
                            />
                            
                            {/* Bookmark Overlay Button */}
                            <button
                              id={`look-bookmark-btn-${look.id}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleBookmark(look.id);
                              }}
                              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur-md border border-stone-200 text-stone-850 transition-all hover:bg-white hover:shadow-xs active:scale-95"
                              title={isBookmarked ? "Remove Bookmark" : "Bookmark Look"}
                            >
                              <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-violet-600 text-violet-600' : 'text-stone-400'}`} />
                            </button>

                            {/* Corner vibe label */}
                            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md border border-stone-200 px-2.5 py-1 rounded-none font-mono text-[8px] text-stone-700 uppercase tracking-widest font-semibold shadow-xs">
                              {look.vibe}
                            </div>
                          </div>

                          {/* Content Block */}
                          <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                            <div className="space-y-2">
                              <h3 className="font-serif text-lg font-medium text-stone-950 group-hover:text-stone-700 transition-colors">
                                {look.title}
                              </h3>
                              <p className="text-stone-600 font-sans text-xs leading-relaxed">
                                {look.subtitle}
                              </p>
                            </div>

                            {/* Tags display */}
                            <div className="flex flex-wrap gap-1.5 pt-2">
                              {look.tags.map((tag) => (
                                <span 
                                  key={tag} 
                                  className="rounded-none border border-stone-200 bg-stone-50 px-2 py-0.5 font-mono text-[8px] text-stone-600 uppercase tracking-wider font-semibold shadow-2xs"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>

                {/* Load More Button */}
                {filteredLooks.length > visibleCount && (
                  <div className="flex justify-center pt-12">
                    <button
                      id="btn-load-more"
                      onClick={handleLoadMore}
                      disabled={isLoadingMore}
                      className="flex items-center justify-center space-x-2.5 border border-stone-200 bg-white px-8 py-3.5 text-xs font-semibold tracking-widest text-stone-850 uppercase hover:bg-stone-50 hover:shadow-sm transition-all active:scale-98 disabled:opacity-50"
                    >
                      {isLoadingMore ? (
                        <>
                          <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                          <span>Syncing Archives...</span>
                        </>
                      ) : (
                        <span>Load More Archive</span>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}

          </div>

        </div>
      </div>

    </div>
  );
}
