import { useState, useEffect } from 'react';

const CART_STORAGE_KEY = 'kodebase_cart';

export function useCart() {
  const [items, setItems] = useState([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Filter out invalid items (missing amount_cents or service_name)
        const validItems = parsed.filter(item => 
          item && 
          (item.service_name || item.serviceType) && 
          typeof item.amount_cents === 'number' && 
          item.amount_cents > 0
        );
        setItems(validItems);
        // Clean up localStorage if we filtered out invalid items
        if (validItems.length !== parsed.length) {
          localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(validItems));
        }
      } catch (e) {
        console.error('Failed to load cart:', e);
        localStorage.removeItem(CART_STORAGE_KEY);
      }
    }
  }, []);

  // Save to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addToCart = (item) => {
    const newItem = {
      id: `${item.serviceType}-${Date.now()}`,
      ...item,
      addedAt: new Date().toISOString(),
    };
    const updatedItems = [...items, newItem];
    setItems(updatedItems);
    // Write to localStorage immediately to ensure persistence before navigation
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(updatedItems));
  };

  const removeFromCart = (itemId) => {
    const updatedItems = items.filter(item => item.id !== itemId);
    setItems(updatedItems);
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(updatedItems));
  };

  const clearCart = () => {
    setItems([]);
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify([]));
  };

  return {
    items,
    addToCart,
    removeFromCart,
    clearCart,
  };
}