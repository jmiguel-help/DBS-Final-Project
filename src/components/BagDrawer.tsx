import React, { useState } from 'react';
import { Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShieldCheck, ShoppingBag } from 'lucide-react';

interface BagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bagItems: Product[];
  onRemoveItem: (id: string) => void;
  onClearBag: () => void;
}

export default function BagDrawer({ isOpen, onClose, bagItems, onRemoveItem, onClearBag }: BagDrawerProps) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // Parse price string to number, e.g. "$2,890" -> 2890
  const getNumPrice = (pStr: string) => Number(pStr.replace(/[^0-9]/g, ''));

  const totalCost = bagItems.reduce((acc, item) => acc + getNumPrice(item.price), 0);
  const formattedTotal = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(totalCost);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutSuccess(true);
      setTimeout(() => {
        setCheckoutSuccess(false);
        onClearBag();
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            id="bag-drawer-backdrop"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black"
          />

          {/* Sliding drawer panel */}
          <motion.div
            id="bag-drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white border-l border-stone-200 shadow-2xl flex flex-col justify-between"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-stone-150 p-6 bg-[#fbfaf8]">
              <div className="flex items-center space-x-2.5">
                <ShoppingBag className="h-4.5 w-4.5 text-stone-600" />
                <span className="font-display text-xs font-semibold tracking-wider text-stone-950 uppercase">
                  Your Atelier Bag ({bagItems.length})
                </span>
              </div>
              <button
                id="close-bag-btn"
                onClick={onClose}
                className="text-stone-500 hover:text-stone-950 transition-colors p-1"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {checkoutSuccess ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="rounded-full bg-emerald-50 border border-emerald-200 p-5 text-emerald-600 shadow-sm">
                    <ShieldCheck className="h-10 w-10 animate-pulse" />
                  </div>
                  <h3 className="font-serif text-lg text-stone-950 font-normal">Acquisition Approved</h3>
                  <p className="text-stone-600 text-xs max-w-xs font-sans">
                    Boutique fitting room slots reserved and sizing coordinates transmitted to designer retail partners.
                  </p>
                </div>
              ) : bagItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-stone-500">
                  <ShoppingBag className="h-12 w-12 text-stone-300 stroke-[1.2px]" />
                  <p className="font-serif text-sm text-stone-800">Your bag is currently empty.</p>
                  <p className="text-[11px] font-sans text-stone-500 max-w-xs leading-normal">
                    Explore luxury curations across our Atelier recommendations and archive catalogs to add items.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {bagItems.map((item) => (
                    <div 
                      key={item.id}
                      id={`bag-item-${item.id}`}
                      className="flex items-center space-x-4 border border-stone-150 p-3 bg-white hover:border-stone-350 transition-colors shadow-2xs"
                    >
                      <div className="h-16 w-12 bg-stone-50 flex-shrink-0 border border-stone-150 overflow-hidden">
                        <img 
                          src={item.imageUrl} 
                          alt={item.name} 
                          className="h-full w-full object-cover" 
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[8px] tracking-wider text-stone-500 uppercase font-bold">
                            {item.brand}
                          </span>
                          <span className="font-serif text-xs text-stone-950 font-semibold">
                            {item.price}
                          </span>
                        </div>
                        <h4 className="font-serif text-xs text-stone-700 truncate font-light">
                          {item.name}
                        </h4>
                        <p className="font-mono text-[8px] text-violet-600 uppercase tracking-widest font-bold">
                          {item.matchScore}% Match Rate
                        </p>
                      </div>
                      <button
                        id={`remove-bag-item-btn-${item.id}`}
                        onClick={() => onRemoveItem(item.id)}
                        className="text-stone-400 hover:text-red-500 p-1.5 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Pricing Summary */}
            {bagItems.length > 0 && !checkoutSuccess && (
              <div className="border-t border-stone-150 p-6 bg-[#fbfaf8] space-y-5 font-sans text-xs">
                <div className="space-y-2">
                  <div className="flex justify-between text-stone-600">
                    <span>Atelier Sizing Optimization</span>
                    <span className="text-violet-600 font-bold uppercase font-mono text-[10px]">Active</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Boutique Courier Logistics</span>
                    <span className="text-stone-950 font-semibold">Complimentary</span>
                  </div>
                  <div className="flex justify-between text-sm pt-2 border-t border-stone-200">
                    <span className="font-semibold text-stone-950">Subtotal</span>
                    <span className="font-serif font-bold text-stone-950 text-base">{formattedTotal}</span>
                  </div>
                </div>

                <button
                  id="btn-checkout-bag"
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full py-4 bg-stone-950 text-white font-semibold text-xs tracking-widest uppercase hover:bg-stone-850 transition-colors disabled:opacity-50 flex items-center justify-center space-x-2 font-bold shadow-xs cursor-pointer"
                >
                  {isCheckingOut ? (
                    <span className="animate-pulse">Authorizing Vault Checkout...</span>
                  ) : (
                    <span>Aquire Outfits Selection</span>
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
