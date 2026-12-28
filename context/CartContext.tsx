'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem } from '@/lib/types';

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, quantity?: number, selectedSize?: string) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  discount: number;
  appliedCoupon: string | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  shippingFee: number;
  total: number;
  totalItemsCount: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const saved = localStorage.getItem('greengold_cart') || localStorage.getItem('indoherbals_cart');
    const savedCoupon = localStorage.getItem('greengold_coupon') || localStorage.getItem('indoherbals_coupon');
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
    if (savedCoupon) {
      setAppliedCoupon(savedCoupon);
    }
  }, []);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('greengold_cart', JSON.stringify(items));
    }
  }, [items, isMounted]);

  useEffect(() => {
    if (isMounted) {
      if (appliedCoupon) {
        localStorage.setItem('greengold_coupon', appliedCoupon);
      } else {
        localStorage.removeItem('greengold_coupon');
      }
    }
  }, [appliedCoupon, isMounted]);

  const addItem = (product: Product, quantity = 1, selectedSize?: string) => {
    const size = selectedSize || product.defaultSize || (product.sizes && product.sizes[0]) || 'Standard';
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.selectedSize === size
      );
      if (existingIndex > -1) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      const newItem: CartItem = {
        id: `${product.id}-${size}-${Date.now()}`,
        productId: product.id,
        product,
        quantity,
        selectedSize: size,
        price: product.price,
      };
      return [...prev, newItem];
    });
    setIsCartOpen(true);
  };

  const removeItem = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
  };

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  let discount = 0;
  if (appliedCoupon === 'CHANDAN10' || appliedCoupon === 'GOLD10' || appliedCoupon === 'AYUR10') {
    discount = Math.round(subtotal * 0.1); // 10% off
  } else if ((appliedCoupon === 'GOLD20' || appliedCoupon === 'HERBAL20') && subtotal >= 1000) {
    discount = Math.round(subtotal * 0.2); // 20% off over 1000
  } else if (appliedCoupon === 'FIRST50' && subtotal >= 300) {
    discount = 50; // flat 50 off
  }

  // Free shipping threshold over 500
  const shippingFee = subtotal > 0 && subtotal < 500 ? 50 : 0;
  const total = Math.max(0, subtotal - discount + shippingFee);
  const totalItemsCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'CHANDAN10' || clean === 'GOLD10' || clean === 'AYUR10') {
      setAppliedCoupon(clean);
      return { success: true, message: '10% Sacred Sandalwood discount applied!' };
    }
    if (clean === 'GOLD20' || clean === 'HERBAL20') {
      if (subtotal < 1000) {
        return { success: false, message: `${clean} requires minimum order of ₹1000` };
      }
      setAppliedCoupon(clean);
      return { success: true, message: '20% Royal Sanctuary discount applied!' };
    }
    if (clean === 'FIRST50') {
      if (subtotal < 300) {
        return { success: false, message: 'FIRST50 requires minimum order of ₹300' };
      }
      setAppliedCoupon('FIRST50');
      return { success: true, message: '₹50 First Order discount applied!' };
    }
    return { success: false, message: 'Invalid or expired coupon code. Try CHANDAN10' };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        subtotal,
        discount,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        shippingFee,
        total,
        totalItemsCount,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
