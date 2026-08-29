"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);

  // Hydrate from localStorage on mount
  useEffect(() => {
    const timeout = setTimeout(() => {
      try {
        const stored = localStorage.getItem("zivara_wishlist");
        if (stored) setWishlist(JSON.parse(stored));
      } catch (_) {}
    }, 0);
    return () => clearTimeout(timeout);
  }, []);

  // Persist to localStorage on every change
  useEffect(() => {
    try {
      localStorage.setItem("zivara_wishlist", JSON.stringify(wishlist));
    } catch (_) {}
  }, [wishlist]);

  const toggleWishlist = useCallback((id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  const isWishlisted = useCallback(
    (id) => wishlist.includes(id),
    [wishlist]
  );

  const removeFromWishlist = useCallback((id) => {
    setWishlist((prev) => prev.filter((x) => x !== id));
  }, []);

  return (
    <WishlistContext.Provider
      value={{ wishlist, toggleWishlist, isWishlisted, removeFromWishlist, wishlistCount: wishlist.length }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
