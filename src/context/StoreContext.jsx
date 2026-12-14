import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const StoreContext = createContext(null);
const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => load('aurelle_cart', []));
  const [wishlist, setWishlist] = useState(() => load('aurelle_wishlist', []));
  const [toast, setToast] = useState(null);

  useEffect(() => { localStorage.setItem('aurelle_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('aurelle_wishlist', JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const addToCart = (product, size = null, qty = 1) => {
    setCart((prev) => {
      const key = `${product.id}-${size || 'os'}`;
      const found = prev.find((i) => i.key === key);
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { key, id: product.id, name: product.name, price: product.price, img: product.img, size, qty }];
    });
    setToast(`${product.name} added to your bag`);
  };
  const removeFromCart = (key) => setCart((prev) => prev.filter((i) => i.key !== key));
  const updateQty = (key, qty) =>
    setCart((prev) => (qty < 1 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, qty } : i))));

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((i) => i.id === product.id);
      setToast(exists ? 'Removed from wishlist' : `${product.name} saved to wishlist`);
      return exists ? prev.filter((i) => i.id !== product.id) : [...prev, { id: product.id, name: product.name, price: product.price, img: product.img }];
    });
  };
  const inWishlist = (id) => wishlist.some((i) => i.id === id);

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);
  const cartTotal = useMemo(() => cart.reduce((s, i) => s + i.qty * i.price, 0), [cart]);

  return (
    <StoreContext.Provider value={{ cart, cartCount, cartTotal, addToCart, removeFromCart, updateQty, wishlist, toggleWishlist, inWishlist, toast, setToast }}>
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);