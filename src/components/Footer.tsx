import React from 'react';
import { ScreenType } from '../types';

interface FooterProps {
  setScreen: (screen: ScreenType) => void;
}

export default function Footer({ setScreen }: FooterProps) {
  return (
    <footer id="footer-root" className="border-t border-stone-200 bg-[#fbfaf8] py-16 px-6 sm:px-8 lg:px-12 text-stone-600 text-xs">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand block */}
          <div id="footer-brand" className="md:col-span-2 space-y-4">
            <h4 className="font-display text-sm tracking-[0.2em] font-medium text-stone-950 uppercase">
              Silhouette
            </h4>
            <p className="max-w-sm text-stone-600 font-sans leading-relaxed">
              Synthesizing anatomical precision with environmental context. We create a dialogue between architectural environments and the textiles that drape the human form.
            </p>
          </div>

          {/* Quick Navigation links */}
          <div id="footer-nav-col" className="space-y-4">
            <h5 className="font-display text-xs tracking-wider font-semibold text-stone-950 uppercase">Navigation</h5>
            <ul className="space-y-2.5">
              <li>
                <button 
                  id="footer-link-home"
                  onClick={() => setScreen('home')} 
                  className="hover:text-stone-950 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  id="footer-link-discover"
                  onClick={() => setScreen('discover')} 
                  className="hover:text-stone-950 transition-colors"
                >
                  The Archive
                </button>
              </li>
              <li>
                <button 
                  id="footer-link-occasions"
                  onClick={() => setScreen('occasions')} 
                  className="hover:text-stone-950 transition-colors"
                >
                  Curate Your Evening
                </button>
              </li>
              <li>
                <button 
                  id="footer-link-gallery"
                  onClick={() => setScreen('gallery')} 
                  className="hover:text-stone-950 transition-colors"
                >
                  Curated For You
                </button>
              </li>
              <li>
                <button 
                  id="footer-link-scanner"
                  onClick={() => setScreen('scanner')} 
                  className="hover:text-stone-950 transition-colors"
                >
                  Anatomy Scanner
                </button>
              </li>
            </ul>
          </div>

          {/* Core Values / Concept */}
          <div id="footer-concept-col" className="space-y-4">
            <h5 className="font-display text-xs tracking-wider font-semibold text-stone-950 uppercase">Membership</h5>
            <ul className="space-y-2.5">
              <li>
                <button 
                  id="footer-link-pricing"
                  onClick={() => setScreen('pricing')} 
                  className="hover:text-stone-950 transition-colors text-left"
                >
                  Subscription Plans
                </button>
              </li>
              <li className="hover:text-stone-950 cursor-pointer transition-colors">Concierge Atelier</li>
              <li className="hover:text-stone-950 cursor-pointer transition-colors">Privacy Landmark Compliance</li>
              <li className="hover:text-stone-950 cursor-pointer transition-colors">Retail Partners</li>
            </ul>
          </div>
        </div>

        {/* Bottom line */}
        <div id="footer-bottom" className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-stone-200 gap-4">
          <span className="font-mono text-[10px] tracking-wider uppercase text-stone-500 font-semibold">
            © 2026 SILHOUETTE. ALL RIGHTS RESERVED.
          </span>
          <div className="flex space-x-6 font-mono text-[10px] tracking-wider uppercase">
            <span className="text-stone-500 font-semibold">DESIGNED BY AI STUDIO</span>
            <span className="text-stone-300 font-semibold">|</span>
            <span className="text-stone-500 font-semibold">TERMS OF UTILITY</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
