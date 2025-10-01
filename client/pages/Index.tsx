import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Cart from "../components/Cart";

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

// Responsive hook with resize + orientation support
const getScreenSize = () => {
  const width = typeof window !== 'undefined' ? window.innerWidth : 1200;
  if (width < 640) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
};

const useResponsive = () => {
  const [screenSize, setScreenSize] = useState(() => getScreenSize());

  useEffect(() => {
    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScreenSize(getScreenSize()));
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    onResize();

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return screenSize;
};

// Пр��стой контейнер БЕЗ анимаций
const SimpleSection = ({ children, className = "" }) => {
  return (
    <div
      style={{
        width: '100%',
        overflowWrap: 'break-word',
        wordWrap: 'break-word',
        hyphens: 'auto',
        boxSizing: 'border-box',
      }}
      className={className}
    >
      {children}
    </div>
  );
};

// Animated count-up number component
function CountUpNumber({ to, duration = 1400 }: { to: number; duration?: number }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = easeOutCubic(progress);
      const next = Math.round(eased * to);
      setVal(next);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, duration]);

  return <span>{new Intl.NumberFormat().format(val)}</span>;
}

const SHARED_INGREDIENTS = ["Melatonin", "Chamomile", "Valerian root", "Magnesium"];

// Product card data
const productData = [
  {
    id: 1,
    name: "Premium natural sleep formula",
    flavor: "Mixed Berry",
    shortDesc: "with delicious Mixed Berry flavor",
    image: "https://cdn.prod.website-files.com/67a213c5f2009abc920ea607/67a52ef7cf6e8d6ddd6ef354_mixed-berry-bliss-gummie-x-webflow-template.png",
    ingredients: SHARED_INGREDIENTS,
    usage: "Take 1-2 gummies 30 minutes before bedtime. Do not exceed 2 gummies per day.",
    benefits: "Promotes deep, restful sleep without morning grogginess"
  },
  {
    id: 2,
    name: "Premium natural sleep formula",
    flavor: "Lavender Vanilla",
    shortDesc: "with calming Lavender Vanilla flavor",
    image: "https://cdn.prod.website-files.com/67a213c5f2009abc920ea607/67a52f02dc1a45cbe45e34c8_lavender-vanilla-dream-gummie-x-webflow-template.png",
    ingredients: SHARED_INGREDIENTS,
    usage: "Chew 1 gummy 45 minutes before sleep. Best taken on an empty stomach.",
    benefits: "Reduces stress and anxiety while promoting natural sleep cycles"
  },
  {
    id: 3,
    name: "Premium natural sleep formula",
    flavor: "Apple Cinnamon",
    shortDesc: "with warming Apple Cinnamon flavor",
    image: "https://cdn.prod.website-files.com/67a213c5f2009abc920ea607/67a52f0d41799ddac77d2503_apple-cinnamon-comfort-gummie-x-webflow-template.png",
    ingredients: SHARED_INGREDIENTS,
    usage: "Take 1-3 gummies 20 minutes before bedtime with water.",
    benefits: "Gentle sleep support with natural fruit flavors"
  },
  {
    id: 4,
    name: "Premium natural sleep formula",
    flavor: "Peach Mango",
    shortDesc: "with tropical Peach Mango flavor",
    image: "https://cdn.prod.website-files.com/67a213c5f2009abc920ea607/67a52f17351dd7dbbddb3c9a_peach-mango-serenity-gummie-x-webflow-template.png",
    ingredients: SHARED_INGREDIENTS,
    usage: "Consume 1-2 gummies 30-60 minutes before desired sleep time.",
    benefits: "Fast-acting formula for quick sleep onset"
  }
];

const ProductCard = ({ product, index }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const screenSize = useResponsive();

  const isMobile = screenSize === 'mobile';

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFlipped(!isFlipped);
  };

  return (
    <div
      style={{
        perspective: "1000px",
        height: "100%",
        minHeight: isMobile ? "320px" : "380px",
        width: "100%",
        maxWidth: "100%",
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      <div
        onClick={handleClick}
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          minHeight: isMobile ? "320px" : "380px",
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          transition: "none",
          cursor: "pointer",
        }}
      >
        {/* Front Side */}
        <div
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backfaceVisibility: "hidden",
            backgroundColor: "rgb(247, 246, 255)",
            borderRadius: isMobile ? "20px" : "30px",
            padding: isMobile ? "16px" : "24px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
            transform: "rotateY(0deg)",
            boxSizing: "border-box",
            overflow: "hidden",
          }}
        >
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ textAlign: "center", marginBottom: isMobile ? "12px" : "16px" }}>
              <RawImg
                alt={product.name}
                image={product.image}
                css={{
                  maxWidth: isMobile ? "50%" : "55%",
                  height: "auto",
                  margin: "0 auto",
                  display: "block",
                }}
              />
            </div>
            <h3
              style={{
                fontSize: isMobile ? "16px" : "20px",
                fontWeight: "800",
                color: "rgb(16, 10, 62)",
                marginBottom: "8px",
                textAlign: "center",
                lineHeight: "1.2",
                overflowWrap: "break-word",
                wordWrap: "break-word",
                hyphens: "auto",
              }}
            >
              {product.name}
            </h3>
            <p
              style={{
                fontSize: isMobile ? "12px" : "13px",
                color: "rgb(107, 114, 128)",
                fontWeight: "600",
                textAlign: "center",
                lineHeight: "1.4",
                overflowWrap: "break-word",
                wordWrap: "break-word",
                hyphens: "auto",
                margin: "0",
              }}
            >
              {product.shortDesc}
            </p>
          </div>
          <div style={{ textAlign: "center", marginTop: "12px", flexShrink: 0 }}>
            <div
              style={{
                backgroundColor: "rgb(129, 134, 255)",
                color: "white",
                padding: isMobile ? "6px 12px" : "8px 16px",
                borderRadius: "16px",
                fontSize: isMobile ? "10px" : "12px",
                fontWeight: "600",
                display: "inline-block",
                lineHeight: "1.2",
              }}
            >
              Tap to see details
            </div>
          </div>
        </div>

        {/* Back Side */}
        <div
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backfaceVisibility: "hidden",
            backgroundColor: "rgb(16, 10, 62)",
            borderRadius: isMobile ? "20px" : "30px",
            padding: isMobile ? "12px" : "20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            transform: "rotateY(180deg)",
            color: "white",
            boxSizing: "border-box",
            overflow: "auto",
          }}
        >
          <div style={{ flex: 1, overflow: "auto" }}>
            <h3
              style={{
                fontSize: isMobile ? "14px" : "16px",
                fontWeight: "800",
                marginBottom: "8px",
                textAlign: "center",
                color: "white",
                lineHeight: "1.2",
                overflowWrap: "break-word",
                wordWrap: "break-word",
                hyphens: "auto",
              }}
            >
              {product.name}
            </h3>
            
            <div style={{ marginBottom: "8px", overflow: "hidden" }}>
              <h4
                style={{
                  fontSize: isMobile ? "11px" : "12px",
                  fontWeight: "700",
                  marginBottom: "4px",
                  color: "rgb(129, 134, 255)",
                  lineHeight: "1.2",
                }}
              >
                Ingredients:
              </h4>
              <ul style={{ 
                fontSize: isMobile ? "9px" : "10px",
                lineHeight: "1.3", 
                paddingLeft: "12px",
                margin: "0",
                overflowWrap: "break-word",
                wordWrap: "break-word"
              }}>
                {product.ingredients.slice(0, isMobile ? 3 : 5).map((ingredient, i) => (
                  <li key={i} style={{ marginBottom: "1px", overflowWrap: "break-word" }}>{ingredient}</li>
                ))}
                {product.ingredients.length > (isMobile ? 3 : 5) && (
                  <li style={{ fontSize: isMobile ? "8px" : "9px", opacity: 0.8 }}>+ more...</li>
                )}
              </ul>
            </div>

            <div style={{ marginBottom: "8px", overflow: "hidden" }}>
              <h4
                style={{
                  fontSize: isMobile ? "11px" : "12px",
                  fontWeight: "700",
                  marginBottom: "4px",
                  color: "rgb(129, 134, 255)",
                  lineHeight: "1.2",
                }}
              >
                How to Use:
              </h4>
              <p style={{ 
                fontSize: isMobile ? "9px" : "10px",
                lineHeight: "1.3",
                margin: "0",
                overflowWrap: "break-word",
                wordWrap: "break-word",
                hyphens: "auto"
              }}>
                {product.usage}
              </p>
            </div>

            <div style={{ overflow: "hidden" }}>
              <h4
                style={{
                  fontSize: isMobile ? "11px" : "12px",
                  fontWeight: "700",
                  marginBottom: "4px",
                  color: "rgb(129, 134, 255)",
                  lineHeight: "1.2",
                }}
              >
                Benefits:
              </h4>
              <p style={{ 
                fontSize: isMobile ? "9px" : "10px",
                lineHeight: "1.3",
                margin: "0",
                overflowWrap: "break-word",
                wordWrap: "break-word",
                hyphens: "auto"
              }}>
                {product.benefits}
              </p>
            </div>
          </div>
          
          <div style={{ textAlign: "center", marginTop: "8px", flexShrink: 0 }}>
            <div
              style={{
                backgroundColor: "rgb(129, 134, 255)",
                color: "white",
                padding: "4px 8px",
                borderRadius: "12px",
                fontSize: isMobile ? "8px" : "9px",
                fontWeight: "600",
                display: "inline-block",
                lineHeight: "1.2",
              }}
            >
              Tap to go back
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Index() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const screenSize = useResponsive();
  const navigate = useNavigate();
  const { cartItem } = useCart();
  const productsSectionRef = useRef(null);

  const scrollToProducts = () => {
    if (productsSectionRef.current) {
      productsSectionRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  const getCartItemCount = () => {
    return cartItem ? 1 : 0;
  };

  const isMobile = screenSize === 'mobile';
  const isTablet = screenSize === 'tablet';

  return (
    <div
      style={{
        color: "rgb(2, 8, 23)",
        backgroundColor: "rgb(255, 255, 255)",
        font: '400 14px/1.5 ui-sans-serif, system-ui, sans-serif',
        width: "100%",
        maxWidth: "100vw",
        overflowX: "hidden",
        boxSizing: "border-box",
      }}
    >
      <section
        style={{
          backgroundColor: "rgb(255, 255, 255)",
          padding: isMobile ? "10px" : isTablet ? "15px" : "20px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            backgroundColor: "rgb(236, 234, 254)",
            borderRadius: isMobile ? "20px" : "40px",
            maxWidth: "100%",
            overflowX: "hidden",
            overflowY: "hidden",
            position: "relative",
            zIndex: "1",
            margin: "0 auto",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              backgroundColor: "rgb(16, 10, 62)",
              color: "rgb(255, 255, 255)",
              overflowX: "hidden",
              overflowY: "hidden",
              position: "relative",
              width: "100%",
              fontWeight: 400,
            }}
          >
            <div
              style={{
                alignItems: "center",
                display: "flex",
                gap: "14px",
                justifyContent: "center",
                textAlign: "center",
                padding: "12px 0",
                flexWrap: "wrap",
                boxSizing: "border-box",
                fontWeight: 400,
              }}
            />
          </div>

          {/* Header with logo and cart */}
          <SimpleSection >
            <div
              role="banner"
              style={{
                position: "relative",
                width: "100%",
                zIndex: "1000",
                padding: isMobile ? "12px 0" : "24px 0",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  maxWidth: "1272px",
                  margin: "0 auto",
                  padding: isMobile ? "0 12px" : "0 24px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "16px",
                  boxSizing: "border-box",
                }}
              >
                <div style={{ display:'flex', alignItems:'center', gap: '10px' }}>
                  <div style={{ maxWidth: isMobile ? "100px" : "140px" }}>
                    <div style={{ display: "inline-block", maxWidth: "100%" }}>
                      <RawImg
                        alt="Gummie Logo"
                        image="https://cdn.prod.website-files.com/67a213c5f2009abc920ea5d1/67a25cedc68e0ac9b777aa9e_header-logo-gummie-x-webflow-template.svg"
                        css={{ display: "inline-block", maxWidth: "100%", verticalAlign: "middle" }}
                      />
                    </div>
                  </div>
                  <button
                    onClick={() => navigate('/products')}
                    style={{ display: isMobile ? 'inline-flex' : 'none', background:'rgba(255,255,255,0.9)', border:'1px solid #E5E7EB', borderRadius:8, padding:'6px 10px', fontWeight:700, cursor:'pointer' }}
                  >Menu</button>
                </div>

                {/* Nav */}
                <nav style={{ display: isMobile ? 'none' : 'flex', gap: '20px', alignItems: 'center' }}>
                  <button onClick={() => navigate('/products')} style={{ background:'none', border:'none', color:'#10103E', fontWeight:700, cursor:'pointer' }}>Assortment</button>
                  <button onClick={() => navigate('/learn-more')} style={{ background:'none', border:'none', color:'#10103E', fontWeight:700, cursor:'pointer' }}>About</button>
                  <button onClick={() => navigate('/faq')} style={{ background:'none', border:'none', color:'#10103E', fontWeight:700, cursor:'pointer' }}>FAQ</button>
                </nav>

                {/* Cart Icon */}
                <button
                  onClick={() => setIsCartOpen(true)}
                  style={{
                    position: "relative",
                    background: "none",
                    border: "none",
                    fontSize: isMobile ? "20px" : "24px",
                    cursor: "pointer",
                    padding: "8px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                >
                  🛒
                  {getCartItemCount() > 0 && (
                    <span
                      style={{
                        position: "absolute",
                        top: "2px",
                        right: "2px",
                        backgroundColor: "#8186FF",
                        color: "white",
                        borderRadius: "50%",
                        width: isMobile ? "16px" : "18px",
                        height: isMobile ? "16px" : "18px",
                        fontSize: isMobile ? "10px" : "11px",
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
            </div>
          </SimpleSection>

          {/* Hero Section */}
          <SimpleSection >
            <div style={{ 
              marginTop: isMobile ? "24px" : "48px", 
              boxSizing: "border-box",
              position: "relative",
              zIndex: "10",
            }}>
              <div
                style={{
                  maxWidth: "1272px",
                  margin: "0 auto",
                  padding: isMobile ? "0 12px" : "0 24px",
                  boxSizing: "border-box",
                }}
              >
                <div style={{ maxWidth: "760px", margin: "0 auto", boxSizing: "border-box" }}>
                  <div style={{ textAlign: "center" }}>
                    <h1
                      style={{
                        color: "rgb(16, 10, 62)",
                        fontSize: isMobile ? "28px" : isTablet ? "40px" : "60px",
                        letterSpacing: "-0.02em",
                        lineHeight: "1.1",
                        textAlign: "center",
                        fontWeight: "bold",
                        marginBottom: isMobile ? "12px" : "16px",
                        overflowWrap: "break-word",
                        wordWrap: "break-word",
                        hyphens: "auto",
                        position: "relative",
                        zIndex: "10",
                      }}
                    >
                      Try our product FREE with FREE shipping
                    </h1>
                    <div style={{ 
                      marginTop: isMobile ? "12px" : "16px", 
                      textAlign: "center",
                      position: "relative",
                      zIndex: "10",
                    }}>
                      <div style={{ maxWidth: "640px", textAlign: "center", margin: "0 auto", boxSizing: "border-box" }}>
                        <p
                          style={{
                            textAlign: "center",
                            fontSize: isMobile ? "14px" : isTablet ? "16px" : "18px",
                            lineHeight: "1.6",
                            fontWeight: "500",
                            padding: isMobile ? "0 12px" : "0 20px",
                            overflowWrap: "break-word",
                            wordWrap: "break-word",
                            hyphens: "auto",
                            margin: "0",
                            boxSizing: "border-box",
                            position: "relative",
                            zIndex: "10",
                          }}
                        >
                          Experience premium sleep gummies crafted with natural ingredients and scientifically proven formulations. Each carefully designed formula helps you achieve deeper, more restful sleep.
                        </p>
                      </div>
                    </div>
                    <div style={{ 
                      marginTop: isMobile ? "20px" : "24px", 
                      textAlign: "center",
                      position: "relative",
                      zIndex: "10",
                    }}>
                      <div
                        style={{
                          alignItems: "center",
                          display: "flex",
                          gap: isMobile ? "12px" : "16px",
                          justifyContent: "center",
                          textAlign: "center",
                          flexWrap: "wrap",
                          position: "relative",
                          zIndex: "10",
                        }}
                      >
                        <button
                          type="button"
                          onClick={scrollToProducts}
                          style={{
                            alignItems: "center",
                            backgroundColor: "rgb(129, 134, 255)",
                            borderRadius: "300px",
                            color: "rgb(255, 255, 255)",
                            cursor: "pointer",
                            display: "flex",
                            gap: "8px",
                            justifyContent: "center",
                            lineHeight: "1.5",
                            minHeight: isMobile ? "40px" : "48px",
                            textAlign: "center",
                            transitionDuration: "0.3s",
                            transitionProperty: "transform",
                            padding: isMobile ? "8px 20px" : "12px 40px",
                            border: "1px solid rgb(129, 134, 255)",
                            fontSize: isMobile ? "14px" : "16px",
                            fontWeight: "600",
                          }}
                        >
                          Try now
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate('/learn-more')}
                          style={{
                            color: "rgb(16, 10, 62)",
                            cursor: "pointer",
                            display: "flex",
                            gap: "8px",
                            lineHeight: "1.5",
                            textAlign: "center",
                            transitionDuration: "0.3s",
                            transitionProperty: "color",
                            fontSize: isMobile ? "14px" : "16px",
                            alignItems: "center",
                            backgroundColor: "transparent",
                            border: "none",
                          }}
                        >
                          <div>Learn more</div>
                          <div>→</div>
                        </button>
                      </div>
                      <div style={{ marginTop: isMobile ? "8px" : "12px", textAlign: "center" }}>
                        <div style={{ display: "inline-flex", gap: isMobile ? "10px" : "14px", alignItems: "baseline", color: "#10103E", fontSize: isMobile ? "14px" : isTablet ? "16px" : "18px" }}>
                          <span>Limit:</span>
                          <span style={{ fontWeight: 900, fontSize: isMobile ? "18px" : isTablet ? "22px" : "26px" }}>
                            <CountUpNumber to={1000} duration={1400} />
                          </span>
                          <span style={{ opacity: 0.5 }}>•</span>
                          <span>Remaining:</span>
                          <span style={{ fontWeight: 900, fontSize: isMobile ? "18px" : isTablet ? "22px" : "26px" }}>
                            <CountUpNumber to={278} duration={1400} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SimpleSection>

          {/* Hero Image */}
          <SimpleSection >
            <div
              style={{
                marginTop: isMobile ? "20px" : "40px",
                overflowX: "hidden",
                overflowY: "hidden",
                position: "relative",
                zIndex: "1",
                textAlign: "center",
                padding: isMobile ? "20px 10px" : "40px 20px",
              }}
            >
              {/* Free Bottle Text */}
              <h2
                style={{
                  color: "#8186FF",
                  fontSize: isMobile ? "24px" : isTablet ? "36px" : "48px",
                  fontWeight: "900",
                  letterSpacing: "-0.02em",
                  lineHeight: "1.2",
                  textAlign: "center",
                  marginBottom: isMobile ? "20px" : "30px",
                  textShadow: "0 2px 4px rgba(0,0,0,0.1)",
                }}
              >
Get 1 FREE bottle of your choice!
              </h2>

              {/* Product Bottles Row */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: isMobile ? "10px" : "20px",
                  flexWrap: "wrap",
                  marginTop: isMobile ? "20px" : "30px",
                }}
              >
                {productData.map((product, index) => (
                  <div
                    key={product.id}
                    style={{
                      flex: isMobile ? "0 0 calc(50% - 5px)" : "0 0 auto",
                      maxWidth: isMobile ? "120px" : "180px",
                      textAlign: "center",
                    }}
                  >
                    <RawImg
                      alt={product.name}
                      image={product.image}
                      css={{
                        width: "100%",
                        height: "auto",
                        maxWidth: isMobile ? "120px" : "180px",
                        filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.15))",
                        transition: "transform 0.3s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = "scale(1.05)";
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = "scale(1)";
                      }}
                    />
                    <p
                      style={{
                        marginTop: isMobile ? "8px" : "12px",
                        fontSize: isMobile ? "10px" : "12px",
                        fontWeight: "600",
                        color: "#666",
                        lineHeight: "1.3",
                      }}
                    >
                      {product.flavor}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </SimpleSection>
        </div>
      </section>

      {/* Features Section */}
      <SimpleSection>
        <section
          style={{
            backgroundColor: "rgb(255, 255, 255)",
            padding: isMobile ? "60px 0" : "120px 0",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              maxWidth: "1272px",
              margin: "0 auto",
              padding: isMobile ? "0 12px" : "0 24px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                display: "grid",
                gap: isMobile ? "24px" : "48px",
                gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
                gridTemplateRows: "auto",
                alignItems: "center",
                width: "100%",
                overflow: "hidden",
                boxSizing: "border-box",
              }}
            >
              <div style={{ 
                alignSelf: "center", 
                maxWidth: "460px",
                width: "100%",
                overflow: "hidden",
                padding: isMobile ? "0 8px" : "0 16px",
                boxSizing: "border-box",
              }}>
                <RawImg
                  loading="eager"
                  alt="Melatonin Icon"
                  image="https://cdn.prod.website-files.com/67a213c5f2009abc920ea5d1/67a3a48e21d4edc53677a4e7_melatonin-icon-gummie-x-webflow-template.svg"
                  style={{ display: "inline-block", maxWidth: isMobile ? "40px" : "60px", verticalAlign: "middle" }}
                />
                <div style={{ marginTop: isMobile ? "12px" : "24px" }}>
                  <h2
                    style={{
                      color: "rgb(16, 10, 62)",
                      fontSize: isMobile ? "24px" : isTablet ? "36px" : "48px",
                      letterSpacing: "-0.03em",
                      lineHeight: "1.25",
                      overflowWrap: "break-word",
                      wordWrap: "break-word",
                      hyphens: "auto",
                    }}
                  >
                    Harnessing nature for restful nights
                  </h2>
                </div>
                <div style={{ marginTop: isMobile ? "8px" : "12px" }}>
                  <p style={{ 
                    fontSize: isMobile ? "14px" : "16px", 
                    lineHeight: "1.6",
                    overflowWrap: "break-word",
                    wordWrap: "break-word",
                    hyphens: "auto",
                    margin: "0",
                  }}>
                    Lorem ipsum dolor sit amet consectetur fusce ut viverra leo
                    felis urna libero risus viverra ullamcorper ut id venenatis
                    orci tincidunt semper.
                  </p>
                </div>
                <div style={{ marginTop: isMobile ? "16px" : "24px" }}>
                  <div
                    style={{
                      alignItems: "center",
                      display: "flex",
                      gap: isMobile ? "12px" : "16px",
                      justifyContent: "flex-start",
                      flexWrap: "wrap",
                    }}
                  >
                    <button
                      type="button"
                      onClick={scrollToProducts}
                      style={{
                        alignItems: "center",
                        backgroundColor: "rgb(129, 134, 255)",
                        borderRadius: "300px",
                        color: "rgb(255, 255, 255)",
                        cursor: "pointer",
                        display: "flex",
                        gap: "8px",
                        justifyContent: "center",
                        lineHeight: "1.5",
                        minHeight: isMobile ? "40px" : "48px",
                        textAlign: "center",
                        transitionDuration: "0.3s",
                        transitionProperty: "transform",
                        padding: isMobile ? "8px 20px" : "12px 40px",
                        border: "1px solid rgb(129, 134, 255)",
                        fontSize: isMobile ? "14px" : "16px",
                        fontWeight: "600",
                      }}
                    >
                      Try now
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/learn-more')}
                      style={{
                        color: "rgb(16, 10, 62)",
                        cursor: "pointer",
                        display: "flex",
                        gap: "8px",
                        lineHeight: "1.5",
                        transitionDuration: "0.3s",
                        transitionProperty: "color",
                        fontSize: isMobile ? "14px" : "16px",
                        alignItems: "center",
                        backgroundColor: "transparent",
                        border: "none",
                      }}
                    >
                      <div>Learn more</div>
                      <div>→</div>
                    </button>
                  </div>
                </div>
              </div>
              <div style={{ 
                alignSelf: "stretch", 
                justifySelf: "end", 
                maxWidth: "560px", 
                width: "100%",
                overflow: "hidden",
                minHeight: "200px",
                boxSizing: "border-box",
              }}>
                <RawImg
                  loading="eager"
                  alt="Nature Image"
                  image="https://cdn.prod.website-files.com/67a213c5f2009abc920ea5d1/67a3a5a9a958597831034e12_harnessing-nature-for-restful-nights-gummie-x-webflow-template-p-1080.jpg"
                  style={{
                    borderRadius: isMobile ? "20px" : "40px",
                    display: "inline-block",
                    height: "100%",
                    maxWidth: "100%",
                    objectFit: "cover",
                    verticalAlign: "middle",
                    width: "100%",
                  }}
                />
              </div>
            </div>
          </div>
        </section>
      </SimpleSection>

      {/* Ingredients Section */}
      <SimpleSection>
        <section
          style={{
            backgroundColor: "rgb(255, 255, 255)",
            marginTop: "-5px",
            padding: isMobile ? "0 12px" : "0 24px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              backgroundColor: "rgb(255, 248, 240)",
              borderRadius: isMobile ? "20px" : "40px",
              maxWidth: "100%",
              overflowX: "hidden",
              overflowY: "hidden",
              position: "relative",
              margin: isMobile ? "-45px auto 0" : "-90px auto 0",
              padding: isMobile ? "70px 0" : "140px 0",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                maxWidth: "1272px",
                margin: "0 auto",
                padding: isMobile ? "0 12px" : "0 24px",
                boxSizing: "border-box",
              }}
            >
              <div style={{ maxWidth: "640px", margin: "0 auto", boxSizing: "border-box" }}>
                <div style={{ position: "relative", zIndex: "1" }}>
                  <div style={{ textAlign: "center" }}>
                    <h2
                      style={{
                        color: "rgb(16, 10, 62)",
                        fontSize: isMobile ? "24px" : isTablet ? "36px" : "48px",
                        letterSpacing: "-0.03em",
                        lineHeight: "1.25",
                        textAlign: "center",
                        overflowWrap: "break-word",
                        wordWrap: "break-word",
                        hyphens: "auto",
                      }}
                    >
                      Meet the ingredients behind your dreams
                    </h2>
                    <div style={{ marginTop: isMobile ? "8px" : "12px", textAlign: "center" }}>
                      <p style={{ 
                        textAlign: "center", 
                        fontSize: isMobile ? "14px" : "16px", 
                        lineHeight: "1.6",
                        overflowWrap: "break-word",
                        wordWrap: "break-word",
                        hyphens: "auto",
                        margin: "0",
                      }}>
                        Lorem ipsum dolor sit amet consectetur fusce ut viverra
                        leo felis urna libero risus viverra ullamcorper ut id
                        venenatis orci tincidunt semper.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: "grid",
                  gap: isMobile ? "20px" : "32px",
                  gridTemplateColumns: isMobile ? "1fr 1fr" : isTablet ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
                  gridTemplateRows: "auto",
                  justifyContent: "center",
                  position: "relative",
                  width: "100%",
                  maxWidth: "100%",
                  zIndex: "1",
                  margin: "16px 0 40px",
                  overflow: "hidden",
                  boxSizing: "border-box",
                }}
              >
                {[
                  { name: "Melatonin", image: "https://cdn.prod.website-files.com/67a213c5f2009abc920ea5d1/67a3a48e21d4edc53677a4e7_melatonin-icon-gummie-x-webflow-template.svg" },
                  { name: "Valerian root", image: "https://cdn.prod.website-files.com/67a213c5f2009abc920ea5d1/67a3aa996292c4acf1ca37db_valerian-gummie-x-webflow-template.svg" },
                  { name: "Chamomile", image: "https://cdn.prod.website-files.com/67a213c5f2009abc920ea5d1/67a3aa99c3bf956b5ab676dc_chamomile-gummie-x-webflow-template.svg" },
                  { name: "Magnesium", image: "https://cdn.prod.website-files.com/67a213c5f2009abc920ea5d1/67a3aa999e6459eb21a1e219_magnesium-gummie-x-webflow-template.svg" }
                ].map((ingredient, index) => (
                  <SimpleSection key={index} >
                    <div
                      style={{
                        alignItems: "center",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        textAlign: "center",
                        boxSizing: "border-box",
                      }}
                    >
                      <RawImg
                        loading="eager"
                        alt={`${ingredient.name} Icon`}
                        image={ingredient.image}
                        style={{
                          maxWidth: isMobile ? "40px" : "60px",
                          textAlign: "center",
                          verticalAlign: "middle",
                        }}
                      />
                      <div style={{ marginTop: isMobile ? "8px" : "16px", textAlign: "center" }}>
                        <h3
                          style={{
                            color: "rgb(16, 10, 62)",
                            fontSize: isMobile ? "16px" : isTablet ? "20px" : "24px",
                            letterSpacing: "-0.03em",
                            lineHeight: "1.25",
                            textAlign: "center",
                            overflowWrap: "break-word",
                            wordWrap: "break-word",
                            hyphens: "auto",
                          }}
                        >
                          {ingredient.name}
                        </h3>
                      </div>
                      <div style={{ marginTop: "4px", textAlign: "center" }}>
                        <p style={{ 
                          textAlign: "center", 
                          fontSize: isMobile ? "11px" : "13px", 
                          lineHeight: "1.4",
                          overflowWrap: "break-word",
                          wordWrap: "break-word",
                          hyphens: "auto",
                          margin: "0",
                        }}>
                          Eu viverra malesuada pulvinar potenti maecenas lobortis in
                          in ultrices aliquet urna lectus.
                        </p>
                      </div>
                    </div>
                  </SimpleSection>
                ))}
              </div>
            </div>
          </div>
        </section>
      </SimpleSection>

      {/* How to Get Free Products Section */}
      <SimpleSection >
        <section
          ref={productsSectionRef}
          style={{
            paddingBottom: isMobile ? "40px" : "80px",
            paddingTop: isMobile ? "40px" : "80px",
            backgroundColor: "rgb(255, 255, 255)",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              marginLeft: "auto",
              marginRight: "auto",
              maxWidth: "1272px",
              paddingLeft: isMobile ? "12px" : "24px",
              paddingRight: isMobile ? "12px" : "24px",
              boxSizing: "border-box",
            }}
          >
            <div style={{ textAlign: "center", marginBottom: isMobile ? "30px" : "60px" }}>
              <h2
                style={{
                  color: "rgb(16, 10, 62)",
                  fontSize: isMobile ? "24px" : isTablet ? "36px" : "48px",
                  fontWeight: "800",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.25",
                  marginBottom: isMobile ? "12px" : "16px",
                  overflowWrap: "break-word",
                  wordWrap: "break-word",
                  hyphens: "auto",
                }}
              >
                How to Get Your FREE Sleep Supplements
              </h2>
              <p
                style={{
                  fontSize: isMobile ? "14px" : isTablet ? "16px" : "18px",
                  color: "rgb(107, 114, 128)",
                  fontWeight: "600",
                  maxWidth: "600px",
                  margin: "0 auto",
                  lineHeight: "1.6",
                  overflowWrap: "break-word",
                  wordWrap: "break-word",
                  hyphens: "auto",
                }}
              >
                Follow these simple steps to receive your free trial with no hidden costs or commitments.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr" : isTablet ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
                gap: isMobile ? "16px" : "32px",
                marginBottom: isMobile ? "40px" : "80px",
                width: "100%",
                maxWidth: "100%",
                overflow: "hidden",
                boxSizing: "border-box",
              }}
            >
              {[
                {
                  number: "1",
                  title: "Choose Product",
                  description: "Select your preferred sleep supplement from our premium collection"
                },
                {
                  number: "2", 
                  title: "Enter Address",
                  description: "Provide your shipping address for free delivery to your doorstep"
                },
                {
                  number: "3",
                  title: "Connect Card", 
                  description: "Add payment method for future orders only - no charge for trial"
                },
                {
                  number: "✓",
                  title: "Get For Free",
                  description: "Receive your premium sleep supplements completely free of charge",
                  isSuccess: true
                }
              ].map((step, index) => (
                <SimpleSection key={index} >
                  <div
                    style={{
                      textAlign: "center",
                      padding: isMobile ? "16px 8px" : "24px 16px",
                      borderRadius: isMobile ? "8px" : "12px",
                      backgroundColor: "rgb(249, 250, 251)",
                      border: "2px solid rgb(229, 231, 235)",
                      width: "100%",
                      maxWidth: "100%",
                      boxSizing: "border-box",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: isMobile ? "40px" : "60px",
                        height: isMobile ? "40px" : "60px",
                        borderRadius: "50%",
                        backgroundColor: step.isSuccess ? "rgb(34, 197, 94)" : "rgb(16, 10, 62)",
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: isMobile ? "14px" : "20px",
                        fontWeight: "800",
                        margin: `0 auto ${isMobile ? "12px" : "20px"}`,
                      }}
                    >
                      {step.number}
                    </div>
                    <h3
                      style={{
                        fontSize: isMobile ? "14px" : "18px",
                        fontWeight: "800",
                        color: "rgb(16, 10, 62)",
                        marginBottom: isMobile ? "8px" : "12px",
                        overflowWrap: "break-word",
                        wordWrap: "break-word",
                        hyphens: "auto",
                      }}
                    >
                      {step.title}
                    </h3>
                    <p
                      style={{
                        fontSize: isMobile ? "11px" : "13px",
                        color: "rgb(107, 114, 128)",
                        fontWeight: "600",
                        lineHeight: "1.4",
                        overflowWrap: "break-word",
                        wordWrap: "break-word",
                        hyphens: "auto",
                        margin: "0",
                      }}
                    >
                      {step.description}
                    </p>
                  </div>
                </SimpleSection>
              ))}
            </div>

            <SimpleSection >
              <div style={{ textAlign: "center", marginBottom: isMobile ? "30px" : "60px" }}>
                <h2
                  style={{
                    color: "rgb(16, 10, 62)",
                    fontSize: isMobile ? "20px" : isTablet ? "32px" : "42px",
                    fontWeight: "800",
                    letterSpacing: "-0.03em",
                    lineHeight: "1.25",
                    marginBottom: isMobile ? "12px" : "16px",
                    overflowWrap: "break-word",
                    wordWrap: "break-word",
                    hyphens: "auto",
                  }}
                >
                  Choose Your Free Sleep Solution
                </h2>
                <p
                  style={{
                    fontSize: isMobile ? "14px" : isTablet ? "16px" : "18px",
                    color: "rgb(107, 114, 128)",
                    fontWeight: "600",
                    maxWidth: "600px",
                    margin: "0 auto",
                    lineHeight: "1.6",
                    overflowWrap: "break-word",
                    wordWrap: "break-word",
                    hyphens: "auto",
                  }}
                >
                  All products are professionally formulated with premium natural ingredients for optimal sleep quality and relaxation.
                </p>
              </div>

              {/* Product Grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
                  gap: isMobile ? "16px" : "24px",
                  maxWidth: "800px",
                  width: "100%",
                  margin: "0 auto",
                  padding: isMobile ? "0 8px" : "0 16px",
                  boxSizing: "border-box",
                  overflow: "hidden",
                }}
              >
                {productData.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>

              {/* Get Free Button */}
              <div style={{ textAlign: "center", marginTop: isMobile ? "40px" : "60px" }}>
                <button
                  type="button"
                  onClick={() => navigate('/products')}
                  style={{
                    alignItems: "center",
                    backgroundColor: "#8186FF",
                    borderRadius: "50px",
                    color: "white",
                    cursor: "pointer",
                    display: "inline-flex",
                    gap: "12px",
                    justifyContent: "center",
                    lineHeight: "1.5",
                    minHeight: isMobile ? "50px" : "60px",
                    textAlign: "center",
                    transitionDuration: "0.3s",
                    transitionProperty: "transform, box-shadow",
                    padding: isMobile ? "15px 40px" : "20px 50px",
                    border: "none",
                    fontSize: isMobile ? "16px" : "20px",
                    fontWeight: "800",
                    boxShadow: "0 10px 30px rgba(129, 134, 255, 0.3)",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    margin: isMobile ? "1px 0 38px" : "0",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.boxShadow = "0 15px 40px rgba(129, 134, 255, 0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 10px 30px rgba(129, 134, 255, 0.3)";
                  }}
                >
                  <p>Get Free Now</p>
                </button>
              </div>
            </SimpleSection>
          </div>
        </section>
      </SimpleSection>

      {/* CTA Section */}
      <SimpleSection >
        <section style={{ 
          backgroundColor: "rgb(255, 255, 255)", 
          padding: isMobile ? "0 12px" : "0 24px",
          boxSizing: "border-box",
        }}>
          <div
            style={{
              display: "grid",
              gap: isMobile ? "12px" : "24px",
              gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
              gridTemplateRows: "auto",
              justifyItems: "stretch",
              maxWidth: "100%",
              width: "100%",
              margin: isMobile ? "-47px auto 0" : "23px auto 0",
              overflow: "hidden",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                position: "relative",
                borderRadius: isMobile ? "20px" : "40px",
                overflow: "hidden",
                minHeight: isMobile ? "580px" : isTablet ? "420px" : "300px",
              }}
            >
              <RawImg
                alt="CTA Image"
                loading="eager"
                image="https://cdn.prod.website-files.com/67a213c5f2009abc920ea5d1/67a3b223b15f383b86e73db5_cta-v1-image-gummie-x-webflow-template.jpg"
                css={{
                  height: "100%",
                  maxWidth: "100%",
                  objectFit: "cover",
                  verticalAlign: "middle",
                  width: "100%",
                  minHeight: isMobile ? "580px" : isTablet ? "420px" : "300px",
                  display: "block",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "flex-end",
                  padding: "16px",
                  background: "linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.6) 80%)",
                  boxSizing: "border-box",
                  marginBottom: isMobile ? "1px" : "0px",
                  overflowY: "auto",
                  WebkitOverflowScrolling: "touch",
                }}
              >
                <div style={{ color: "white", width: "100%", overflowWrap: "break-word", wordBreak: "break-word", hyphens: "auto" }}>
                  <h3
                    style={{
                      fontSize: isMobile ? "20px" : isTablet ? "28px" : "36px",
                      fontWeight: 900,
                      lineHeight: "1.2",
                      margin: 0,
                      marginBottom: isMobile ? "8px" : "12px",
                      textShadow: "0 2px 6px rgba(0,0,0,0.4)",
                    }}
                  >
                    Premium Sleep Gummies – 40 Natural Gummies for Deep, Restorative Sleep
                  </h3>
                  <p
                    style={{
                      fontSize: isMobile ? "12px" : isTablet ? "14px" : "16px",
                      fontWeight: 700,
                      lineHeight: "1.5",
                      margin: 0,
                      marginBottom: isMobile ? "8px" : "10px",
                      textShadow: "0 1px 4px rgba(0,0,0,0.5)",
                      overflowWrap: "break-word",
                      wordBreak: "break-word",
                      hyphens: "auto",
                    }}
                  >
                    Transform your nights with 40 delicious, plant-based sleep gummies designed to help you fall asleep faster, stay asleep longer, and wake up refreshed. Each gummy is powered by a science-backed blend of Melatonin, Chamomile, L-Theanine, and other natural botanicals — precisely dosed to support deep, natural sleep without next-day grogginess.
                  </p>
                  <p
                    style={{
                      fontSize: isMobile ? "12px" : isTablet ? "14px" : "16px",
                      fontWeight: 700,
                      lineHeight: "1.5",
                      margin: 0,
                      marginBottom: isMobile ? "8px" : "10px",
                      textShadow: "0 1px 4px rgba(0,0,0,0.5)",
                      overflowWrap: "break-word",
                      wordBreak: "break-word",
                      hyphens: "auto",
                    }}
                  >
                    Ideal for adults with busy minds, stressful routines, or occasional sleepless nights — including professionals, parents, and students.
                  </p>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px 12px",
                      marginTop: isMobile ? "6px" : "8px",
                      marginBottom: isMobile ? "8px" : "12px",
                    }}
                  >
                    {["✓ Vegan","✓ Gluten-free","✓ Non-habit forming","✓ Clinically tested & made in FDA-certified facilities"].map((item, i) => (
                      <span
                        key={i}
                        style={{
                          fontSize: isMobile ? "11px" : "13px",
                          fontWeight: 800,
                          background: "rgba(255,255,255,0.15)",
                          padding: "6px 10px",
                          borderRadius: "9999px",
                          backdropFilter: "blur(2px)",
                          whiteSpace: "normal",
                          wordBreak: "break-word",
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div>
                    <h4
                      style={{
                        fontSize: isMobile ? "12px" : "14px",
                        fontWeight: 900,
                        margin: 0,
                        marginBottom: "4px",
                        letterSpacing: "0.01em",
                        textTransform: "uppercase",
                      }}
                    >
                      How to use
                    </h4>
                    <p
                      style={{
                        fontSize: isMobile ? "12px" : isTablet ? "14px" : "16px",
                        fontWeight: 700,
                        lineHeight: "1.5",
                        margin: 0,
                      }}
                    >
                      Take 1–2 gummies 30 minutes before bed. Enjoy calming flavors like Mixed Berry, Lavender Vanilla & more.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              style={{
                alignItems: "center",
                backgroundColor: "rgb(16, 10, 62)",
                borderRadius: isMobile ? "20px" : "40px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                overflowX: "hidden",
                overflowY: "hidden",
                padding: isMobile ? "32px 20px" : "64px 40px",
                boxSizing: "border-box",
              }}
            >
              <div style={{ textAlign: "center", boxSizing: "border-box", padding: isMobile ? "20px" : "40px" }}>
                <RawImg
                  alt="Premium Sleep Gummies"
                  image="https://cdn.prod.website-files.com/67a213c5f2009abc920ea607/67a52ef7cf6e8d6ddd6ef354_mixed-berry-bliss-gummie-x-webflow-template.png"
                  css={{
                    maxWidth: isMobile ? "200px" : "300px",
                    width: "100%",
                    height: "auto",
                    filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.3))",
                    transition: "transform 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "scale(1.05) rotate(5deg)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "scale(1) rotate(0deg)";
                  }}
                />
              </div>
            </div>
          </div>
        </section>
      </SimpleSection>

      {/* Detailed Product Information Section */}
      <SimpleSection>
        <section
          style={{
            backgroundColor: "rgb(255, 255, 255)",
            padding: isMobile ? "60px 20px" : "100px 20px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
            }}
          >
            {/* Main Heading */}
            <div style={{ textAlign: "center", marginBottom: isMobile ? "50px" : "80px" }}>
              <h2
                style={{
                  fontSize: isMobile ? "36px" : "52px",
                  fontWeight: "900",
                  color: "#8186FF",
                  marginBottom: "20px",
                  lineHeight: "1.1",
                  textShadow: "0 2px 4px rgba(0,0,0,0.1)",
                }}
              >
                Why Our Premium Sleep Gummies Work So Effectively
              </h2>
              <p
                style={{
                  fontSize: isMobile ? "16px" : "20px",
                  color: "#666",
                  maxWidth: "800px",
                  margin: "0 auto",
                  lineHeight: "1.6",
                }}
              >
                Scientifically formulated with premium natural ingredients for optimal sleep quality and restoration
              </p>
            </div>

            {/* Benefits Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
                gap: isMobile ? "40px" : "60px",
                marginBottom: isMobile ? "60px" : "100px",
              }}
            >
              {/* How It Works */}
              <div
                style={{
                  backgroundColor: "#f8f9fa",
                  borderRadius: "20px",
                  padding: isMobile ? "30px" : "40px",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                }}
              >
                <h3
                  style={{
                    fontSize: isMobile ? "24px" : "32px",
                    fontWeight: "800",
                    color: "#333",
                    marginBottom: "20px",
                    lineHeight: "1.2",
                  }}
                >
                  How It Works
                </h3>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#555",
                    lineHeight: "1.7",
                    marginBottom: "15px",
                  }}
                >
                  Our advanced sleep formula works with your body's natural circadian rhythm to promote deep, restorative sleep.
                  The carefully balanced blend of melatonin and natural botanicals helps regulate your sleep-wake cycle,
                  allowing you to fall asleep faster and enjoy uninterrupted rest throughout the night.
                </p>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#555",
                    lineHeight: "1.7",
                  }}
                >
                  Unlike harsh sleep medications, our gummies provide gentle support that works in harmony with your body's
                  natural processes, ensuring you wake up refreshed and energized without any grogginess or dependency concerns.
                </p>
              </div>

              {/* Premium Ingredients */}
              <div
                style={{
                  backgroundColor: "#f8f9fa",
                  borderRadius: "20px",
                  padding: isMobile ? "30px" : "40px",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                }}
              >
                <h3
                  style={{
                    fontSize: isMobile ? "24px" : "32px",
                    fontWeight: "800",
                    color: "#333",
                    marginBottom: "20px",
                    lineHeight: "1.2",
                  }}
                >
                  Premium Quality Ingredients
                </h3>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#555",
                    lineHeight: "1.7",
                    marginBottom: "15px",
                  }}
                >
                  We source only the highest quality, clinically-tested ingredients from trusted suppliers worldwide.
                  Our melatonin is pharmaceutical-grade and precisely dosed for optimal effectiveness, while our botanical
                  extracts are standardized to ensure consistent potency in every gummy.
                </p>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#555",
                    lineHeight: "1.7",
                  }}
                >
                  Each batch undergoes rigorous third-party testing for purity, potency, and safety. We use natural fruit
                  flavors and colors, avoiding artificial additives, ensuring a clean and effective product you can trust.
                </p>
              </div>
            </div>

            {/* Key Benefits Section */}
            <div style={{ marginBottom: isMobile ? "60px" : "80px" }}>
              <h3
                style={{
                  fontSize: isMobile ? "28px" : "38px",
                  fontWeight: "800",
                  color: "#8186FF",
                  textAlign: "center",
                  marginBottom: isMobile ? "30px" : "50px",
                  lineHeight: "1.2",
                }}
              >
                Key Benefits You'll Experience
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
                  gap: isMobile ? "20px" : "30px",
                }}
              >
                <div style={{ textAlign: "center", padding: "20px" }}>
                  <div
                    style={{
                      fontSize: "40px",
                      marginBottom: "15px",
                    }}
                  >
                    ⚡
                  </div>
                  <h4
                    style={{
                      fontSize: "18px",
                      fontWeight: "700",
                      color: "#333",
                      marginBottom: "10px",
                    }}
                  >
                    Faster Sleep Onset
                  </h4>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#666",
                      lineHeight: "1.5",
                    }}
                  >
                    Fall asleep 2-3x faster than usual, typically within 15-30 minutes of taking your gummy
                  </p>
                </div>

                <div style={{ textAlign: "center", padding: "20px" }}>
                  <div
                    style={{
                      fontSize: "40px",
                      marginBottom: "15px",
                    }}
                  >
                    🌙
                  </div>
                  <h4
                    style={{
                      fontSize: "18px",
                      fontWeight: "700",
                      color: "#333",
                      marginBottom: "10px",
                    }}
                  >
                    Deeper Sleep Quality
                  </h4>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#666",
                      lineHeight: "1.5",
                    }}
                  >
                    Experience longer, more restorative REM cycles for better recovery and mental clarity
                  </p>
                </div>

                <div style={{ textAlign: "center", padding: "20px" }}>
                  <div
                    style={{
                      fontSize: "40px",
                      marginBottom: "15px",
                    }}
                  >
                    ☀️
                  </div>
                  <h4
                    style={{
                      fontSize: "18px",
                      fontWeight: "700",
                      color: "#333",
                      marginBottom: "10px",
                    }}
                  >
                    No Morning Grogginess
                  </h4>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#666",
                      lineHeight: "1.5",
                    }}
                  >
                    Wake up refreshed and alert, ready to tackle your day with sustained energy
                  </p>
                </div>
              </div>
            </div>

            {/* Ingredient Breakdown */}
            <div
              style={{
                backgroundImage: "linear-gradient(135deg, #8186FF 0%, #a855f7 100%)",
                borderRadius: "30px",
                padding: isMobile ? "40px 25px" : "60px 50px",
                color: "white",
                boxShadow: "0 15px 40px rgba(129, 134, 255, 0.3)",
              }}
            >
              <h3
                style={{
                  fontSize: isMobile ? "28px" : "36px",
                  fontWeight: "800",
                  textAlign: "center",
                  marginBottom: isMobile ? "30px" : "40px",
                  lineHeight: "1.2",
                }}
              >
                What Makes Our Formula Special
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
                  gap: isMobile ? "25px" : "40px",
                }}
              >
                <div>
                  <h4
                    style={{
                      fontSize: "20px",
                      fontWeight: "700",
                      marginBottom: "15px",
                      color: "#fff",
                    }}
                  >
                    Natural Melatonin Complex
                  </h4>
                  <p
                    style={{
                      fontSize: "14px",
                      lineHeight: "1.6",
                      color: "rgba(255,255,255,0.9)",
                      marginBottom: "20px",
                    }}
                  >
                    Our pharmaceutical-grade melatonin is carefully dosed between 2-5mg per gummy, providing the optimal
                    amount to regulate your circadian rhythm without causing dependency or next-day drowsiness.
                  </p>
                </div>

                <div>
                  <h4
                    style={{
                      fontSize: "20px",
                      fontWeight: "700",
                      marginBottom: "15px",
                      color: "#fff",
                    }}
                  >
                    Calming Botanical Blend
                  </h4>
                  <p
                    style={{
                      fontSize: "14px",
                      lineHeight: "1.6",
                      color: "rgba(255,255,255,0.9)",
                      marginBottom: "20px",
                    }}
                  >
                    Enhanced with chamomile, passionflower, and L-theanine - time-tested botanicals that work synergistically
                    to reduce stress, calm the mind, and prepare your body for restful sleep.
                  </p>
                </div>

                <div>
                  <h4
                    style={{
                      fontSize: "20px",
                      fontWeight: "700",
                      marginBottom: "15px",
                      color: "#fff",
                    }}
                  >
                    Precision Formulation
                  </h4>
                  <p
                    style={{
                      fontSize: "14px",
                      lineHeight: "1.6",
                      color: "rgba(255,255,255,0.9)",
                    }}
                  >
                    Each ingredient is precisely measured and balanced to work together harmoniously, maximizing effectiveness
                    while minimizing any potential side effects or interactions.
                  </p>
                </div>

                <div>
                  <h4
                    style={{
                      fontSize: "20px",
                      fontWeight: "700",
                      marginBottom: "15px",
                      color: "#fff",
                    }}
                  >
                    Clean & Pure
                  </h4>
                  <p
                    style={{
                      fontSize: "14px",
                      lineHeight: "1.6",
                      color: "rgba(255,255,255,0.9)",
                    }}
                  >
                    Made with organic ingredients, natural fruit flavors, and no artificial preservatives, colors, or fillers.
                    Gluten-free, vegan-friendly, and manufactured in FDA-certified facilities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </SimpleSection>

      {/* Footer */}
      <SimpleSection >
        <footer
          style={{
            alignSelf: "stretch",
            backgroundColor: "rgb(255, 255, 255)",
            padding: isMobile ? "0 10px 10px" : "0 20px 20px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              backgroundColor: "rgb(16, 10, 62)",
              backgroundImage: 'url("https://cdn.prod.website-files.com/67a213c5f2009abc920ea5d1/67a2793dd971b88d1c9a6bc3_footer-v1-bg-gummie-x-webflow-template.svg")',
              backgroundPosition: "0px 100%",
              backgroundRepeat: "no-repeat",
              borderRadius: isMobile ? "20px" : "40px",
              maxWidth: "100%",
              margin: "84px auto 0",
              padding: isMobile ? "40px 0 50px" : "80px 0 100px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                maxWidth: "1272px",
                margin: "0 auto",
                padding: isMobile ? "0 12px" : "0 24px",
                boxSizing: "border-box",
              }}
            >
              <div>
                <div
                  style={{
                    alignItems: "start",
                    display: "grid",
                    gap: isMobile ? "28px" : "55px",
                    gridTemplateColumns: isMobile ? "1fr" : "auto auto auto auto",
                    gridTemplateRows: "auto",
                    justifyContent: "space-between",
                    boxSizing: "border-box",
                  }}
                >
                  <div style={{ boxSizing: "border-box" }}>
                    <div style={{ display: "inline-block", maxWidth: "100%" }}>
                      <RawImg
                        alt="Footer Logo"
                        image="https://cdn.prod.website-files.com/67a213c5f2009abc920ea5d1/67a27a0f727f5478c590630d_footer-logo-gummie-x-webflow-template.svg"
                        css={{ display: "inline-block", maxWidth: isMobile ? "120px" : "160px", verticalAlign: "middle" }}
                      />
                    </div>
                    <div style={{ marginTop: isMobile ? "12px" : "16px" }}>
                      <p
                        style={{
                          color: "rgb(234, 234, 242)",
                          fontSize: isMobile ? "11px" : "14px",
                          lineHeight: "1.5",
                          overflowWrap: "break-word",
                          wordWrap: "break-word",
                          hyphens: "auto",
                        }}
                      >
                        <span>Copyright © Gummie | Designed by </span>
                        <a
                          target="_blank"
                          href="https://www.brixtemplates.com/"
                          style={{
                            color: "rgb(255, 255, 255)",
                            cursor: "pointer",
                            transitionDuration: "0.3s",
                            transitionProperty: "color",
                            textDecoration: "none",
                          }}
                        >
                          BRIX Templates
                        </a>
                        <span> - Powered by </span>
                        <a
                          target="_blank"
                          href="https://www.webflow.com/"
                          style={{
                            color: "rgb(255, 255, 255)",
                            cursor: "pointer",
                            transitionDuration: "0.3s",
                            transitionProperty: "color",
                            textDecoration: "none",
                          }}
                        >
                          Webflow
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                style={{
                  alignItems: "center",
                  display: "flex",
                  gap: isMobile ? "16px" : "32px",
                  justifyContent: "space-between",
                  paddingTop: isMobile ? "40px" : "80px",
                  flexDirection: isMobile ? "column" : "row",
                  boxSizing: "border-box",
                }}
              >
                <div style={{ maxWidth: "620px", boxSizing: "border-box" }} />
                <div style={{ maxWidth: "430px", width: "100%", boxSizing: "border-box" }}>
                  <form name="wf-form-Footer-Form" method="get" style={{ width: "100%" }}>
                    <div style={{ position: "relative" }} />
                  </form>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </SimpleSection>

      {/* Cart Component */}
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}
