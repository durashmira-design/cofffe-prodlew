import * as React from 'react';
import { useCart } from '../contexts/CartContext';
import { RawImg } from './RawImg';
import { useNavigate } from 'react-router-dom';

export function Cart() {
  const { state, removeItem, updateQuantity, toggleCart, clearCart } = useCart();
  const navigate = useNavigate();
  const panelRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (state.isOpen) {
      const panel = panelRef.current;
      panel?.focus();
    }
  }, [state.isOpen]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      toggleCart();
      return;
    }
    if (e.key === 'Tab') {
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = panel.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    }
  };

  return (
    <>
      <button
        onClick={toggleCart}
        className="fixed right-6 z-[90] bg-gray-800 hover:bg-gray-900 text-white rounded-full p-3 shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-800 focus:ring-offset-2"
        style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 48px)' }}
        aria-label="Przełącz koszyk"
      >
        <div className="relative">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9M17 13l1.5 6"
            />
          </svg>
          {state.itemCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
              {state.itemCount}
            </span>
          )}
        </div>
      </button>

      {state.isOpen && (
        <div className="fixed inset-0 z-[60] overflow-hidden">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={toggleCart}></div>

          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            tabIndex={-1}
            onKeyDown={onKeyDown}
            className="absolute top-0 right-0 h-full w-full max-w-md bg-white shadow-xl flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Zamówienie degustacyjne</h2>
              <button
                onClick={toggleCart}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Zamknij koszyk"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              {state.items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-6">
                  <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9M17 13l1.5 6"
                    />
                  </svg>
                  <p className="text-gray-500 text-lg mb-2">Twój koszyk degustacyjny jest pusty</p>
                  <p className="text-gray-400 text-sm">Dodaj darmowe próbki kawy, aby rozpocząć degustację.</p>
                </div>
              ) : (
                <div className="p-4 space-y-4">
                  {state.items.map((item) => (
                    <div key={item.id} className="flex items-start space-x-3 bg-gray-50 rounded-lg p-3">
                      <div className="flex-shrink-0 w-16 h-20">
                        <RawImg image={item.image} alt={item.name} className="w-full h-full object-cover rounded" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-900 truncate">{item.name}</h3>
                        <p className="text-xs text-gray-500 mt-1">
                          {item.size} • {item.grind}
                          {item.variant && ` • ${item.variant}`}
                        </p>
                        <p className="text-sm font-medium text-amber-600 mt-1">
                          {item.isFreeTrialSample ? (
                            <span className="bg-amber-100 px-2 py-1 rounded text-xs uppercase tracking-wide">DARMOWA PRÓBKA</span>
                          ) : (
                            `$${item.price.toFixed(2)}`
                          )}
                        </p>

                        <div className="flex items-center mt-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-gray-600 text-sm transition-colors"
                            aria-label="Zmniejsz ilość"
                          >
                            −
                          </button>
                          <span className="mx-2 text-sm font-medium w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-gray-600 text-sm transition-colors"
                            aria-label="Zwiększ ilość"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                        aria-label="Usuń produkt"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {state.items.length > 0 && (
              <div className="border-t border-gray-200 p-4 space-y-4">
                <div className="bg-amber-50 p-3 rounded-md border border-amber-200">
                  <h3 className="text-sm font-semibold text-amber-800 mb-1">Korzyści degustacji</h3>
                  <ul className="text-xs text-amber-700 space-y-1">
                    <li>• Bez płatności</li>
                    <li>• Darmowa wysyłka pod drzwi</li>
                    <li>• Spróbuj zanim kupisz</li>
                    <li>• Bez abonamentu</li>
                  </ul>
                </div>

                <div className="flex justify-between items-center text-lg font-semibold">
                  <span>Razem:</span>
                  <span className="text-amber-600">ZA DARMO</span>
                </div>

                <div className="bg-blue-50 p-3 rounded-md border border-blue-200">
                  <p className="text-xs text-blue-700">
                    <strong>Dalej:</strong> Dokończ zamówienie, aby otrzymać darmowe próbki. Potrzebujemy jedynie adresu dostawy – dane płatności nie są wymagane.
                  </p>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => {
                      toggleCart();
                      navigate('/checkout');
                    }}
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 px-4 rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                  >
                    Przejdź do kasy
                  </button>
                  <button
                    onClick={clearCart}
                    className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                  >
                    Wyczyść zamówienie
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
