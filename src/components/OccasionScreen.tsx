import React, { useState, useEffect } from 'react';
import { ScreenType, OccasionInput, OccasionOption } from '../types';
import { VENUE_PRESETS } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Calendar, Sparkles, RefreshCw, Layers, ArrowRight, ShieldCheck, Check } from 'lucide-react';

interface OccasionScreenProps {
  setScreen: (screen: ScreenType) => void;
  onSelectCuratedLook: (lookName: string) => void;
}

export default function OccasionScreen({ setScreen, onSelectCuratedLook }: OccasionScreenProps) {
  const [inputs, setInputs] = useState<OccasionInput>({
    occasion: 'Anniversary Dinner',
    destination: 'Nobu Malibu'
  });

  const [synthesisState, setSynthesisState] = useState<'form' | 'loading' | 'results'>('form');
  const [loadingTextIndex, setLoadingTextIndex] = useState(0);
  const [results, setResults] = useState<OccasionOption[]>([]);
  const [successLook, setSuccessLook] = useState<string | null>(null);

  const loadingTexts = [
    'Searching venue vibes...',
    'Querying local architectural materials database...',
    'Analyzing ambient lighting candela and sunset variables...',
    'Synchronizing proportion contours with luxury catalog database...',
    'Draping silk Satin volumes over biological landmarks...'
  ];

  // Cycles the loading texts
  useEffect(() => {
    let textInterval: any;
    if (synthesisState === 'loading') {
      setLoadingTextIndex(0);
      textInterval = setInterval(() => {
        setLoadingTextIndex((prev) => {
          if (prev < loadingTexts.length - 1) {
            return prev + 1;
          }
          return prev;
        });
      }, 700);
    }
    return () => clearInterval(textInterval);
  }, [synthesisState]);

  // Performs the synthesis simulation
  const handleAnalyzeDestination = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputs.occasion.trim() || !inputs.destination.trim()) return;

    setSynthesisState('loading');
    setSuccessLook(null);

    // After 3.5 seconds, set results
    setTimeout(() => {
      const destKey = inputs.destination.toLowerCase().trim();
      let options = VENUE_PRESETS[destKey];
      if (!options) {
        // Fallback generic presets
        options = VENUE_PRESETS['generic'];
      }
      setResults(options);
      setSynthesisState('results');
    }, 3500);
  };

  const handleAcquireLook = (lookTitle: string) => {
    setSuccessLook(lookTitle);
    onSelectCuratedLook(lookTitle);
    
    setTimeout(() => {
      setScreen('gallery');
    }, 1200);
  };

  return (
    <div id="occasion-view-root" className="min-h-screen bg-transparent">
      
      {/* Page Header */}
      <div className="border-b border-stone-200 bg-white/80 py-12 px-6 sm:px-8 lg:px-12 text-center">
        <div className="mx-auto max-w-4xl space-y-4">
          <span className="font-mono text-[9px] tracking-[0.3em] text-stone-500 uppercase font-semibold">
            Module 04 — Environmental Synthesis
          </span>
          <h1 className="font-serif text-4xl font-light text-stone-950 tracking-tight uppercase">
            Curate Your Evening
          </h1>
          <p className="mx-auto max-w-xl text-stone-600 font-sans text-xs sm:text-sm leading-relaxed">
            Specify your destination. Our proprietary engine analyzes spatial geometry and light values to suggest looks that harmonize beautifully with the space.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 py-16 flex items-center justify-center">
        <div className="w-full max-w-5xl">

          <AnimatePresence mode="wait">
            
            {/* 1. INPUT FORM */}
            {synthesisState === 'form' && (
              <motion.div 
                key="form"
                id="synthesis-form-panel"
                className="max-w-xl mx-auto border border-stone-200 bg-white p-8 sm:p-10 space-y-8 shadow-md"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                <div className="space-y-3 text-center border-b border-stone-100 pb-6">
                  <div className="inline-flex items-center justify-center rounded-full bg-stone-50 border border-stone-200 p-3 text-stone-900 mb-2 shadow-2xs">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <h2 className="font-serif text-xl font-normal text-stone-950">Input Spatial Coordinates</h2>
                  <p className="text-stone-500 font-sans text-xs">
                    Connect your evening plan to evaluate local candela values and material aesthetics.
                  </p>
                </div>

                <form onSubmit={handleAnalyzeDestination} className="space-y-6">
                  {/* Occasion */}
                  <div className="space-y-2">
                    <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase font-bold block">
                      What is the occasion?
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
                      <input
                        id="occasion-input"
                        type="text"
                        required
                        value={inputs.occasion}
                        onChange={(e) => setInputs({ ...inputs, occasion: e.target.value })}
                        placeholder="e.g. Anniversary Dinner, Gallery Opening"
                        className="w-full bg-white border border-stone-200 py-3.5 pl-11 pr-4 text-xs text-stone-900 placeholder-stone-400 outline-none transition-all focus:border-stone-400 font-sans shadow-xs"
                      />
                    </div>
                  </div>

                  {/* Destination */}
                  <div className="space-y-2">
                    <label className="font-mono text-[9px] tracking-widest text-stone-500 uppercase font-bold block">
                      Where are you going?
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
                      <input
                        id="destination-input"
                        type="text"
                        required
                        value={inputs.destination}
                        onChange={(e) => setInputs({ ...inputs, destination: e.target.value })}
                        placeholder="e.g. Nobu Malibu, The Getty Center"
                        className="w-full bg-white border border-stone-200 py-3.5 pl-11 pr-4 text-xs text-stone-900 placeholder-stone-400 outline-none transition-all focus:border-stone-400 font-sans shadow-xs"
                      />
                    </div>
                    <p className="text-[10px] text-stone-500 font-sans mt-1">
                      Tip: Try <span className="text-stone-950 underline cursor-pointer hover:text-stone-700 font-medium" onClick={() => setInputs({ occasion: 'Dinner', destination: 'Nobu Malibu' })}>"Nobu Malibu"</span> for bespoke beachfront calculations.
                    </p>
                  </div>

                  <button
                    id="btn-analyze-destination"
                    type="submit"
                    className="w-full flex items-center justify-center space-x-2.5 bg-stone-950 py-4 text-xs font-semibold tracking-widest text-white uppercase transition-all hover:bg-stone-850 mt-8 font-bold shadow-xs"
                  >
                    <Sparkles className="h-4 w-4 text-white fill-transparent" />
                    <span>Analyze Destination Vibes</span>
                  </button>
                </form>
              </motion.div>
            )}

            {/* 2. LOADING STATE (poetic telemetry steps) */}
            {synthesisState === 'loading' && (
              <motion.div 
                key="loading"
                id="loading-panel"
                className="max-w-md mx-auto border border-stone-200 bg-white p-12 text-center space-y-8 shadow-md flex flex-col items-center justify-center"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <div className="relative">
                  <RefreshCw className="h-10 w-10 text-stone-400 animate-spin" />
                  <Sparkles className="h-4 w-4 text-violet-600 absolute top-0 right-0 animate-pulse" />
                </div>
                
                <div className="space-y-3">
                  <h3 className="font-serif text-lg text-stone-950 font-normal">Synthesizing Context</h3>
                  <div className="h-[14px] flex items-center justify-center overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.p 
                        key={loadingTextIndex}
                        className="text-stone-600 font-mono text-[10px] uppercase tracking-wider text-center font-semibold"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                      >
                        {loadingTexts[loadingTextIndex]}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="w-40 bg-stone-100 h-[1.5px] rounded-full overflow-hidden">
                  <motion.div 
                    className="bg-violet-600 h-full"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 3.5, ease: 'linear' }}
                  />
                </div>
              </motion.div>
            )}

            {/* 3. Bespoke Curated Results Board */}
            {synthesisState === 'results' && (
              <motion.div 
                key="results"
                id="synthesis-results-panel"
                className="space-y-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-stone-200 pb-6 gap-4">
                  <div>
                    <p className="font-mono text-[9px] tracking-widest text-violet-600 uppercase font-bold">
                      Synthesis Output Lock
                    </p>
                    <h2 className="font-serif text-2xl text-stone-950 font-light mt-1">
                      Venue Synthesis for <span className="italic">"{inputs.destination}"</span>
                    </h2>
                  </div>
                  
                  <button
                    id="btn-perform-new-synthesis"
                    onClick={() => setSynthesisState('form')}
                    className="self-start sm:self-auto font-mono text-[9px] text-stone-700 hover:text-stone-950 border border-stone-200 px-4 py-2 uppercase tracking-wider bg-white hover:bg-stone-50 transition-colors shadow-xs font-semibold"
                  >
                    Perform New Synthesis
                  </button>
                </div>

                {/* Grid of Option Options */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {results.map((option) => (
                    <div 
                      key={option.id}
                      id={`option-card-${option.id}`}
                      className="border border-stone-200 bg-white flex flex-col justify-between hover:shadow-lg transition-all duration-300"
                    >
                      {/* Image header */}
                      <div className="relative aspect-[3/4] overflow-hidden bg-stone-100 border-b border-stone-200">
                        <img 
                          id={`option-img-${option.id}`}
                          src={option.imageUrl} 
                          alt={option.title} 
                          className="h-full w-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        
                        {/* Vibe Score Badge */}
                        <div className="absolute top-4 left-4 bg-emerald-600/90 backdrop-blur-md border border-emerald-500 px-2.5 py-1 rounded-none font-mono text-[9px] text-white font-bold uppercase tracking-wider shadow-sm">
                          {option.vibeScore}
                        </div>

                        {/* Price estimate badge */}
                        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md border border-stone-200 px-2.5 py-1 rounded-none font-mono text-[8px] text-stone-600 font-bold shadow-xs">
                          {option.priceEstimate}
                        </div>
                      </div>

                      {/* Content block */}
                      <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                        <div className="space-y-3">
                          <h3 className="font-serif text-lg text-stone-950 font-medium leading-snug">
                            {option.title}
                          </h3>
                          
                          <p className="text-stone-600 font-sans text-xs leading-relaxed">
                            {option.description}
                          </p>

                          {/* Sizing compatibility explain */}
                          <div className="pt-2 border-t border-stone-100 space-y-1 text-xs">
                            <span className="font-mono text-[8px] tracking-wider text-stone-500 uppercase font-bold block">Spatial Match:</span>
                            <p className="text-stone-600 font-sans leading-relaxed">
                              {option.compatibilityReason}
                            </p>
                          </div>

                          {/* Feature list */}
                          <div className="flex flex-wrap gap-1.5 pt-2">
                            {option.features.map((feat) => (
                              <span 
                                key={feat} 
                                className="rounded-none bg-stone-50 border border-stone-200 px-2 py-0.5 font-mono text-[8px] text-stone-600 uppercase tracking-wider font-semibold shadow-2xs"
                              >
                                {feat}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Acquire / Match redirect CTA button */}
                        <div className="pt-4 border-t border-stone-100">
                          <button
                            id={`option-acquire-btn-${option.id}`}
                            onClick={() => handleAcquireLook(option.title)}
                            disabled={successLook !== null}
                            className={`w-full flex items-center justify-center space-x-2 py-3 text-xs font-semibold tracking-widest uppercase transition-all ${
                              successLook === option.title 
                                ? 'bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold' 
                                : 'bg-stone-950 text-white hover:bg-stone-850 font-bold shadow-xs'
                            }`}
                          >
                            {successLook === option.title ? (
                              <>
                                <Check className="h-4 w-4" />
                                <span>Look Synchronized</span>
                              </>
                            ) : (
                              <>
                                <span>Acquire Look Pieces</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>

              </motion.div>
            )}

          </AnimatePresence>

        </div>
      </div>

    </div>
  );
}
