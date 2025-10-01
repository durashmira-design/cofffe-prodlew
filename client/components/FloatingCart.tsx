import React from "react";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useLocation } from "react-router-dom";

export default function FloatingCart() {
  const { cartCount, setIsCartOpen } = useCart();
  const { pathname } = useLocation();

  // Hide on checkout page to avoid overlapping the confirm button
  if (pathname === "/checkout") return null;

  return (
    <button
      onClick={() => setIsCartOpen(true)}
      className="fixed right-6 z-[60] bg-koffee-dark-blue text-white rounded-full p-3 md:p-4 shadow-xl hover:bg-koffee-dark-blue/90 transition-all duration-200 hover:scale-110 bottom-[calc(env(safe-area-inset-bottom,0px)+4rem)] sm:bottom-10 md:bottom-8"
    >
      <ShoppingCart className="w-5 h-5 md:w-6 md:h-6" />
      {cartCount > 0 && (
        <span className="absolute -top-1 -right-1 md:-top-2 md:-right-2 bg-koffee-orange text-white text-xs font-bold rounded-full w-5 h-5 md:w-6 md:h-6 flex items-center justify-center animate-pulse">
          {cartCount}
        </span>
      )}
    </button>
  );
}
