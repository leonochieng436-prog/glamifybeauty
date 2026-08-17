"use client";

import { createContext, useContext, useMemo, useState, ReactNode } from "react";
import { Product } from "./data";

export type CartItem = { product: Product; qty: number };

type CartContextType = {
  items: CartItem[];
  wishlist: Product[];
  isCartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (slug: string) => void;
  updateQty: (slug: string, qty: number) => void;
  toggleWishlist: (product: Product) => void;
  isWishlisted: (slug: string) => boolean;
  subtotal: number;
  count: number;
};

const CartContext = createContext<CartContextType | null>(null);

const DELIVERY_FEE = 300;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);

  function addToCart(product: Product, qty: number = 1) {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.slug === product.slug);
      if (existing) {
        return prev.map((i) =>
          i.product.slug === product.slug ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [...prev, { product, qty }];
    });
    setCartOpen(true);
  }

  function removeFromCart(slug: string) {
    setItems((prev) => prev.filter((i) => i.product.slug !== slug));
  }

  function updateQty(slug: string, qty: number) {
    setItems((prev) =>
      prev.map((i) => (i.product.slug === slug ? { ...i, qty: Math.max(1, qty) } : i))
    );
  }

  function toggleWishlist(product: Product) {
    setWishlist((prev) =>
      prev.some((p) => p.slug === product.slug)
        ? prev.filter((p) => p.slug !== product.slug)
        : [...prev, product]
    );
  }

  function isWishlisted(slug: string) {
    return wishlist.some((p) => p.slug === slug);
  }

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.product.price * i.qty, 0),
    [items]
  );
  const count = useMemo(() => items.reduce((sum, i) => sum + i.qty, 0), [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        wishlist,
        isCartOpen,
        setCartOpen,
        addToCart,
        removeFromCart,
        updateQty,
        toggleWishlist,
        isWishlisted,
        subtotal,
        count,
      }}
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

export { DELIVERY_FEE };
