import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

interface WishlistContextType {
  wishlist: string[];
  addToWishlist: (tourId: string) => void;
  removeFromWishlist: (tourId: string) => void;
  isInWishlist: (tourId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const { addToast } = useToast();

  useEffect(() => {
    const stored = localStorage.getItem('localgems_wishlist');
    if (stored) {
      setWishlist(JSON.parse(stored));
    }
  }, []);

  const addToWishlist = (tourId: string) => {
    const newWishlist = [...wishlist, tourId];
    setWishlist(newWishlist);
    localStorage.setItem('localgems_wishlist', JSON.stringify(newWishlist));
    addToast('Tour added to your wishlist!', 'success');
  };

  const removeFromWishlist = (tourId: string) => {
    const newWishlist = wishlist.filter(id => id !== tourId);
    setWishlist(newWishlist);
    localStorage.setItem('localgems_wishlist', JSON.stringify(newWishlist));
    addToast('Tour removed from wishlist', 'info');
  };

  const isInWishlist = (tourId: string) => wishlist.includes(tourId);

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
