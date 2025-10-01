import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import { CartProvider } from "./contexts/CartContext";
import { Cart } from "./components";
const Index = lazy(() => import("./pages/Index"));
const NotFound = lazy(() => import("./pages/NotFound"));
const ColombiaProduct = lazy(() => import("./pages/products/ColombiaProduct"));
const SwissWaterDecafProduct = lazy(() => import("./pages/products/SwissWaterDecafProduct"));
const FrenchRoastProduct = lazy(() => import("./pages/products/FrenchRoastProduct"));
const BreakfastBlendProduct = lazy(() => import("./pages/products/BreakfastBlendProduct"));
const Checkout = lazy(() => import("./pages/Checkout"));
const OrderConfirmation = lazy(() => import("./pages/OrderConfirmation"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CartProvider>
      <TooltipProvider>
        <BrowserRouter>
          <Toaster />
          <Sonner />
          <Cart />
          <Suspense fallback={<div className="p-6">Loading…</div>}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/products/colombia-dark-roast" element={<ColombiaProduct />} />
              <Route path="/products/swiss-water-decaf" element={<SwissWaterDecafProduct />} />
              <Route path="/products/french-roast" element={<FrenchRoastProduct />} />
              <Route path="/products/breakfast-blend" element={<BreakfastBlendProduct />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-confirmation" element={<OrderConfirmation />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </CartProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
