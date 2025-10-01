import React from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useLocation } from "react-router-dom";

const FloatingCartButton: React.FC = () => {
  const { getTotalItems, toggleCart } = useCart();
  const location = useLocation();

  if (location.pathname.startsWith("/checkout")) return null;

  return (
    <button
      onClick={toggleCart}
      className="fixed z-[9999] bg-black text-white p-3 rounded-full shadow-2xl hover:bg-gray-700 transition-all duration-200 hover:scale-110 border border-white/60"
      aria-label="Open shopping cart"
      style={{ minWidth: "48px", minHeight: "48px", bottom: "max(1rem, env(safe-area-inset-bottom))", right: "max(1rem, env(safe-area-inset-right))" }}
    >
      <ShoppingBag className="w-5 h-5" />
      {getTotalItems() > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border border-white">
          {getTotalItems()}
        </span>
      )}
    </button>
  );
};

export default FloatingCartButton;
