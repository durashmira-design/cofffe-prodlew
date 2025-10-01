import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '../hooks/use-mobile';
import { useCart } from '../context/CartContext';
import Cart from '../components/Cart';

const RawImg = ({ image, alt, loading, css, ...props }) => {
  return (
    <img 
      src={image} 
      alt={alt} 
      loading={loading} 
      style={css} 
      {...props} 
    />
  );
};

// Product data
const productData = [
  {
    id: 1,
    name: "Mixed Berry Bliss",
    shortDesc: "Premium natural sleep formula with delicious mixed berry flavor",
    image: "https://cdn.prod.website-files.com/67a213c5f2009abc920ea607/67a52ef7cf6e8d6ddd6ef354_mixed-berry-bliss-gummie-x-webflow-template.png",
    ingredients: ["Melatonin 3mg", "Chamomile Extract", "Passionflower", "L-Theanine", "Natural Berry Flavoring"],
    usage: "Take 1-2 gummies 30 minutes before bedtime. Do not exceed 2 gummies per day.",
    benefits: "Promotes deep, restful sleep without morning grogginess",
    variantId: "mixed-berry",
  },
  {
    id: 2,
    name: "Lavender Vanilla Dream",
    shortDesc: "Calming lavender and vanilla blend for peaceful nights",
    image: "https://cdn.prod.website-files.com/67a213c5f2009abc920ea607/67a52f02dc1a45cbe45e34c8_lavender-vanilla-dream-gummie-x-webflow-template.png",
    ingredients: ["Melatonin 5mg", "Lavender Oil", "Vanilla Extract", "Magnesium", "Organic Sugar"],
    usage: "Chew 1 gummy 45 minutes before sleep. Best taken on an empty stomach.",
    benefits: "Reduces stress and anxiety while promoting natural sleep cycles",
    variantId: "lavender-vanilla",
  },
  {
    id: 3,
    name: "Apple Cinnamon Comfort",
    shortDesc: "Warming apple cinnamon flavor with natural sleep aids",
    image: "https://cdn.prod.website-files.com/67a213c5f2009abc920ea607/67a52f0d41799ddac77d2503_apple-cinnamon-comfort-gummie-x-webflow-template.png",
    ingredients: ["Melatonin 2mg", "Apple Extract", "Cinnamon Bark", "Valerian Root", "Pectin"],
    usage: "Take 1-3 gummies 20 minutes before bedtime with water.",
    benefits: "Gentle sleep support with natural fruit flavors",
    variantId: "apple-cinnamon",
  },
  {
    id: 4,
    name: "Peach Mango Serenity",
    shortDesc: "Tropical fruit blend for ultimate relaxation",
    image: "https://cdn.prod.website-files.com/67a213c5f2009abc920ea607/67a52f17351dd7dbbddb3c9a_peach-mango-serenity-gummie-x-webflow-template.png",
    ingredients: ["Melatonin 4mg", "Peach Extract", "Mango Flavor", "GABA", "Lemon Balm"],
    usage: "Consume 1-2 gummies 30-60 minutes before desired sleep time.",
    benefits: "Fast-acting formula for quick sleep onset",
    variantId: "peach-mango",
  }
];

export default function Products() {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { cartItem, addToCart, replaceCartItem } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showReplaceModal, setShowReplaceModal] = useState(false);
  const [pendingProduct, setPendingProduct] = useState(null);

  const handleAddToCart = (product) => {
    const success = addToCart(product);
    if (!success) {
      setPendingProduct(product);
      setShowReplaceModal(true);
    }
  };

  const handleReplace = () => {
    if (pendingProduct) {
      replaceCartItem(pendingProduct);
      setShowReplaceModal(false);
      setPendingProduct(null);
    }
  };

  const getCartItemCount = () => {
    return cartItem ? 1 : 0;
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#fff" }}>
      {/* Header with Cart Icon */}
      <header
        style={{
          position: "sticky",
          top: 0,
          backgroundColor: "white",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          zIndex: 1000,
          padding: "20px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <button
              onClick={() => navigate('/')}
              style={{
                background: "none",
                border: "none",
                fontSize: "24px",
                cursor: "pointer",
                padding: "8px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "background-color 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(129, 134, 255, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              ←
            </button>
            {!isMobile && (
              <RawImg
                alt="Gummie Logo"
                image="https://cdn.prod.website-files.com/67a213c5f2009abc920ea5d1/67a25cedc68e0ac9b777aa9e_header-logo-gummie-x-webflow-template.svg"
                css={{ height: "40px", width: "auto" }}
              />
            )}
          </div>
          
          <nav style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <button onClick={() => navigate('/products')} style={{ background:'none', border:'none', color:'#10103E', fontWeight:700, cursor:'pointer' }}>Assortment</button>
            <button onClick={() => navigate('/learn-more')} style={{ background:'none', border:'none', color:'#10103E', fontWeight:700, cursor:'pointer' }}>About</button>
            <button onClick={() => navigate('/faq')} style={{ background:'none', border:'none', color:'#10103E', fontWeight:700, cursor:'pointer' }}>FAQ</button>
          </nav>

          <button
            onClick={() => setIsCartOpen(true)}
            style={{
              position: "relative",
              background: "none",
              border: "none",
              fontSize: "24px",
              cursor: "pointer",
              padding: "10px",
            }}
          >
            🛒
            {getCartItemCount() > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "5px",
                  right: "5px",
                  backgroundColor: "#8186FF",
                  color: "white",
                  borderRadius: "50%",
                  width: "20px",
                  height: "20px",
                  fontSize: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "600",
                }}
              >
                {getCartItemCount()}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ padding: "40px 20px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          {/* Title Section */}
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h1
              style={{
                fontSize: "48px",
                fontWeight: "900",
                color: "#8186FF",
                marginBottom: "20px",
                textShadow: "0 2px 4px rgba(0,0,0,0.1)",
              }}
            >
              Choose Your FREE Sleep Solution
            </h1>
            <p
              style={{
                fontSize: "18px",
                color: "#666",
                maxWidth: "600px",
                margin: "0 auto",
                lineHeight: "1.6",
              }}
            >
              Select one premium sleep gummy bottle absolutely free. All products are professionally formulated with natural ingredients.
            </p>
          </div>

          {/* Products Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "30px",
              marginBottom: "60px",
            }}
          >
            {productData.map((product) => (
              <div
                key={product.id}
                style={{
                  backgroundColor: "#f8f9fa",
                  borderRadius: "20px",
                  padding: "30px",
                  textAlign: "center",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                  transition: "transform 0.2s ease-out, box-shadow 0.2s ease-out",
                  cursor: "default",
                  willChange: "transform, box-shadow",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.1)";
                }}
              >
                <div style={{ marginBottom: "20px" }}>
                  <button
                    type="button"
                    onClick={() => navigate(`/learn-more?flavor=${product.variantId}`)}
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      cursor: "pointer",
                      width: "100%",
                    }}
                    aria-label={`View details about ${product.name}`}
                  >
                    <RawImg
                      alt={product.name}
                      image={product.image}
                      css={{
                        width: "150px",
                        height: "auto",
                        margin: "0 auto",
                        display: "block",
                        filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.15))",
                        transition: "transform 0.2s ease",
                      }}
                    />
                  </button>
                </div>

                <h3
                  style={{
                    fontSize: "20px",
                    fontWeight: "800",
                    color: "#333",
                    marginBottom: "10px",
                  }}
                >
                  {product.name}
                </h3>

                <p
                  style={{
                    fontSize: "14px",
                    color: "#666",
                    marginBottom: "15px",
                    lineHeight: "1.5",
                  }}
                >
                  {product.shortDesc}
                </p>


                <button
                  onClick={() => handleAddToCart(product)}
                  disabled={cartItem && cartItem.id === product.id}
                  style={{
                    width: "100%",
                    backgroundColor: cartItem && cartItem.id === product.id ? "#ddd" : "#8186FF",
                    color: "white",
                    border: "none",
                    borderRadius: "30px",
                    padding: "15px 20px",
                    fontSize: "16px",
                    fontWeight: "600",
                    cursor: cartItem && cartItem.id === product.id ? "not-allowed" : "pointer",
                    transition: "background-color 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    if (!(cartItem && cartItem.id === product.id)) {
                      e.currentTarget.style.backgroundColor = "#7176F0";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!(cartItem && cartItem.id === product.id)) {
                      e.currentTarget.style.backgroundColor = "#8186FF";
                    }
                  }}
                >
                  {cartItem && cartItem.id === product.id ? "In Cart" : "Add to Cart"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Cart Component */}
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Replace Product Modal */}
      {showReplaceModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 10001,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "20px",
              padding: "30px",
              maxWidth: "400px",
              width: "100%",
              textAlign: "center",
            }}
          >
            <h3 style={{ fontSize: "20px", fontWeight: "800", marginBottom: "15px", color: "#333" }}>
              Product Already Selected
            </h3>
            <p style={{ fontSize: "16px", color: "#666", marginBottom: "25px" }}>
              You already have a product in your cart. You can only replace it with a different one.
            </p>
            <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
              <button
                onClick={handleReplace}
                style={{
                  backgroundColor: "#8186FF",
                  color: "white",
                  border: "none",
                  borderRadius: "30px",
                  padding: "12px 25px",
                  fontSize: "14px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Replace
              </button>
              <button
                onClick={() => {
                  setShowReplaceModal(false);
                  setPendingProduct(null);
                }}
                style={{
                  backgroundColor: "transparent",
                  color: "#666",
                  border: "1px solid #ddd",
                  borderRadius: "30px",
                  padding: "12px 25px",
                  fontSize: "14px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
