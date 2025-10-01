import { useState, useEffect } from "react";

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

interface NewsletterPopupProps {
  onClose: () => void;
  isVisible: boolean;
}

export default function NewsletterPopup({ onClose, isVisible }: NewsletterPopupProps) {
  const [email, setEmail] = useState("");
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Lock body scroll when popup is open
  useEffect(() => {
    if (isVisible) {
      const originalOverflow = document.body.style.overflow;
      const originalPosition = document.body.style.position;

      document.body.style.overflow = 'hidden';
      document.body.style.position = 'relative';

      return () => {
        document.body.style.overflow = originalOverflow;
        document.body.style.position = originalPosition;
      };
    }
  }, [isVisible]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!email) return;

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      handleClose();
    }, 1000);
  };

  const handleClose = () => {
    if (dontShowAgain) {
      try {
        localStorage.setItem('newsletter-popup-dismissed', 'true');
      } catch (error) {
        console.log('localStorage not available');
      }
    }
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!isVisible) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        boxSizing: "border-box",
        opacity: isVisible ? 1 : 0,
        transition: "opacity 0.5s ease-out",
        pointerEvents: isVisible ? "auto" : "none",
        transform: "translateZ(0)",
        willChange: "opacity",
      }}
      onClick={handleBackdropClick}
    >
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "30px",
          boxShadow: "rgba(0, 0, 0, 0.08) 0px 15px 35px",
          maxWidth: "800px",
          width: "100%",
          maxHeight: "90vh",
          overflow: "hidden",
          position: "relative",
          transform: isVisible ? "scale(1)" : "scale(0.9)",
          transition: "transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleClose();
          }}
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
            color: "#333",
            zIndex: 99,
            boxShadow: "rgba(0, 0, 0, 0.1) 0px 10px 20px",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 1)";
            e.currentTarget.style.transform = "scale(1.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.9)";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          ×
        </button>

        <div
          style={{
            display: "flex",
            flexDirection: window.innerWidth < 768 ? "column" : "row",
            height: "100%",
          }}
        >
          {/* Left Side - Image */}
          <div
            style={{
              flex: window.innerWidth < 768 ? "none" : "46.32%",
              borderRadius: window.innerWidth < 768 ? "30px 30px 0 0" : "30px 0 0 30px",
              overflow: "hidden",
              position: "relative",
              height: window.innerWidth < 768 ? "200px" : "auto",
            }}
          >
            <RawImg
              alt="Newsletter"
              image="https://nov-costica.myshopify.com/cdn/shop/files/NewSletter_540x.jpg?v=1728888677"
              css={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>

          {/* Right Side - Content */}
          <div
            style={{
              flex: window.innerWidth < 768 ? "1" : "53.68%",
              backgroundColor: "rgb(255, 255, 255)",
              borderRadius: window.innerWidth < 768 ? "0 0 30px 30px" : "0 30px 30px 0",
              padding: window.innerWidth < 768 ? "30px 25px" : "30px 45px 30px 45px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: window.innerWidth < 768 ? "18px" : "20px",
                  fontWeight: "900",
                  lineHeight: "30px",
                  marginBottom: "15px",
                  color: "#2a2a2a",
                  margin: "0 0 15px 0",
                }}
              >
                NEWSLETTER
              </h2>
              
              <p
                style={{
                  fontSize: window.innerWidth < 768 ? "12px" : "13px",
                  lineHeight: "19.5px",
                  marginBottom: "25px",
                  color: "#666",
                  margin: "0 0 25px 0",
                }}
              >
                Get 15% off your first purchase! Plus, be the first to know about
                sales, new product launches and exclusive offers!
              </p>

              <form onSubmit={handleSubmit}>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Enter your email"
                  style={{
                    width: "100%",
                    height: "50px",
                    padding: "13px 15px",
                    border: "1px solid rgb(227, 224, 211)",
                    borderRadius: "5px",
                    fontSize: "13.33px",
                    color: "rgb(22, 41, 80)",
                    backgroundColor: "rgb(255, 255, 255)",
                    textAlign: "left",
                    boxSizing: "border-box",
                    outline: "none",
                    transition: "border-color 0.3s ease",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#8186FF";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "rgb(227, 224, 211)";
                  }}
                />
                
                <div style={{ marginTop: "10px" }}>
                  <button
                    type="submit"
                    disabled={isSubmitting || !email}
                    style={{
                      width: "100%",
                      height: "50px",
                      backgroundColor: isSubmitting || !email ? "#f0f0f0" : "rgb(250, 237, 205)",
                      border: `1px solid ${isSubmitting || !email ? "#e0e0e0" : "rgb(250, 237, 205)"}`,
                      borderRadius: "5px",
                      color: isSubmitting || !email ? "#999" : "#333",
                      cursor: isSubmitting || !email ? "not-allowed" : "pointer",
                      fontSize: "14px",
                      fontWeight: "500",
                      textTransform: "capitalize",
                      transition: "all 0.3s ease",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    onMouseEnter={(e) => {
                      if (!isSubmitting && email) {
                        e.currentTarget.style.backgroundColor = "rgb(245, 230, 190)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isSubmitting && email) {
                        e.currentTarget.style.backgroundColor = "rgb(250, 237, 205)";
                      }
                    }}
                  >
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </button>
                </div>
              </form>

              <div style={{ marginTop: window.innerWidth < 768 ? "40px" : "80px" }}>
                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    cursor: "pointer",
                    fontSize: "10px",
                    color: "rgb(144, 144, 144)",
                    textTransform: "uppercase",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={dontShowAgain}
                    onChange={(e) => setDontShowAgain(e.target.checked)}
                    style={{
                      marginRight: "15px",
                      width: "18px",
                      height: "18px",
                      cursor: "pointer",
                    }}
                  />
                  Don't show this popup again
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
