import { RawImg } from "@components";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
import { useState } from "react";
import { AlertDialog, AlertDialogAction, AlertDialogAnuluj, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { toast } from "@/hooks/use-toast";

export default function SwissWaterDecafProduct() {
  const { addItem, clearCart, state } = useCart();
  const navigate = useNavigate();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedSize] = useState('340 g');
  const [selectedGrind] = useState('Kawa mielona (średnie mielenie)');
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState('Original');
  const [showError, setShowError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const variants = [
    {
      name: 'Original',
      image: 'https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/2020/08/coffee-bag-02.jpg',
      color: 'Blue'
    },
    {
      name: 'Premium',
      image: 'https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/2020/05/Capsule-Teal-2-600x839.jpg',
      color: 'Teal'
    },
    {
      name: 'Organic',
      image: 'https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/2020/08/coffee-bag-01.jpg',
      color: 'Brown'
    }
  ];

  const currentVariant = variants.find(v => v.name === selectedVariant) || variants[0];

  const handleAddToCart = (e: React.FormEvent) => {
    e.preventDefault();
    setShowError('');
    setShowSuccess(false);

    
    if (state.items.length > 0) {
      setConfirmOpen(true);
      return;
    }

    addItem({
      name: 'Swiss Water – bezkofeinowa',
      image: currentVariant.image,
      price: 0,
      size: selectedSize,
      grind: selectedGrind,
      quantity,
      variant: selectedVariant,
      isFreeTrialSample: true,
    });

    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 py-4 sm:py-6">
          <nav className="flex flex-wrap items-center justify-center lg:justify-between">
            <div className="order-1 mb-4 lg:mb-0">
              <Link to="/" className="block">
                <RawImg
                  image="https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/2021/01/Amaya-logo.png"
                  alt="Amaya Roastery"
                  className="h-12 sm:h-16 lg:h-20 w-auto"
                />
              </Link>
            </div>
            
            <div className="order-2 w-full lg:w-auto">
              <ul className="flex flex-wrap justify-center lg:justify-end items-center space-x-2 sm:space-x-4 lg:space-x-8 text-xs sm:text-sm font-semibold uppercase tracking-wide">
                <li><Link to="/" className="text-gray-800 hover:text-amber-600 transition-colors py-2 px-1">Strona główna</Link></li>
                <li><Link to="/#content" className="text-gray-800 hover:text-amber-600 transition-colors py-2 px-1">Sklep</Link></li>
              </ul>
            </div>
          </nav>
        </div>
      </header>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Limit: 1 produkt na zamówienie</AlertDialogTitle>
            <AlertDialogDescription>
              You already have a product in your order. Zastąp it with "Swiss Water – bezkofeinowa"?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAnuluj>Anuluj</AlertDialogAnuluj>
            <AlertDialogAction onClick={() => { setConfirmOpen(false); navigate('/checkout'); }}>Przejdź do kasy</AlertDialogAction>
            <AlertDialogAction onClick={() => { clearCart(); addItem({ name: 'Swiss Water – bezkofeinowa', image: currentVariant.image, price: 0, size: selectedSize, grind: selectedGrind, quantity, variant: selectedVariant, isFreeTrialSample: true, }); setConfirmOpen(false); toast({ title: 'Produkt zastąpiony', description: 'Poprzedni produkt został zastąpiony.' }); }}>Zastąp</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-md lg:max-w-lg">
              <a href={currentVariant.image} className="block">
                <RawImg
                  image={currentVariant.image}
                  alt={`Swiss Water – bezkofeinowa - ${selectedVariant}`}
                  width="870"
                  height="1217"
                  className="w-full h-auto rounded-lg shadow-lg hover:shadow-xl transition-shadow"
                />
              </a>

              {/* Variant Selection */}
              <div className="mt-4">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Wariant opakowania:</h4>
                <div className="flex space-x-2">
                  {variants.map((variant) => (
                    <button
                      key={variant.name}
                      onClick={() => setSelectedVariant(variant.name)}
                      className={`relative w-16 h-20 rounded-md overflow-hidden border-2 transition-all ${
                        selectedVariant === variant.name
                          ? 'border-amber-500 ring-2 ring-amber-200'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      title={variant.name}
                    >
                      <RawImg
                        image={variant.image}
                        alt={variant.name}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:pl-8">
            {/* Free Trial Progress */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <div className="w-6 h-6 bg-amber-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-2">1</div>
                    <span className="text-amber-700 font-medium">Choose Coffee</span>
                  </div>
                  <div className="w-8 h-px bg-amber-300"></div>
                  <div className="flex items-center">
                    <div className="w-6 h-6 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-xs font-bold mr-2">2</div>
                    <span className="text-gray-600">Add to Cart</span>
                  </div>
                  <div className="w-8 h-px bg-gray-300"></div>
                  <div className="flex items-center">
                    <div className="w-6 h-6 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-xs font-bold mr-2">3</div>
                    <span className="text-gray-600">Complete Order</span>
                  </div>
                </div>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium text-gray-900 mb-6">
              Swiss Water – bezkofeinowa
            </h1>
            
            <div className="text-lg sm:text-xl text-amber-600 mb-6">
              <span className="font-medium bg-amber-100 px-3 py-1 rounded-full text-sm uppercase tracking-wide">Darmowa próbka</span>
            </div>

            <div className="mb-8 space-y-4">
              <p className="text-gray-600 leading-relaxed">
                Swiss Water decaffeinated coffee, ground only. Caffeine is removed using water and osmosis with no
                chemical solvents, preserving origin character. Expect a smooth body with cocoa, toasted nuts, and a
                gentle fruit sweetness.
              </p>
              <p className="text-gray-600 leading-relaxed">
                <strong className="text-gray-900">Flavor Profile:</strong> cocoa, hazelnut, mild berry, caramel.
              </p>
              <p className="text-gray-600 leading-relaxed">
                <strong className="text-gray-900">Brew Recommendations (ground coffee):</strong><br />
                Pour-over: 18 g coffee to 290–300 g water (about 1:16–1:16.5), 93–95°C, total brew 2:45–3:15.<br />
                Drip machine: 60 g per liter of water, medium grind, hot plate off after brew to avoid staling.<br />
                Espresso: 18 g in, 32–36 g out in 26–32 s at 93°C; adjust slightly finer to enhance sweetness common to decaf.
              </p>
              <p className="text-sm text-gray-500">
                <strong>Wybrany wariant:</strong> {selectedVariant} ({currentVariant.color})
              </p>
            </div>

            {/* Product Options */}
            
            {showSuccess && (
              <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-md">
                Darmowa próbka dodana do zamówienia! Otwórz koszyk, aby dokończyć.
              </div>
            )}

            <form className="mb-8" onSubmit={handleAddToCart}>
              <div className="space-y-4">
                <div className="text-sm text-gray-700">Waga: <span className="font-medium">340 g</span></div>
                <div className="text-sm text-gray-700">Mielenie: <span className="font-medium">Kawa mielona (średnie mielenie)</span></div>
              </div>

              <div className="flex items-center space-x-4 mt-8">
                <label htmlFor="quantity" className="sr-only">Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  id="quantity"
                  min="1"
                  max="10"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                  className="w-20 px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-center"
                />
                <button 
                  type="submit"
                  className="bg-gray-800 hover:bg-gray-900 text-amber-100 font-medium uppercase tracking-wide text-sm px-8 py-3 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-800 focus:ring-offset-2"
                >
                  Zamów darmową próbkę
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Dodatkowe informacje */}
        <div className="mt-16 pt-16 border-t border-gray-200">
          <div className="text-center mb-8">
            <h2 className="text-lg font-bold uppercase tracking-wider text-gray-800 border-b-2 border-gray-800 inline-block pb-2">
              Dodatkowe informacje
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-800 mb-2">Waga</h3>
              <p className="text-gray-600">340 g</p>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-800 mb-2">Mielenie</h3>
              <p className="text-gray-600">Kawa mielona (średnie mielenie)</p>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-800 mb-2">Harvest</h3>
              <p className="text-gray-600">October – December</p>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-800 mb-2">Kraj</h3>
              <p className="text-gray-600">Ethiopia</p>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-800 mb-2">Region</h3>
              <p className="text-gray-600">Halo Beriti Woreda, Gedeb District</p>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-800 mb-2">Altitude</h3>
              <p className="text-gray-600">1800-2200 meters</p>
            </div>
          </div>
        </div>

        {/* Powiązane produkty */}
        <section className="mt-16 pt-16 border-t border-gray-200">
          <h2 className="text-lg font-bold uppercase tracking-wider text-gray-800 text-center mb-8">
            Powiązane produkty
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center group">
              <Link to="/products/colombia-dark-roast" className="block">
                <RawImg
                  image="https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/2020/08/coffee-bag-01-600x839.jpg"
                  alt="Colombia Dark Roast"
                  className="w-full h-auto mb-4 group-hover:scale-105 transition-transform"
                />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Colombia Dark Roast</h3>
                <span className="text-sm text-amber-600 font-medium">Free Sample</span>
              </Link>
            </div>
            <div className="text-center group">
              <Link to="/products/french-roast" className="block">
                <RawImg
                  image="https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/2020/08/coffee-bag-03-600x839.jpg"
                  alt="French Roast"
                  className="w-full h-auto mb-4 group-hover:scale-105 transition-transform"
                />
                <h3 className="text-lg font-medium text-gray-900 mb-2">French Roast</h3>
                <span className="text-sm text-amber-600 font-medium">Free Sample</span>
              </Link>
            </div>
            <div className="text-center group">
              <Link to="/products/breakfast-blend" className="block">
                <RawImg
                  image="https://www.amayatheme.redsun.design/roastery/wp-content/uploads/sites/2/2020/08/coffee-04-600x839.jpg"
                  alt="Breakfast Blend"
                  className="w-full h-auto mb-4 group-hover:scale-105 transition-transform"
                />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Breakfast Blend</h3>
                <span className="text-sm text-amber-600 font-medium">Free Sample</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
