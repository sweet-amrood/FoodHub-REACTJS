import { createContext, useContext, useState, useEffect, useCallback } from "react";

const CartContext = createContext(null);
const CART_KEY = "cart";

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem(CART_KEY);
    if (saved) {
      try {
        setCartItems(JSON.parse(saved));
      } catch {
        localStorage.removeItem(CART_KEY);
      }
    }
  }, []);

  const persist = useCallback((items) => {
    setCartItems(items);
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, []);

  const addToCart = useCallback(
    (item, quantity, restaurantName) => {
      if (!quantity || quantity < 1) return;
      setCartItems((prev) => {
        const existing = prev.find(
          (c) => c.name === item.name && c.restaurantName === restaurantName
        );
        let next;
        if (existing) {
          next = prev.map((c) =>
            c.name === item.name && c.restaurantName === restaurantName
              ? { ...c, quantity: c.quantity + quantity }
              : c
          );
        } else {
          next = [
            ...prev,
            { ...item, quantity, restaurantName: restaurantName || "Unknown" },
          ];
        }
        localStorage.setItem(CART_KEY, JSON.stringify(next));
        return next;
      });
    },
    []
  );

  const clearCart = useCallback(() => {
    persist([]);
  }, [persist]);

  const removeItem = useCallback(
    (name, restaurantName) => {
      setCartItems((prev) => {
        const next = prev.filter(
          (c) => !(c.name === name && c.restaurantName === restaurantName)
        );
        localStorage.setItem(CART_KEY, JSON.stringify(next));
        return next;
      });
    },
    []
  );

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, clearCart, removeItem, cartCount, setCartItems: persist }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
