import React, { useState, useEffect } from 'react';
import { ScreenType, Product, Look } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeScreen from './components/HomeScreen';
import ScannerScreen from './components/ScannerScreen';
import ArchiveScreen from './components/ArchiveScreen';
import GalleryScreen from './components/GalleryScreen';
import OccasionScreen from './components/OccasionScreen';
import PricingScreen from './components/PricingScreen';
import BagDrawer from './components/BagDrawer';
import { CURATED_PRODUCTS } from './data';

export default function App() {
  const [currentScreen, setScreen] = useState<ScreenType>('home');
  const [userHasScanned, setUserHasScanned] = useState<boolean>(false);
  const [bookmarkedLookIds, setBookmarkedLookIds] = useState<string[]>([]);
  const [bagItems, setBagItems] = useState<Product[]>([]);
  const [activePlanId, setActivePlan] = useState<string>('couture');
  const [isBagOpen, setIsBagOpen] = useState<boolean>(false);

  // Load initial states from localStorage if available
  useEffect(() => {
    const savedBookmarks = localStorage.getItem('couture_bookmarks');
    if (savedBookmarks) {
      setBookmarkedLookIds(JSON.parse(savedBookmarks));
    }

    const savedScan = localStorage.getItem('couture_has_scanned');
    if (savedScan) {
      setUserHasScanned(JSON.parse(savedScan) === true);
    }

    const savedPlan = localStorage.getItem('couture_active_plan');
    if (savedPlan) {
      setActivePlan(savedPlan);
    }
  }, []);

  // Save states to localStorage on change
  const handleSetUserHasScanned = (scanned: boolean) => {
    setUserHasScanned(scanned);
    localStorage.setItem('couture_has_scanned', JSON.stringify(scanned));
  };

  const handleSetActivePlan = (planId: string) => {
    setActivePlan(planId);
    localStorage.setItem('couture_active_plan', planId);
  };

  const toggleBookmark = (lookId: string) => {
    let updated;
    if (bookmarkedLookIds.includes(lookId)) {
      updated = bookmarkedLookIds.filter(id => id !== lookId);
    } else {
      updated = [...bookmarkedLookIds, lookId];
    }
    setBookmarkedLookIds(updated);
    localStorage.setItem('couture_bookmarks', JSON.stringify(updated));
  };

  // Add to bag interactive action
  const handleAddToBag = (product: Product) => {
    if (bagItems.some(item => item.id === product.id)) {
      // Already added, remove it (toggle)
      setBagItems(prev => prev.filter(item => item.id !== product.id));
    } else {
      setBagItems(prev => [...prev, product]);
    }
  };

  const handleRemoveFromBag = (id: string) => {
    setBagItems(prev => prev.filter(item => item.id !== id));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  // Automated item pairing from Screen 7 Synthesis
  const handleSelectCuratedLook = (lookName: string) => {
    // Determine which product corresponds to the option selected and add it to the bag
    let matchedProduct: Product | undefined;
    
    if (lookName.includes('Coastal')) {
      // Option 1 -> The Row Cashmere Coat (prod-3)
      matchedProduct = CURATED_PRODUCTS.find(p => p.id === 'prod-3');
    } else if (lookName.includes('Silk')) {
      // Option 2 -> Alexander McQueen Dress (prod-1)
      matchedProduct = CURATED_PRODUCTS.find(p => p.id === 'prod-1');
    } else if (lookName.includes('Restraint') || lookName.includes('Architectural')) {
      // Option 3 -> Saint Laurent Jacket (prod-2)
      matchedProduct = CURATED_PRODUCTS.find(p => p.id === 'prod-2');
    }

    if (matchedProduct && !bagItems.some(item => item.id === matchedProduct?.id)) {
      setBagItems(prev => [...prev, matchedProduct!]);
    }
  };

  // Scroll to top on screen transition
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentScreen]);

  return (
    <div id="app-root" className="min-h-screen bg-[#fbfaf8] dot-grid text-stone-900 selection:bg-stone-900 selection:text-white">
      
      {/* Universal Header Navigation */}
      <Header 
        currentScreen={currentScreen} 
        setScreen={setScreen} 
        onOpenBag={() => setIsBagOpen(true)}
      />

      {/* Main Screen Router */}
      <main id="main-content-router">
        {currentScreen === 'home' && (
          <HomeScreen setScreen={setScreen} />
        )}
        {currentScreen === 'scanner' && (
          <ScannerScreen 
            setScreen={setScreen} 
            setUserHasScanned={handleSetUserHasScanned} 
          />
        )}
        {currentScreen === 'discover' && (
          <ArchiveScreen 
            setScreen={setScreen} 
            bookmarkedLookIds={bookmarkedLookIds} 
            toggleBookmark={toggleBookmark} 
          />
        )}
        {currentScreen === 'gallery' && (
          <GalleryScreen 
            setScreen={setScreen} 
            userHasScanned={userHasScanned} 
            onAddToBag={handleAddToBag}
            addedProductIds={bagItems.map(item => item.id)}
          />
        )}
        {currentScreen === 'occasions' && (
          <OccasionScreen 
            setScreen={setScreen} 
            onSelectCuratedLook={handleSelectCuratedLook} 
          />
        )}
        {currentScreen === 'pricing' && (
          <PricingScreen 
            setScreen={setScreen} 
            activePlanId={activePlanId} 
            setActivePlan={handleSetActivePlan} 
          />
        )}
      </main>

      {/* Slide-out Shopping Bag Sidebar */}
      <BagDrawer 
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        bagItems={bagItems}
        onRemoveItem={handleRemoveFromBag}
        onClearBag={handleClearBag}
      />

      {/* Universal Footer */}
      <Footer setScreen={setScreen} />

    </div>
  );
}
