import React from 'react';
import { ScreenType } from '../types';
import { motion } from 'motion/react';
import { Sparkles, Eye, Compass, ArrowUpRight } from 'lucide-react';

interface HomeScreenProps {
  setScreen: (screen: ScreenType) => void;
}

export default function HomeScreen({ setScreen }: HomeScreenProps) {
  return (
    <div id="home-screen-root" className="min-h-screen bg-transparent">
      
      {/* 1. Hero Section */}
      <section id="hero-section" className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 pt-12 pb-24 lg:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Headline & Description */}
          <motion.div 
            id="hero-content"
            className="lg:col-span-7 space-y-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center space-x-2 rounded-full border border-stone-200 bg-white px-3.5 py-1 text-[10px] font-mono tracking-wider text-stone-600 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-stone-500 animate-pulse" />
              <span>Silhouette Curated Atelier</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-stone-950 leading-[1.1]">
              Elevate Your Presence with <br className="hidden sm:inline" />
              <span className="font-normal italic">Intelligent Couture.</span>
            </h1>

            <p className="max-w-xl text-stone-600 font-sans text-sm sm:text-base leading-relaxed">
              The world’s first contextual styling engine that drapes your unique body signature according to the atmospheric and architectural vibe of your destination.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                id="hero-cta-scanner"
                onClick={() => setScreen('scanner')}
                className="group flex items-center justify-center space-x-2.5 rounded-none bg-stone-950 px-8 py-4 text-xs font-semibold tracking-widest text-white uppercase transition-all duration-300 hover:bg-stone-800"
              >
                <span>Start Your Transformation</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              
              <button
                id="hero-cta-discover"
                onClick={() => setScreen('discover')}
                className="flex items-center justify-center space-x-2 rounded-none border border-stone-200 bg-white px-8 py-4 text-xs font-semibold tracking-widest text-stone-850 uppercase transition-all duration-300 hover:bg-stone-50"
              >
                <span>Explore The Archive</span>
              </button>
            </div>

            {/* Micro details */}
            <div className="grid grid-cols-3 gap-6 pt-12 border-t border-stone-200 max-w-lg">
              <div>
                <p className="font-serif text-xl text-stone-950 font-semibold">1.6k+</p>
                <p className="font-mono text-[9px] tracking-wider text-stone-500 uppercase mt-1 font-semibold">Anatomical landmarks</p>
              </div>
              <div>
                <p className="font-serif text-xl text-stone-950 font-semibold">99.4%</p>
                <p className="font-mono text-[9px] tracking-wider text-stone-500 uppercase mt-1 font-semibold">Contextual precision</p>
              </div>
              <div>
                <p className="font-serif text-xl text-stone-950 font-semibold">400+</p>
                <p className="font-mono text-[9px] tracking-wider text-stone-500 uppercase mt-1 font-semibold font-semibold">Atelier partners</p>
              </div>
            </div>
          </motion.div>

          {/* Right: High-Fidelity Editorial Silhouette */}
          <motion.div 
            id="hero-image-container"
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="aspect-[4/5] w-full overflow-hidden border border-stone-200 bg-white">
              <img 
                id="hero-main-img"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVSMua7WULWHvbXb9b8lwfg6Ei6PvcUSM5dkamone_vtz1BNFhpoNaKgKoypzHTXhZ63vLaGdUxNY_Thmdphv-hpQvbiBLV7G5vWJ7f5jSWXHXGzEh_CHZQEtABY42pPRYdNu-a8wuwQWg-i5683GiGKAWZTQnuBgzYONXCrZHRh0qA44baQxcb9qHORG4Sd3tdoz1IVqVJRBBFyFWMlKLC0DyKs5rQ0Jzny9y8kGXYQGNAqcPn3l3n3cDg6SyThGmU49xr2RJZE8a" 
                alt="Avant-Garde Couture" 
                className="h-full w-full object-cover transition-transform duration-[2000ms] hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Ambient detail tags on image corners */}
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md border border-stone-200 px-2.5 py-1 text-[8px] font-mono tracking-wider text-stone-900 uppercase font-semibold">
              Model Ref #902
            </div>
            <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md border border-stone-200 px-2.5 py-1 text-[8px] font-mono tracking-wider text-stone-800 uppercase font-semibold">
              Chamber Vibe: Organic Brutalism
            </div>
          </motion.div>

        </div>
      </section>

      {/* 2. Contextual Analysis Section */}
      <section id="contextual-analysis-section" className="border-t border-b border-stone-200 bg-stone-50/90 py-24 px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left: Split composition image */}
            <motion.div 
              id="analysis-image-container"
              className="lg:col-span-5 order-last lg:order-first"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="aspect-[4/5] w-full overflow-hidden border border-stone-200 bg-white relative">
                <img 
                  id="analysis-split-img"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCK3Sudg_QQECBXlKwDXOqUaczgsBrbfEOMAQ9eZF-58dgNZ6Fbfmgx7Bwa60rFr2YtL6-CGdY1XWXvXNWHe04R7L763fecubgrTuVfZaxMa6J1oIuGOAtq3JopfJLtluqu6b4oJx4q4DoHWgBenuS7JM9WwAHzntjTs3EmWnl-FJv23y2tQKmIRrAfoogXe95HzaYJ8UNs45lzxYRjdKkedJzHVPvHak6rAz_fBzRleXJWGwWJ8nTmTVCD5OsZ2mMj8wuQttyMt9zR" 
                  alt="Venue and Silhouette Composition" 
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Decorative scanning line overlap overlay */}
                <div className="absolute inset-x-0 h-[1px] bg-stone-400/60 top-[40%] animate-pulse" />
              </div>
            </motion.div>

            {/* Right: Content details */}
            <motion.div 
              id="analysis-text-container"
              className="lg:col-span-7 space-y-8"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="space-y-4">
                <p className="font-mono text-[10px] tracking-[0.25em] text-stone-500 uppercase">
                  Proprietary Context Engine
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-tight text-stone-950 leading-snug">
                  Venue & Vibe Analysis. <br />
                  <span className="italic text-stone-500">Seamless Integration with Your Environment.</span>
                </h2>
                <p className="text-stone-600 font-sans text-sm leading-relaxed max-w-xl">
                  Silhouette’s algorithm maps the contextual footprint of your destination. We reconcile your look with the lighting, structural materials, and atmospheric density of specific spaces.
                </p>
              </div>

              {/* Bullet style list with icons */}
              <div className="space-y-6 pt-2">
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 mt-1 rounded-full bg-stone-100 border border-stone-200 p-2 text-stone-900">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-sans text-xs font-semibold tracking-wider text-stone-950 uppercase">
                      Atmospheric Light Integration
                    </h4>
                    <p className="text-stone-600 text-xs leading-relaxed mt-1">
                      Our system cross-references local solar angles and internal architectural luminance. It adjusts color value suggestions to ensure your drape remains striking under amber, tungsten, or natural coastal drafts.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 mt-1 rounded-full bg-stone-100 border border-stone-200 p-2 text-stone-900">
                    <Compass className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-sans text-xs font-semibold tracking-wider text-stone-950 uppercase">
                      Architectural Harmony
                    </h4>
                    <p className="text-stone-600 text-xs leading-relaxed mt-1">
                      We model specific aesthetic movements—from the sleek curves of mid-century organic pavilions to raw brushed concrete. The software optimizes garment volumes to complete the space’s visual dialogue.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 mt-1 rounded-full bg-stone-100 border border-stone-200 p-2 text-stone-900">
                    <Eye className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-sans text-xs font-semibold tracking-wider text-stone-950 uppercase">
                      Physical Swatch Previews
                    </h4>
                    <p className="text-stone-600 text-xs leading-relaxed mt-1">
                      Subscribers can request high-density woven swatches based on computed profiles. Feel the actual drape dynamics of cashmere, heavy mulberry silks, and structural wool crepes.
                    </p>
                  </div>
                </div>

              </div>

              {/* CTA button to Occasions page */}
              <div className="pt-4">
                <button
                  id="analysis-cta-occasions"
                  onClick={() => setScreen('occasions')}
                  className="group inline-flex items-center space-x-2 text-xs font-semibold tracking-widest text-stone-950 uppercase transition-colors hover:text-stone-700"
                >
                  <span>Explore Vibe Synchronization</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-stone-600" />
                </button>
              </div>

            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. Immersive Concept statement banner */}
      <section id="vibe-banner-section" className="relative h-[400px] overflow-hidden border-t border-b border-stone-200 bg-stone-100/40">
        <div className="absolute inset-0">
          <img 
            id="vibe-banner-img"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQ8fJuIR6pIp5F1DZymUdlzVFi12V2dqTN2l-pxvWrRQ6jQA52G9Q4B7AGod1vhfOcklPFkcIs7eR4Eo_rN78HUwMtFG21_clTHwOspxa3PTwQwenPvM2rIdTrWOpxC1h4fmb4yIciDP8uMAagvDBa7eZ48nmZQ7Pa3sOqc0ibGjLNkNum9vn3-fT_-b1AmgF-N7EFeCE1rdNSKsLJtTvHVRWRe80NMjLRHV4oi1LdVEwVyUKmnDDqdHWB8sBUoO1qJxlLjASfTpKw" 
            alt="Editorial Studio Background" 
            className="h-full w-full object-cover opacity-15 filter grayscale contrast-125"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#fbfaf8] via-transparent to-[#fbfaf8]" />
        </div>
        
        <div className="relative mx-auto max-w-5xl h-full flex flex-col items-center justify-center px-6 text-center space-y-6">
          <p className="font-mono text-[9px] tracking-[0.3em] text-stone-500 uppercase">
            The Haute Couture Manifesto
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light italic text-stone-950 leading-normal max-w-3xl">
            "We do not wear fashion to fit in; <br />
            we drape our anatomy to define the architecture of our presence."
          </h3>
          <div className="h-[1px] w-12 bg-stone-400" />
          <button 
            id="manifesto-scanner-link"
            onClick={() => setScreen('scanner')}
            className="font-sans text-[10px] font-bold tracking-widest text-stone-700 hover:text-stone-950 uppercase transition-colors"
          >
            Enter Scanner Interface
          </button>
        </div>
      </section>

    </div>
  );
}
