import React from 'react';
import { ScreenType } from '../types';
import { User, ShoppingBag, Menu, X } from 'lucide-react';

interface HeaderProps {
  currentScreen: ScreenType;
  setScreen: (screen: ScreenType) => void;
  onOpenBag?: () => void;
}

export default function Header({ currentScreen, setScreen, onOpenBag }: HeaderProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems: { label: string; value: ScreenType }[] = [
    { label: 'Discover', value: 'discover' },
    { label: 'Occasions', value: 'occasions' },
    { label: 'Gallery', value: 'gallery' },
    { label: 'Scanner', value: 'scanner' },
  ];

  return (
    <header id="header-root" className="sticky top-0 z-50 w-full border-b border-stone-200 bg-[#fbfaf8]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
        
        {/* Logo */}
        <div 
          id="header-logo"
          className="flex cursor-pointer items-center space-x-2"
          onClick={() => setScreen('home')}
        >
          <span className="font-display text-lg font-medium tracking-[0.25em] text-stone-950 uppercase hover:text-stone-600 transition-colors">
            Silhouette
          </span>
        </div>

        {/* Desktop Nav */}
        <nav id="header-nav-desktop" className="hidden md:flex items-center space-x-10">
          {navItems.map((item) => {
            const isActive = currentScreen === item.value;
            return (
              <button
                key={item.value}
                id={`nav-link-${item.value}`}
                onClick={() => setScreen(item.value)}
                className={`relative font-sans text-xs font-medium tracking-[0.18em] uppercase transition-all duration-300 hover:text-stone-950 pb-1 ${
                  isActive ? 'text-stone-950 font-semibold' : 'text-stone-500'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 h-[1.5px] w-full bg-stone-950 transition-all duration-300" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right side actions */}
        <div id="header-actions" className="flex items-center space-x-6">
          <button
            id="action-membership-link"
            onClick={() => setScreen('pricing')}
            className={`flex items-center justify-center rounded-full p-2 text-stone-600 hover:text-stone-950 transition-colors duration-300 ${
              currentScreen === 'pricing' ? 'text-stone-950 bg-stone-100' : ''
            }`}
            title="Membership Pricing"
          >
            <User className="h-[18px] w-[18px]" />
          </button>
          
          <button
            id="action-bag-link"
            onClick={onOpenBag}
            className="relative flex items-center justify-center rounded-full p-2 text-stone-600 hover:text-stone-950 transition-colors duration-300"
            title="Shopping Bag"
          >
            <ShoppingBag className="h-[18px] w-[18px]" />
          </button>

          {/* Mobile menu toggle */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex items-center justify-center p-2 text-stone-600 hover:text-stone-950 transition-colors"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav overlay */}
      {isOpen && (
        <div id="mobile-nav-overlay" className="md:hidden border-t border-stone-200 bg-[#fbfaf8]/98 backdrop-blur-lg px-6 py-4 absolute top-16 left-0 w-full shadow-2xl">
          <div className="flex flex-col space-y-4 py-2">
            {navItems.map((item) => {
              const isActive = currentScreen === item.value;
              return (
                <button
                  key={item.value}
                  id={`mobile-nav-link-${item.value}`}
                  onClick={() => {
                    setScreen(item.value);
                    setIsOpen(false);
                  }}
                  className={`text-left font-sans text-xs font-semibold tracking-[0.18em] uppercase py-2 border-b border-stone-100 ${
                    isActive ? 'text-stone-950' : 'text-stone-500'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              id="mobile-nav-link-pricing"
              onClick={() => {
                setScreen('pricing');
                setIsOpen(false);
              }}
              className={`text-left font-sans text-xs font-semibold tracking-[0.18em] uppercase py-2 ${
                currentScreen === 'pricing' ? 'text-stone-950' : 'text-stone-500'
              }`}
            >
              Membership & Pricing
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
