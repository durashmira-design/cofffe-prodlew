import React, { useState, useEffect, useRef, useCallback } from 'react';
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

const MAPBOX_TOKEN = 'pk.eyJ1IjoicGlkYXJza2kiLCJhIjoiY21nNWNteW1hMDM5aTJqczdscXdjbHBmcSJ9.7z0Tr3YkParbO6KUd5qOWw';
const MAPBOX_SCRIPT_SRC = 'https://api.mapbox.com/mapbox-gl-js/v2.15.0/mapbox-gl.js';
const MAPBOX_CSS_HREF = 'https://api.mapbox.com/mapbox-gl-js/v2.15.0/mapbox-gl.css';
const MAPBOX_SCRIPT_ID = 'mapbox-gl-script';
const MAPBOX_CSS_ID = 'mapbox-gl-css';
const INITIAL_COORDINATES: [number, number] = [21.0122, 52.2297];

type MapboxContext = {
  id: string;
  text: string;
  short_code?: string;
};

type MapboxFeature = {
  id: string;
  place_name: string;
  text: string;
  center: [number, number];
  address?: string;
  context?: MapboxContext[];
  properties?: Record<string, any>;
};

type AddressSuggestion = {
  id: string;
  label: string;
  feature: MapboxFeature;
};

// Country list for shipping
const countries = [
  'United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Italy', 'Spain', 'Netherlands',
  'Belgium', 'Switzerland', 'Austria', 'Sweden', 'Norway', 'Denmark', 'Finland', 'Ireland',
  'Portugal', 'Greece', 'Poland', 'Czech Republic', 'Hungary', 'Romania', 'Bulgaria', 'Croatia',
  'Slovenia', 'Slovakia', 'Lithuania', 'Latvia', 'Estonia', 'Luxembourg', 'Malta', 'Cyprus',
  'Australia', 'New Zealand', 'Japan', 'South Korea', 'Singapore', 'Hong Kong', 'Taiwan',
  'Thailand', 'Malaysia', 'Philippines', 'Indonesia', 'Vietnam', 'India', 'Brazil', 'Mexico',
  'Argentina', 'Chile', 'Colombia', 'Peru', 'Uruguay', 'Paraguay', 'Ecuador', 'Bolivia',
  'Venezuela', 'Guyana', 'Suriname', 'French Guiana', 'South Africa', 'Egypt', 'Morocco',
  'Tunisia', 'Algeria', 'Libya', 'Sudan', 'Ethiopia', 'Kenya', 'Tanzania', 'Uganda',
  'Nigeria', 'Ghana', 'Ivory Coast', 'Senegal', 'Mali', 'Burkina Faso', 'Niger', 'Chad',
  'Central African Republic', 'Cameroon', 'Equatorial Guinea', 'Gabon', 'Republic of the Congo',
  'Democratic Republic of the Congo', 'Angola', 'Zambia', 'Zimbabwe', 'Botswana', 'Namibia',
  'Swaziland', 'Lesotho', 'Madagascar', 'Mauritius', 'Seychelles', 'Comoros', 'Mayotte',
  'Reunion', 'Saint Helena', 'Ascension Island', 'Tristan da Cunha', 'Russia', 'China',
  'Mongolia', 'North Korea', 'Kazakhstan', 'Kyrgyzstan', 'Tajikistan', 'Turkmenistan',
  'Uzbekistan', 'Afghanistan', 'Pakistan', 'Bangladesh', 'Sri Lanka', 'Maldives', 'Nepal',
  'Bhutan', 'Myanmar', 'Laos', 'Cambodia', 'Brunei', 'East Timor', 'Papua New Guinea',
  'Solomon Islands', 'Vanuatu', 'Fiji', 'New Caledonia', 'French Polynesia', 'Samoa',
  'Tonga', 'Kiribati', 'Tuvalu', 'Nauru', 'Palau', 'Marshall Islands', 'Micronesia',
  'Guam', 'Northern Mariana Islands', 'American Samoa', 'Cook Islands', 'Niue', 'Tokelau',
  'Wallis and Futuna', 'Pitcairn Islands', 'Turkey', 'Cyprus', 'Armenia', 'Azerbaijan',
  'Georgia', 'Iran', 'Iraq', 'Syria', 'Lebanon', 'Jordan', 'Israel', 'Palestine',
  'Saudi Arabia', 'Yemen', 'Oman', 'United Arab Emirates', 'Qatar', 'Bahrain', 'Kuwait'
];

// Form validation functions
const validateEmail = (email: string) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validatePhone = (phone: string) => {
  const re = /^[\+]?[1-9][\d]{0,15}$/;
  return re.test(phone.replace(/\s/g, ''));
};

const validateCardNumber = (cardNumber: string) => {
  const cleaned = cardNumber.replace(/\s/g, '');
  return cleaned.length >= 13 && cleaned.length <= 19 && /^\d+$/.test(cleaned);
};

const validateExpiryDate = (expiry: string) => {
  const re = /^(0[1-9]|1[0-2])\/\d{2}$/;
  if (!re.test(expiry)) return false;
  
  const [month, year] = expiry.split('/');
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear() % 100;
  const currentMonth = currentDate.getMonth() + 1;
  
  const expYear = parseInt(year);
  const expMonth = parseInt(month);
  
  if (expYear < currentYear) return false;
  if (expYear === currentYear && expMonth < currentMonth) return false;
  
  return true;
};

const validateCVV = (cvv: string) => {
  return /^\d{3,4}$/.test(cvv);
};

// Get card type from number
const getCardType = (cardNumber: string) => {
  const cleaned = cardNumber.replace(/\s/g, '');
  
  if (/^4/.test(cleaned)) return 'visa';
  if (/^5[1-5]/.test(cleaned)) return 'mastercard';
  if (/^3[47]/.test(cleaned)) return 'amex';
  
  return null;
};

// Format card number with spaces
const formatCardNumber = (value: string) => {
  const cleaned = value.replace(/\s/g, '');
  const match = cleaned.match(/\d{1,4}/g);
  return match ? match.join(' ') : '';
};

// Format expiry date
const formatExpiryDate = (value: string) => {
  const cleaned = value.replace(/\D/g, '');
  if (cleaned.length >= 2) {
    return cleaned.substring(0, 2) + '/' + cleaned.substring(2, 4);
  }
  return cleaned;
};

interface FormData {
  // Shipping Info
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  
  // Payment Info
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
}

interface FormErrors {
  [key: string]: string;
}

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItem } = useCart();

  const [viewportWidth, setViewportWidth] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1024));
  const [mapboxReady, setMapboxReady] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<any>(null);
  const mapMarkerRef = useRef<any>(null);
  const lastKnownCoordinatesRef = useRef<[number, number]>(INITIAL_COORDINATES);
  const [addressSuggestions, setAddressSuggestions] = useState<AddressSuggestion[]>([]);
  const [showAddressSuggestions, setShowAddressSuggestions] = useState(false);
  const [isFetchingAddress, setIsFetchingAddress] = useState(false);
  const addressDebounceRef = useRef<number | null>(null);
  const addressAbortRef = useRef<AbortController | null>(null);
  const suppressLookupRef = useRef(false);

  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [countryFilter, setCountryFilter] = useState('');
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Redirect if no cart item
  useEffect(() => {
    if (!cartItem) {
      navigate('/products');
    }
  }, [cartItem, navigate]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (!document.getElementById(MAPBOX_CSS_ID)) {
      const link = document.createElement('link');
      link.id = MAPBOX_CSS_ID;
      link.rel = 'stylesheet';
      link.href = MAPBOX_CSS_HREF;
      document.head.appendChild(link);
    }

    const existingScript = document.getElementById(MAPBOX_SCRIPT_ID) as HTMLScriptElement | null;
    const onLoad = () => {
      if ((window as any).mapboxgl) {
        setMapboxReady(true);
      }
    };

    if (existingScript) {
      if ((window as any).mapboxgl) {
        setMapboxReady(true);
      } else {
        existingScript.addEventListener('load', onLoad, { once: true });
      }
      return;
    }

    const script = document.createElement('script');
    script.id = MAPBOX_SCRIPT_ID;
    script.src = MAPBOX_SCRIPT_SRC;
    script.async = true;
    script.onload = onLoad;
    script.onerror = () => console.error('Failed to load Mapbox GL JS');
    document.head.appendChild(script);
  }, []);

  // Filter countries based on input
  const filteredCountries = countries.filter(country =>
    country.toLowerCase().includes(countryFilter.toLowerCase())
  );

  useEffect(() => {
    if (!mapboxReady || !mapContainerRef.current) return;
    const mapboxgl = (window as any).mapboxgl;
    if (!mapboxgl) return;
    if (mapInstanceRef.current) return;

    mapboxgl.accessToken = MAPBOX_TOKEN;
    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: 'mapbox://styles/mapbox/streets-v11',
      center: lastKnownCoordinatesRef.current,
      zoom: 12,
    });
    mapInstanceRef.current = map;

    const marker = new mapboxgl.Marker().setLngLat(lastKnownCoordinatesRef.current).addTo(map);
    mapMarkerRef.current = marker;

    map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'top-right');

    return () => {
      marker.remove();
      map.remove();
      mapInstanceRef.current = null;
      mapMarkerRef.current = null;
    };
  }, [mapboxReady]);

  useEffect(() => {
    return () => {
      if (addressDebounceRef.current) {
        window.clearTimeout(addressDebounceRef.current);
      }
      if (addressAbortRef.current) {
        addressAbortRef.current.abort();
      }
    };
  }, []);

  const triggerAddressLookup = useCallback((query: string) => {
    if (addressDebounceRef.current) {
      window.clearTimeout(addressDebounceRef.current);
      addressDebounceRef.current = null;
    }

    if (addressAbortRef.current) {
      addressAbortRef.current.abort();
      addressAbortRef.current = null;
    }

    const trimmed = query.trim();
    if (trimmed.length < 3) {
      setAddressSuggestions([]);
      setShowAddressSuggestions(false);
      setIsFetchingAddress(false);
      return;
    }

    addressDebounceRef.current = window.setTimeout(async () => {
      setIsFetchingAddress(true);
      const controller = new AbortController();
      addressAbortRef.current = controller;

      try {
        const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(trimmed)}.json?autocomplete=true&limit=6&access_token=${MAPBOX_TOKEN}`;
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error('Failed to fetch address suggestions');
        }

        const data = (await response.json()) as { features: MapboxFeature[] };
        const suggestions = data.features.map((feature) => ({
          id: feature.id,
          label: feature.place_name,
          feature,
        }));

        setAddressSuggestions(suggestions);
        setShowAddressSuggestions(suggestions.length > 0);
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          console.error(error);
        }
      } finally {
        setIsFetchingAddress(false);
      }
    }, 350);
  }, [setAddressSuggestions, setShowAddressSuggestions, setIsFetchingAddress]);

  const handleSuggestionSelect = (suggestion: AddressSuggestion) => {
    if (addressDebounceRef.current) {
      window.clearTimeout(addressDebounceRef.current);
      addressDebounceRef.current = null;
    }
    if (addressAbortRef.current) {
      addressAbortRef.current.abort();
      addressAbortRef.current = null;
    }
    setIsFetchingAddress(false);

    const { feature } = suggestion;
    const [lng, lat] = feature.center;
    lastKnownCoordinatesRef.current = [lng, lat];

    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo({ center: [lng, lat], zoom: 14 });
    }
    if (mapMarkerRef.current) {
      mapMarkerRef.current.setLngLat([lng, lat]);
    }

    const context = feature.context ?? [];
    const findContext = (prefix: string) => context.find((item) => item.id.startsWith(prefix));

    const cityContext = findContext('place');
    const regionContext = findContext('region');
    const postcodeContext = findContext('postcode');
    const countryContext = findContext('country');

    const addressPrimary = feature.address ? `${feature.address} ${feature.text}` : feature.text;
    const cityValue = cityContext?.text ?? '';
    const stateValue = regionContext?.short_code
      ? (regionContext.short_code.split('-').pop() ?? '').toUpperCase()
      : regionContext?.text ?? '';
    const postalValue = (feature.properties && feature.properties.postcode) || postcodeContext?.text || '';
    const countryValue = countryContext?.text ?? '';

    setFormData((prev) => ({
      ...prev,
      address: addressPrimary || feature.place_name,
      city: cityValue || prev.city,
      state: stateValue || prev.state,
      postalCode: postalValue || prev.postalCode,
      country: countryValue || prev.country,
    }));

    setErrors((prev) => ({
      ...prev,
      address: '',
      city: '',
      state: '',
      postalCode: '',
      country: '',
    }));

    if (countryValue) {
      setCountryFilter(countryValue);
    }

    setShowCountryDropdown(false);
    setAddressSuggestions([]);
    setShowAddressSuggestions(false);
  };

  const handleInputChange = (field: keyof FormData, value: string, options: { skipAddressLookup?: boolean } = {}) => {
    let formattedValue = value;
    
    // Format specific fields
    if (field === 'cardNumber') {
      formattedValue = formatCardNumber(value);
      if (formattedValue.replace(/\s/g, '').length > 19) return;
    } else if (field === 'expiryDate') {
      formattedValue = formatExpiryDate(value);
      if (formattedValue.length > 5) return;
    } else if (field === 'cvv') {
      formattedValue = value.replace(/\D/g, '');
      if (formattedValue.length > 4) return;
    } else if (field === 'phone') {
      formattedValue = value.replace(/[^\d\s\+\-\(\)]/g, '');
    }
    
    setFormData(prev => ({ ...prev, [field]: formattedValue }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    // Shipping validation
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!validateEmail(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!validatePhone(formData.phone)) newErrors.phone = 'Invalid phone number';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State/Province is required';
    if (!formData.postalCode.trim()) newErrors.postalCode = 'Postal code is required';
    if (!formData.country.trim()) newErrors.country = 'Country is required';
    
    // Payment validation
    if (!formData.cardNumber.trim()) newErrors.cardNumber = 'Card number is required';
    else if (!validateCardNumber(formData.cardNumber)) newErrors.cardNumber = 'Invalid card number';
    if (!formData.expiryDate.trim()) newErrors.expiryDate = 'Expiry date is required';
    else if (!validateExpiryDate(formData.expiryDate)) newErrors.expiryDate = 'Invalid or expired date';
    if (!formData.cvv.trim()) newErrors.cvv = 'CVV is required';
    else if (!validateCVV(formData.cvv)) newErrors.cvv = 'Invalid CVV';
    if (!formData.cardholderName.trim()) newErrors.cardholderName = 'Cardholder name is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Order placed successfully!');
      navigate('/');
    }, 2000);
  };

  if (!cartItem) {
    return null;
  }

  const isMobileLayout = viewportWidth < 768;
  const isStackedShipping = viewportWidth < 1024;

  const cardType = getCardType(formData.cardNumber);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
      {/* Header */}
      <header
        style={{
          backgroundColor: "white",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          padding: "20px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            gap: "15px",
          }}
        >
          <button
            onClick={() => navigate('/products')}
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
          <RawImg
            alt="Gummie Logo"
            image="https://cdn.prod.website-files.com/67a213c5f2009abc920ea5d1/67a25cedc68e0ac9b777aa9e_header-logo-gummie-x-webflow-template.svg"
            css={{ height: "40px", width: "auto" }}
          />
          <h1 style={{ fontSize: "24px", fontWeight: "700", color: "#333", margin: 0 }}>
            Checkout
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ padding: "40px 20px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobileLayout ? "1fr" : "400px 1fr",
              gap: "40px",
            }}
          >
            {/* Product Summary - Left Side */}
            <div
              style={{
                backgroundColor: "white",
                borderRadius: "20px",
                padding: "30px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                height: "fit-content",
                position: isMobileLayout ? "static" : "sticky",
                top: "20px",
              }}
            >
              <h2
                style={{
                  fontSize: "20px",
                  fontWeight: "800",
                  color: "#333",
                  marginBottom: "20px",
                }}
              >
                Order Summary
              </h2>
              
              <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
                <RawImg
                  alt={cartItem.name}
                  image={cartItem.image}
                  css={{
                    width: "80px",
                    height: "auto",
                    borderRadius: "10px",
                  }}
                />
                <div style={{ flex: 1 }}>
                  <h3
                    style={{
                      fontSize: "16px",
                      fontWeight: "700",
                      color: "#333",
                      marginBottom: "5px",
                    }}
                  >
                    {cartItem.name}
                  </h3>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "#666",
                      lineHeight: "1.4",
                      margin: 0,
                    }}
                  >
                    {cartItem.shortDesc}
                  </p>
                </div>
              </div>

              <div style={{ borderTop: "1px solid #eee", paddingTop: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                  <span style={{ color: "#666" }}>Product:</span>
                  <span style={{ fontWeight: "600" }}>FREE</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                  <span style={{ color: "#666" }}>Shipping:</span>
                  <span style={{ fontWeight: "600" }}>FREE</span>
                </div>
                <div style={{ borderTop: "1px solid #eee", paddingTop: "10px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "18px", fontWeight: "800", color: "#8186FF" }}>Total:</span>
                    <span style={{ fontSize: "18px", fontWeight: "800", color: "#8186FF" }}>FREE</span>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: "20px", padding: "15px", backgroundColor: "#f0f8ff", borderRadius: "10px" }}>
                <p style={{ fontSize: "12px", color: "#666", margin: 0, lineHeight: "1.4" }}>
                  🎉 This is a promotional offer! You're getting this premium sleep gummy absolutely free. 
                  We only need shipping information to process your order.
                </p>
              </div>
            </div>

            {/* Checkout Form - Right Side */}
            <div
              style={{
                backgroundColor: "white",
                borderRadius: "20px",
                padding: "40px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              }}
            >
              <form onSubmit={handleSubmit}>
                {/* Shipping Information */}
                <div style={{ marginBottom: "40px" }}>
                  <h3
                    style={{
                      fontSize: "18px",
                      fontWeight: "700",
                      color: "#333",
                      marginBottom: "20px",
                    }}
                  >
                    Shipping Information
                  </h3>

                  <div
                    style={{
                      display: isStackedShipping ? "flex" : "grid",
                      flexDirection: isStackedShipping ? "column" : undefined,
                      gridTemplateColumns: isStackedShipping ? undefined : "340px 1fr",
                      gap: "20px",
                      alignItems: "stretch",
                    }}
                  >
                    <div
                      style={{
                        borderRadius: "16px",
                        overflow: "hidden",
                        minHeight: isMobileLayout ? "240px" : "360px",
                        backgroundColor: "#e5e7eb",
                        position: "relative",
                      }}
                    >
                      <div ref={mapContainerRef} style={{ width: "100%", height: "100%" }} />
                      {!mapboxReady && (
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: 600,
                            color: "#4B5563",
                            background: "rgba(255,255,255,0.85)",
                            fontSize: "14px",
                          }}
                        >
                          Loading map...
                        </div>
                      )}
                    </div>

                    <div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" }}>
                        <div>
                          <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: "#333", marginBottom: "5px" }}>
                            First Name *
                          </label>
                          <input
                            type="text"
                            value={formData.firstName}
                            onChange={(e) => handleInputChange('firstName', e.target.value)}
                            style={{
                              width: "100%",
                              height: "45px",
                              padding: "12px 15px",
                              border: `1px solid ${errors.firstName ? '#ff4444' : '#ddd'}`,
                              borderRadius: "8px",
                              fontSize: "14px",
                              boxSizing: "border-box",
                              outline: "none",
                              transition: "border-color 0.3s ease",
                            }}
                            onFocus={(e) => {
                              if (!errors.firstName) e.currentTarget.style.borderColor = "#8186FF";
                            }}
                            onBlur={(e) => {
                              if (!errors.firstName) e.currentTarget.style.borderColor = "#ddd";
                            }}
                          />
                          {errors.firstName && (
                            <span style={{ fontSize: "12px", color: "#ff4444", marginTop: "2px", display: "block" }}>
                              {errors.firstName}
                            </span>
                          )}
                        </div>

                        <div>
                          <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: "#333", marginBottom: "5px" }}>
                            Last Name *
                          </label>
                          <input
                            type="text"
                            value={formData.lastName}
                            onChange={(e) => handleInputChange('lastName', e.target.value)}
                            style={{
                              width: "100%",
                              height: "45px",
                              padding: "12px 15px",
                              border: `1px solid ${errors.lastName ? '#ff4444' : '#ddd'}`,
                              borderRadius: "8px",
                              fontSize: "14px",
                              boxSizing: "border-box",
                              outline: "none",
                              transition: "border-color 0.3s ease",
                            }}
                            onFocus={(e) => {
                              if (!errors.lastName) e.currentTarget.style.borderColor = "#8186FF";
                            }}
                            onBlur={(e) => {
                              if (!errors.lastName) e.currentTarget.style.borderColor = "#ddd";
                            }}
                          />
                          {errors.lastName && (
                            <span style={{ fontSize: "12px", color: "#ff4444", marginTop: "2px", display: "block" }}>
                              {errors.lastName}
                            </span>
                          )}
                        </div>
                      </div>

                      <div style={{ marginBottom: "15px" }}>
                        <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: "#333", marginBottom: "5px" }}>
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          style={{
                            width: "100%",
                            height: "45px",
                            padding: "12px 15px",
                            border: `1px solid ${errors.email ? '#ff4444' : '#ddd'}`,
                            borderRadius: "8px",
                            fontSize: "14px",
                            boxSizing: "border-box",
                            outline: "none",
                            transition: "border-color 0.3s ease",
                          }}
                          onFocus={(e) => {
                            if (!errors.email) e.currentTarget.style.borderColor = "#8186FF";
                          }}
                          onBlur={(e) => {
                            if (!errors.email) e.currentTarget.style.borderColor = "#ddd";
                          }}
                        />
                        {errors.email && (
                          <span style={{ fontSize: "12px", color: "#ff4444", marginTop: "2px", display: "block" }}>
                            {errors.email}
                          </span>
                        )}
                      </div>

                      <div style={{ marginBottom: "15px" }}>
                        <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: "#333", marginBottom: "5px" }}>
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          placeholder="+1 (555) 123-4567"
                          style={{
                            width: "100%",
                            height: "45px",
                            padding: "12px 15px",
                            border: `1px solid ${errors.phone ? '#ff4444' : '#ddd'}`,
                            borderRadius: "8px",
                            fontSize: "14px",
                            boxSizing: "border-box",
                            outline: "none",
                            transition: "border-color 0.3s ease",
                          }}
                          onFocus={(e) => {
                            if (!errors.phone) e.currentTarget.style.borderColor = "#8186FF";
                          }}
                          onBlur={(e) => {
                            if (!errors.phone) e.currentTarget.style.borderColor = "#ddd";
                          }}
                        />
                        {errors.phone && (
                          <span style={{ fontSize: "12px", color: "#ff4444", marginTop: "2px", display: "block" }}>
                            {errors.phone}
                          </span>
                        )}
                      </div>

                      <div style={{ marginBottom: "15px", position: "relative" }}>
                        <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: "#333", marginBottom: "5px" }}>
                          Street Address *
                        </label>
                        <input
                          type="text"
                          value={formData.address}
                          onChange={(e) => handleInputChange('address', e.target.value)}
                          placeholder="123 Main Street, Apt 4B"
                          style={{
                            width: "100%",
                            height: "45px",
                            padding: "12px 15px",
                            border: `1px solid ${errors.address ? '#ff4444' : '#ddd'}`,
                            borderRadius: "8px",
                            fontSize: "14px",
                            boxSizing: "border-box",
                            outline: "none",
                            transition: "border-color 0.3s ease",
                          }}
                          onFocus={(e) => {
                            if (!errors.address) e.currentTarget.style.borderColor = "#8186FF";
                            if (addressSuggestions.length > 0) {
                              setShowAddressSuggestions(true);
                            }
                          }}
                          onBlur={(e) => {
                            if (!errors.address) e.currentTarget.style.borderColor = "#ddd";
                            setTimeout(() => setShowAddressSuggestions(false), 150);
                          }}
                        />
                        {showAddressSuggestions && (
                          <div
                            style={{
                              position: "absolute",
                              top: "100%",
                              left: 0,
                              right: 0,
                              backgroundColor: "white",
                              border: "1px solid #ddd",
                              borderRadius: "8px",
                              boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
                              marginTop: "4px",
                              maxHeight: "240px",
                              overflowY: "auto",
                              zIndex: 1100,
                            }}
                          >
                            {addressSuggestions.map((suggestion) => (
                              <button
                                type="button"
                                key={suggestion.id}
                                onClick={() => handleSuggestionSelect(suggestion)}
                                style={{
                                  width: "100%",
                                  textAlign: "left",
                                  padding: "10px 14px",
                                  background: "white",
                                  border: "none",
                                  borderBottom: "1px solid #f3f4f6",
                                  fontSize: "14px",
                                  cursor: "pointer",
                                  transition: "background-color 0.2s ease",
                                }}
                                onMouseEnter={(event) => {
                                  event.currentTarget.style.backgroundColor = "#f8f9fa";
                                }}
                                onMouseLeave={(event) => {
                                  event.currentTarget.style.backgroundColor = "white";
                                }}
                              >
                                {suggestion.label}
                              </button>
                            ))}
                            {isFetchingAddress && (
                              <div style={{ padding: "10px 14px", fontSize: "13px", color: "#6B7280" }}>
                                Searching…
                              </div>
                            )}
                          </div>
                        )}
                        {errors.address && (
                          <span style={{ fontSize: "12px", color: "#ff4444", marginTop: "2px", display: "block" }}>
                            {errors.address}
                          </span>
                        )}
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" }}>
                        <div>
                          <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: "#333", marginBottom: "5px" }}>
                            City *
                          </label>
                          <input
                            type="text"
                            value={formData.city}
                            onChange={(e) => handleInputChange('city', e.target.value)}
                            style={{
                              width: "100%",
                              height: "45px",
                              padding: "12px 15px",
                              border: `1px solid ${errors.city ? '#ff4444' : '#ddd'}`,
                              borderRadius: "8px",
                              fontSize: "14px",
                              boxSizing: "border-box",
                              outline: "none",
                              transition: "border-color 0.3s ease",
                            }}
                            onFocus={(e) => {
                              if (!errors.city) e.currentTarget.style.borderColor = "#8186FF";
                            }}
                            onBlur={(e) => {
                              if (!errors.city) e.currentTarget.style.borderColor = "#ddd";
                            }}
                          />
                          {errors.city && (
                            <span style={{ fontSize: "12px", color: "#ff4444", marginTop: "2px", display: "block" }}>
                              {errors.city}
                            </span>
                          )}
                        </div>

                        <div>
                          <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: "#333", marginBottom: "5px" }}>
                            State/Province *
                          </label>
                          <input
                            type="text"
                            value={formData.state}
                            onChange={(e) => handleInputChange('state', e.target.value)}
                            style={{
                              width: "100%",
                              height: "45px",
                              padding: "12px 15px",
                              border: `1px solid ${errors.state ? '#ff4444' : '#ddd'}`,
                              borderRadius: "8px",
                              fontSize: "14px",
                              boxSizing: "border-box",
                              outline: "none",
                              transition: "border-color 0.3s ease",
                            }}
                            onFocus={(e) => {
                              if (!errors.state) e.currentTarget.style.borderColor = "#8186FF";
                            }}
                            onBlur={(e) => {
                              if (!errors.state) e.currentTarget.style.borderColor = "#ddd";
                            }}
                          />
                          {errors.state && (
                            <span style={{ fontSize: "12px", color: "#ff4444", marginTop: "2px", display: "block" }}>
                              {errors.state}
                            </span>
                          )}
                        </div>
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" }}>
                        <div>
                          <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: "#333", marginBottom: "5px" }}>
                            Postal Code *
                          </label>
                          <input
                            type="text"
                            value={formData.postalCode}
                            onChange={(e) => handleInputChange('postalCode', e.target.value)}
                            style={{
                              width: "100%",
                              height: "45px",
                              padding: "12px 15px",
                              border: `1px solid ${errors.postalCode ? '#ff4444' : '#ddd'}`,
                              borderRadius: "8px",
                              fontSize: "14px",
                              boxSizing: "border-box",
                              outline: "none",
                              transition: "border-color 0.3s ease",
                            }}
                            onFocus={(e) => {
                              if (!errors.postalCode) e.currentTarget.style.borderColor = "#8186FF";
                            }}
                            onBlur={(e) => {
                              if (!errors.postalCode) e.currentTarget.style.borderColor = "#ddd";
                            }}
                          />
                          {errors.postalCode && (
                            <span style={{ fontSize: "12px", color: "#ff4444", marginTop: "2px", display: "block" }}>
                              {errors.postalCode}
                            </span>
                          )}
                        </div>

                        <div style={{ position: "relative" }}>
                          <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: "#333", marginBottom: "5px" }}>
                            Country *
                          </label>
                          <input
                            type="text"
                            value={formData.country}
                            onChange={(e) => {
                              handleInputChange('country', e.target.value);
                              setCountryFilter(e.target.value);
                              setShowCountryDropdown(true);
                            }}
                            onFocus={() => setShowCountryDropdown(true)}
                            onBlur={() => setTimeout(() => setShowCountryDropdown(false), 200)}
                            placeholder="Start typing country name..."
                            style={{
                              width: "100%",
                              height: "45px",
                              padding: "12px 15px",
                              border: `1px solid ${errors.country ? '#ff4444' : '#ddd'}`,
                              borderRadius: "8px",
                              fontSize: "14px",
                              boxSizing: "border-box",
                              outline: "none",
                              transition: "border-color 0.3s ease",
                            }}
                          />
                          {showCountryDropdown && filteredCountries.length > 0 && (
                            <div
                              style={{
                                position: "absolute",
                                top: "100%",
                                left: 0,
                                right: 0,
                                backgroundColor: "white",
                                border: "1px solid #ddd",
                                borderRadius: "8px",
                                maxHeight: "200px",
                                overflowY: "auto",
                                zIndex: 1000,
                                boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                              }}
                            >
                              {filteredCountries.slice(0, 10).map((country) => (
                                <div
                                  key={country}
                                  onClick={() => {
                                    handleInputChange('country', country);
                                    setShowCountryDropdown(false);
                                  }}
                                  style={{
                                    padding: "10px 15px",
                                    cursor: "pointer",
                                    borderBottom: "1px solid #f0f0f0",
                                    fontSize: "14px",
                                    transition: "background-color 0.2s ease",
                                  }}
                                  onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = "#f8f9fa";
                                  }}
                                  onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = "white";
                                  }}
                                >
                                  {country}
                                </div>
                              ))}
                            </div>
                          )}
                          {errors.country && (
                            <span style={{ fontSize: "12px", color: "#ff4444", marginTop: "2px", display: "block" }}>
                              {errors.country}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Information */}
                <div style={{ marginBottom: "30px" }}>
                  <h3
                    style={{
                      fontSize: "18px",
                      fontWeight: "700",
                      color: "#333",
                      marginBottom: "20px",
                    }}
                  >
                    Payment Information
                  </h3>

                  <div style={{ marginBottom: "15px" }}>
                    <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: "#333", marginBottom: "5px" }}>
                      Card Number *
                    </label>
                    <div style={{ position: "relative" }}>
                      <input
                        type="text"
                        value={formData.cardNumber}
                        onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                        placeholder="1234 5678 9012 3456"
                        style={{
                          width: "100%",
                          height: "45px",
                          padding: "12px 60px 12px 15px",
                          border: `1px solid ${errors.cardNumber ? '#ff4444' : '#ddd'}`,
                          borderRadius: "8px",
                          fontSize: "14px",
                          boxSizing: "border-box",
                          outline: "none",
                          transition: "border-color 0.3s ease",
                        }}
                        onFocus={(e) => {
                          if (!errors.cardNumber) e.currentTarget.style.borderColor = "#8186FF";
                        }}
                        onBlur={(e) => {
                          if (!errors.cardNumber) e.currentTarget.style.borderColor = "#ddd";
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          right: "10px",
                          top: "50%",
                          transform: "translateY(-50%)",
                          display: "flex",
                          gap: "3px",
                        }}
                      >
                        <div
                          style={{
                            width: "24px",
                            height: "16px",
                            borderRadius: "3px",
                            backgroundColor: cardType === 'visa' ? "#1a1f71" : "#e0e0e0",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "8px",
                            color: "white",
                            fontWeight: "bold",
                          }}
                        >
                          VISA
                        </div>
                        <div
                          style={{
                            width: "24px",
                            height: "16px",
                            borderRadius: "3px",
                            backgroundColor: cardType === 'mastercard' ? "#eb001b" : "#e0e0e0",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "6px",
                            color: "white",
                            fontWeight: "bold",
                          }}
                        >
                          MC
                        </div>
                        <div
                          style={{
                            width: "24px",
                            height: "16px",
                            borderRadius: "3px",
                            backgroundColor: cardType === 'amex' ? "#006fcf" : "#e0e0e0",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "6px",
                            color: "white",
                            fontWeight: "bold",
                          }}
                        >
                          AMEX
                        </div>
                      </div>
                    </div>
                    {errors.cardNumber && (
                      <span style={{ fontSize: "12px", color: "#ff4444", marginTop: "2px", display: "block" }}>
                        {errors.cardNumber}
                      </span>
                    )}
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "15px", marginBottom: "15px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: "#333", marginBottom: "5px" }}>
                        Expiry Date *
                      </label>
                      <input
                        type="text"
                        value={formData.expiryDate}
                        onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                        placeholder="MM/YY"
                        style={{
                          width: "100%",
                          height: "45px",
                          padding: "12px 15px",
                          border: `1px solid ${errors.expiryDate ? '#ff4444' : '#ddd'}`,
                          borderRadius: "8px",
                          fontSize: "14px",
                          boxSizing: "border-box",
                          outline: "none",
                          transition: "border-color 0.3s ease",
                        }}
                        onFocus={(e) => {
                          if (!errors.expiryDate) e.currentTarget.style.borderColor = "#8186FF";
                        }}
                        onBlur={(e) => {
                          if (!errors.expiryDate) e.currentTarget.style.borderColor = "#ddd";
                        }}
                      />
                      {errors.expiryDate && (
                        <span style={{ fontSize: "12px", color: "#ff4444", marginTop: "2px", display: "block" }}>
                          {errors.expiryDate}
                        </span>
                      )}
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: "#333", marginBottom: "5px" }}>
                        CVV *
                      </label>
                      <input
                        type="text"
                        value={formData.cvv}
                        onChange={(e) => handleInputChange('cvv', e.target.value)}
                        placeholder="123"
                        style={{
                          width: "100%",
                          height: "45px",
                          padding: "12px 15px",
                          border: `1px solid ${errors.cvv ? '#ff4444' : '#ddd'}`,
                          borderRadius: "8px",
                          fontSize: "14px",
                          boxSizing: "border-box",
                          outline: "none",
                          transition: "border-color 0.3s ease",
                        }}
                        onFocus={(e) => {
                          if (!errors.cvv) e.currentTarget.style.borderColor = "#8186FF";
                        }}
                        onBlur={(e) => {
                          if (!errors.cvv) e.currentTarget.style.borderColor = "#ddd";
                        }}
                      />
                      {errors.cvv && (
                        <span style={{ fontSize: "12px", color: "#ff4444", marginTop: "2px", display: "block" }}>
                          {errors.cvv}
                        </span>
                      )}
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: "#333", marginBottom: "5px" }}>
                        Cardholder Name *
                      </label>
                      <input
                        type="text"
                        value={formData.cardholderName}
                        onChange={(e) => handleInputChange('cardholderName', e.target.value)}
                        placeholder="John Doe"
                        style={{
                          width: "100%",
                          height: "45px",
                          padding: "12px 15px",
                          border: `1px solid ${errors.cardholderName ? '#ff4444' : '#ddd'}`,
                          borderRadius: "8px",
                          fontSize: "14px",
                          boxSizing: "border-box",
                          outline: "none",
                          transition: "border-color 0.3s ease",
                        }}
                        onFocus={(e) => {
                          if (!errors.cardholderName) e.currentTarget.style.borderColor = "#8186FF";
                        }}
                        onBlur={(e) => {
                          if (!errors.cardholderName) e.currentTarget.style.borderColor = "#ddd";
                        }}
                      />
                      {errors.cardholderName && (
                        <span style={{ fontSize: "12px", color: "#ff4444", marginTop: "2px", display: "block" }}>
                          {errors.cardholderName}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    width: "100%",
                    height: "55px",
                    backgroundColor: isSubmitting ? "#ccc" : "#8186FF",
                    color: "white",
                    border: "none",
                    borderRadius: "12px",
                    fontSize: "16px",
                    fontWeight: "700",
                    cursor: isSubmitting ? "not-allowed" : "pointer",
                    transition: "background-color 0.3s ease",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                  }}
                  onMouseEnter={(e) => {
                    if (!isSubmitting) e.currentTarget.style.backgroundColor = "#7176F0";
                  }}
                  onMouseLeave={(e) => {
                    if (!isSubmitting) e.currentTarget.style.backgroundColor = "#8186FF";
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <div
                        style={{
                          width: "20px",
                          height: "20px",
                          border: "2px solid #ffffff40",
                          borderTop: "2px solid white",
                          borderRadius: "50%",
                          animation: "spin 1s linear infinite",
                        }}
                      />
                      Processing...
                    </>
                  ) : (
                    "Complete Order"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}
