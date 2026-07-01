import React, { useState } from 'react';
import { PRICING_PLANS, FAQS } from '../data';
import { Plan, ScreenType } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Check, HelpCircle, ShieldAlert, Star, CreditCard, ChevronDown, ChevronUp } from 'lucide-react';

interface PricingScreenProps {
  setScreen: (screen: ScreenType) => void;
  activePlanId: string;
  setActivePlan: (id: string) => void;
}

export default function PricingScreen({ setScreen, activePlanId, setActivePlan }: PricingScreenProps) {
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);
  const [loadingCheckoutId, setLoadingCheckoutId] = useState<string | null>(null);

  // Toggle FAQ collapse state
  const handleToggleFaq = (id: string) => {
    setExpandedFaqId(expandedFaqId === id ? null : id);
  };

  // Mock billing subscription launch
  const handleSelectPlan = (planId: string) => {
    setLoadingCheckoutId(planId);
    setTimeout(() => {
      setActivePlan(planId);
      setLoadingCheckoutId(null);
    }, 1000);
  };

  return (
    <div id="pricing-view-root" className="min-h-screen bg-transparent text-stone-900">
      
      {/* 1. Hero Block */}
      <div className="border-b border-stone-200 bg-white/80 py-16 px-6 sm:px-8 lg:px-12 text-center">
        <div className="mx-auto max-w-4xl space-y-4">
          <span className="font-mono text-[9px] tracking-[0.3em] text-stone-500 uppercase font-semibold">
            Exclusive Membership Tiers
          </span>
          <h1 className="font-serif text-4xl font-light text-stone-950 tracking-tight uppercase leading-snug">
            Elevate Your Wardrobe
          </h1>
          <p className="mx-auto max-w-xl text-stone-600 font-sans text-xs sm:text-sm leading-relaxed">
            Select a bespoke styling subscription tier to synchronize your body architecture continuously with luxury retail boutiques and environment vibe analysis.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 py-16">
        
        {/* 2. Three Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-24">
          {PRICING_PLANS.map((plan) => {
            const isSelected = activePlanId === plan.id;
            const isLoading = loadingCheckoutId === plan.id;
            
            return (
              <div
                key={plan.id}
                id={`plan-card-${plan.id}`}
                className={`flex flex-col justify-between border relative p-8 transition-all duration-300 hover:shadow-lg ${
                  plan.isPopular 
                    ? 'border-stone-950 bg-stone-950 text-white z-10 shadow-md' 
                    : 'border-stone-200 bg-white text-stone-900'
                }`}
              >
                {/* Premier Choice Badge (Couture card) */}
                {plan.badge && (
                  <span className={`absolute -top-3.5 left-1/2 -translate-x-1/2 text-[9px] font-bold tracking-widest uppercase px-3 py-1 flex items-center space-x-1 ${
                    plan.isPopular
                      ? 'bg-white text-stone-950 border border-stone-200'
                      : 'bg-stone-950 text-white border border-stone-950'
                  }`}>
                    <Star className={`h-2.5 w-2.5 ${plan.isPopular ? 'fill-stone-950' : 'fill-white'}`} />
                    <span>{plan.badge}</span>
                  </span>
                )}

                {/* Plan Info */}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <span className={`font-mono text-[9px] tracking-widest uppercase font-bold block ${plan.isPopular ? 'text-stone-400' : 'text-stone-500'}`}>
                      {plan.name} Tier
                    </span>
                    <div className="flex items-baseline space-x-1">
                      <span className={`text-3xl font-serif font-normal ${plan.isPopular ? 'text-white' : 'text-stone-950'}`}>{plan.price}</span>
                      <span className={`font-mono text-xs ${plan.isPopular ? 'text-stone-400' : 'text-stone-500'}`}>/{plan.period}</span>
                    </div>
                  </div>

                  <p className={`font-sans text-xs leading-relaxed min-h-[48px] ${plan.isPopular ? 'text-stone-300' : 'text-stone-600'}`}>
                    {plan.description}
                  </p>

                  {/* Bullet list */}
                  <div className={`border-t pt-6 space-y-3.5 ${plan.isPopular ? 'border-stone-850' : 'border-stone-100'}`}>
                    {plan.features.map((feat) => (
                      <div key={feat} className="flex items-start space-x-3 text-xs">
                        <Check className={`h-4 w-4 flex-shrink-0 mt-0.5 ${plan.isPopular ? 'text-violet-400' : 'text-violet-600 font-bold'}`} />
                        <span className={`font-sans leading-normal ${plan.isPopular ? 'text-stone-200' : 'text-stone-700'}`}>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Subscribe Button */}
                <div className="pt-8">
                  <button
                    id={`plan-subscribe-btn-${plan.id}`}
                    onClick={() => handleSelectPlan(plan.id)}
                    disabled={isLoading}
                    className={`w-full py-4 text-xs font-semibold tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                      isSelected 
                        ? 'bg-emerald-500 border border-emerald-500 text-white font-bold' 
                        : plan.isPopular
                          ? 'bg-white text-stone-950 hover:bg-stone-100 font-bold'
                          : 'bg-stone-950 text-white hover:bg-stone-850 border border-stone-950 font-bold shadow-xs'
                    }`}
                  >
                    {isLoading ? (
                      <span className="animate-pulse">Loading Atelier Secure...</span>
                    ) : isSelected ? (
                      <span>Current Premium Tier</span>
                    ) : (
                      <span>Subscribe to {plan.name}</span>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3. Detailed Comparison Matrix Table */}
        <div className="border border-stone-200 bg-white p-6 sm:p-8 mb-24 overflow-x-auto shadow-sm">
          <div className="min-w-[600px] space-y-6">
            <h3 className="font-serif text-xl font-normal text-stone-950">Detailed Comparison Matrix</h3>
            
            <table className="w-full text-left border-collapse text-xs font-sans text-stone-600">
              <thead>
                <tr className="border-b border-stone-100 text-stone-500 font-mono text-[9px] uppercase tracking-wider font-bold">
                  <th className="py-4 font-bold">Features</th>
                  <th className="py-4 font-bold">Essential</th>
                  <th className="py-4 font-bold">Atelier</th>
                  <th className="py-4 font-bold">Couture (Premier)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                <tr>
                  <td className="py-4 font-semibold text-stone-950">Anatomical Scan Precision</td>
                  <td className="py-4">Standard Landmarks</td>
                  <td className="py-4">Continuous Sizing Sync</td>
                  <td className="py-4 text-stone-950 font-semibold">High-Fidelity Telemetry Grid</td>
                </tr>
                <tr>
                  <td className="py-4 font-semibold text-stone-950">Venue Vibe Synthesizer Runs</td>
                  <td className="py-4">15 Runs / Mo</td>
                  <td className="py-4">50 Runs / Mo</td>
                  <td className="py-4 text-stone-950 font-semibold">Unlimited Runs</td>
                </tr>
                <tr>
                  <td className="py-4 font-semibold text-stone-950">Luxury Designer Catalog Matching</td>
                  <td className="py-4">Basic Compatibilities</td>
                  <td className="py-4">Advanced Drape Metrics</td>
                  <td className="py-4 text-stone-950 font-semibold">Full Bespoke Tailoring Sync</td>
                </tr>
                <tr>
                  <td className="py-4 font-semibold text-stone-950">Exclusive Archive Previews</td>
                  <td className="py-4">No</td>
                  <td className="py-4">Yes (Early Access)</td>
                  <td className="py-4 text-stone-950 font-semibold">Yes (Atelier VIP Access)</td>
                </tr>
                <tr>
                  <td className="py-4 font-semibold text-stone-950">Tactile Physical Fabric Swatches</td>
                  <td className="py-4">No</td>
                  <td className="py-4">No</td>
                  <td className="py-4 text-stone-950 font-semibold">Yes (Bimonthly Curated Kit)</td>
                </tr>
                <tr>
                  <td className="py-4 font-semibold text-stone-950">Atelier Concierge Advisory Support</td>
                  <td className="py-4">Email advisory</td>
                  <td className="py-4">Direct Messaging</td>
                  <td className="py-4 text-stone-950 font-semibold">Bespoke Concierge Hotline</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 4. FAQs Section (Accordion) */}
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <HelpCircle className="h-6 w-6 text-stone-600 mx-auto" />
            <h3 className="font-serif text-2xl font-light text-stone-950">Frequently Asked Questions</h3>
            <p className="text-stone-500 text-xs font-sans">Learn more about our biometric and architectural technology framework.</p>
          </div>

          <div className="divide-y divide-stone-200 border-t border-b border-stone-200">
            {FAQS.map((faq) => {
              const isOpen = expandedFaqId === faq.id;
              return (
                <div key={faq.id} className="py-5 font-sans">
                  <button
                    id={`faq-toggle-${faq.id}`}
                    onClick={() => handleToggleFaq(faq.id)}
                    className="w-full flex items-center justify-between text-left text-sm font-semibold text-stone-950 tracking-wide uppercase hover:text-stone-700 transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-stone-600" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-stone-600" />
                    )}
                  </button>
                  
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${faq.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="text-xs text-stone-600 leading-relaxed pt-3">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
