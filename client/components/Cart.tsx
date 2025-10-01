import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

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

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Cart({ isOpen, onClose }: CartProps) {
  const { cartItem, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };


  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        zIndex: 10000,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "flex-end",
        padding: "20px",
      }}
      onClick={handleBackdropClick}
    >
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "20px",
          padding: "30px",
          maxWidth: "400px",
          width: "100%",
          marginTop: "60px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: "800", color: "#333", margin: 0 }}>
            Your Cart
          </h2>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              fontSize: "24px",
              cursor: "pointer",
              color: "#666",
            }}
          >
            ×
          </button>
        </div>

        {!cartItem ? (
          <div style={{ textAlign: "center", padding: "40px 20px" }}>
            <p style={{ fontSize: "16px", color: "#666", marginBottom: "20px" }}>
              Your cart is empty
            </p>
            <p style={{ fontSize: "14px", color: "#999" }}>
              Add a free bottle to get started!
            </p>
          </div>
        ) : (
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "20px",
                backgroundColor: "#f8f9fa",
                borderRadius: "12px",
                marginBottom: "20px",
              }}
            >
              <RawImg
                alt={cartItem.name}
                image={cartItem.image}
                css={{
                  width: "60px",
                  height: "auto",
                  marginRight: "15px",
                }}
              />
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: "14px", fontWeight: "600", color: "#333", margin: "0 0 5px 0" }}>
                  {cartItem.name}
                </h3>
                <p style={{ fontSize: "12px", color: "#666", margin: 0 }}>
                  {cartItem.shortDesc}
                </p>
                <p style={{ fontSize: "16px", fontWeight: "800", color: "#8186FF", margin: "5px 0 0 0" }}>
                  FREE
                </p>
              </div>
              <button
                onClick={removeFromCart}
                style={{
                  background: "none",
                  border: "none",
                  color: "#ff4757",
                  fontSize: "18px",
                  cursor: "pointer",
                  padding: "5px",
                }}
              >
                🗑️
              </button>
            </div>

            <div style={{ borderTop: "1px solid #eee", paddingTop: "20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
                <span style={{ fontSize: "16px", fontWeight: "600", color: "#333" }}>Total:</span>
                <span style={{ fontSize: "18px", fontWeight: "800", color: "#8186FF" }}>FREE</span>
              </div>
              
              <button
                onClick={handleCheckout}
                style={{
                  width: "100%",
                  backgroundColor: "#8186FF",
                  color: "white",
                  border: "none",
                  borderRadius: "30px",
                  padding: "15px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "background-color 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#7176F0";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#8186FF";
                }}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
