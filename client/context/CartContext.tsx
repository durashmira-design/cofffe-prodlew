import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Product {
  id: number;
  name: string;
  shortDesc: string;
  image: string;
  ingredients: string[];
  usage: string;
  benefits: string;
}

interface CartContextType {
  cartItem: Product | null;
  addToCart: (product: Product) => boolean;
  removeFromCart: () => void;
  replaceCartItem: (product: Product) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cartItem, setCartItem] = useState<Product | null>(null);

  const addToCart = (product: Product): boolean => {
    if (cartItem && cartItem.id !== product.id) {
      // Already has a different product, return false to show message
      return false;
    }
    setCartItem(product);
    return true;
  };

  const removeFromCart = () => {
    setCartItem(null);
  };

  const replaceCartItem = (product: Product) => {
    setCartItem(product);
  };

  return (
    <CartContext.Provider value={{ cartItem, addToCart, removeFromCart, replaceCartItem }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
