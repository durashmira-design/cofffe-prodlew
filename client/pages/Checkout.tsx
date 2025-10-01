import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CreditCard, Mail, Check, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { countries } from "@shared/countries";

interface FormData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardHolder: string;
}

interface FormErrors {
  email?: string;
  firstName?: string;
  lastName?: string;
  address?: string;
  city?: string;
  postalCode?: string;
  country?: string;
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
  cardHolder?: string;
}

type FlowStage = "idle" | "processing" | "3ds_intro" | "3ds_challenge" | "rejected" | "completed";

export default function Checkout() {
  const { cartItem, removeFromCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardHolder: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [stage, setStage] = useState<FlowStage>("idle");

  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState<string | undefined>(undefined);
  const [resendSeconds, setResendSeconds] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const timersRef = useRef<number[]>([]);
  const resendIntervalRef = useRef<number | null>(null);

  // Redirect if no item in cart
  useEffect(() => {
    if (!cartItem) {
      navigate("/shop");
    }
  }, [cartItem, navigate]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current = [];
      if (resendIntervalRef.current) {
        clearInterval(resendIntervalRef.current);
        resendIntervalRef.current = null;
      }
    };
  }, []);

  if (!cartItem) {
    return null;
  }

  const luhnCheck = (num: string): boolean => {
    let sum = 0;
    let shouldDouble = false;
    for (let i = num.length - 1; i >= 0; i--) {
      let digit = parseInt(num[i], 10);
      if (shouldDouble) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
      shouldDouble = !shouldDouble;
    }
    return sum % 10 === 0;
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Email validation (optional)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email.trim() && !emailRegex.test(formData.email)) {
      newErrors.email = "Podaj poprawny adres e‑mail";
    }

    const nameRegex = /^[\p{L}\p{M}'\- ]+$/u;

    // Name validation
    if (!formData.firstName.trim()) {
      newErrors.firstName = "Imię jest wymagane";
    } else if (!nameRegex.test(formData.firstName)) {
      newErrors.firstName = "Dozwolone są tylko litery, spacje, łączniki i apostrofy";
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Nazwisko jest wymagane";
    } else if (!nameRegex.test(formData.lastName)) {
      newErrors.lastName = "Dozwolone są tylko litery, spacje, łączniki i apostrofy";
    }

    // Adres validation
    if (!formData.address.trim()) {
      newErrors.address = "Adres jest wymagany";
    }
    if (!formData.city.trim()) {
      newErrors.city = "Miasto jest wymagane";
    } else if (!nameRegex.test(formData.city)) {
      newErrors.city = "Dozwolone są tylko litery, spacje, łączniki i apostrofy";
    }
    if (!formData.postalCode.trim()) {
      newErrors.postalCode = "Kod pocztowy jest wymagany";
    } else {
      const pc = formData.postalCode.trim();
      const pcRegex = /^[A-Za-z0-9][A-Za-z0-9 \-]{1,8}[A-Za-z0-9]$/;
      if (pc.length < 3 || pc.length > 10 || !pcRegex.test(pc)) {
        newErrors.postalCode = "Użyj 3–10 znaków (litery/cyfry; dozwolone spacje lub łączniki)";
      }
    }
    if (!formData.country.trim()) {
      newErrors.country = "Kraj jest wymagany";
    }

    // Card validation
    const rawCard = formData.cardNumber.replace(/\s/g, "");
    if (!rawCard.trim()) {
      newErrors.cardNumber = "Numer karty jest wymagany";
    } else if (!/^\d{16}$/.test(rawCard) || !luhnCheck(rawCard)) {
      newErrors.cardNumber = "Podaj poprawny numer karty";
    }

    const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if (!formData.expiryDate.trim()) {
      newErrors.expiryDate = "Data ważności jest wymagana";
    } else if (!expiryRegex.test(formData.expiryDate)) {
      newErrors.expiryDate = "Podaj poprawną datę ważności (MM/RR)";
    } else {
      const [mmStr, yyStr] = formData.expiryDate.split("/");
      const mm = parseInt(mmStr, 10);
      const yy = parseInt(yyStr, 10);
      const year = 2000 + yy;
      const minYear = 2025;
      const minMonth = 9;
      if (year < minYear || (year === minYear && mm < minMonth)) {
        newErrors.expiryDate = "Data ważności musi być nie wcześniejsza niż 09/2025";
      }
    }

    const cvvRegex = /^\d{3,4}$/;
    if (!formData.cvv.trim()) {
      newErrors.cvv = "Kod CVV jest wymagany";
    } else if (!cvvRegex.test(formData.cvv)) {
      newErrors.cvv = "Podaj poprawny kod CVV";
    }

    if (!formData.cardHolder.trim()) {
      newErrors.cardHolder = "Imię i nazwisko posiadacza karty są wymagane";
    } else if (!nameRegex.test(formData.cardHolder)) {
      newErrors.cardHolder = "Dozwolone są tylko litery, spacje, łączniki i apostrofy";
    } else {
      const parts = formData.cardHolder.trim().split(/\s+/);
      if (parts.length < 2) {
        newErrors.cardHolder = "Wpisz imię i nazwisko";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    // Format card number
    if (name === "cardNumber") {
      const formatted = value
        .replace(/\D/g, "")
        .replace(/(.{4})/g, "$1 ")
        .trim()
        .slice(0, 19);
      setFormData((prev) => ({ ...prev, [name]: formatted }));
    }
    // Format expiry date
    else if (name === "expiryDate") {
      const formatted = value
        .replace(/\D/g, "")
        .slice(0, 4)
        .replace(/(\d{2})(\d{0,2})/, (m, a, b) => (b ? `${a}/${b}` : a));
      setFormData((prev) => ({ ...prev, [name]: formatted }));
    }
    // Format CVV
    else if (name === "cvv") {
      const formatted = value.replace(/\D/g, "").slice(0, 4);
      setFormData((prev) => ({ ...prev, [name]: formatted }));
    }
    // Numeric postal code
    else if (name === "postalCode") {
      const formatted = value
        .toUpperCase()
        .replace(/[^A-Z0-9 \-]/g, "")
        .slice(0, 10);
      setFormData((prev) => ({ ...prev, [name]: formatted }));
    }
    // Text-only fields (supporting unicode letters)
    else if (
      name === "firstName" ||
      name === "lastName" ||
      name === "city" ||
      name === "cardHolder"
    ) {
      const formatted = value.replace(/[^\p{L}\p{M}\s'\-]/gu, "");
      setFormData((prev) => ({ ...prev, [name]: formatted }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const startResendCountdown = () => {
    setResendSeconds(30);
    setCanResend(false);
    if (resendIntervalRef.current) {
      clearInterval(resendIntervalRef.current);
      resendIntervalRef.current = null;
    }
    const id = window.setInterval(() => {
      setResendSeconds((prev) => {
        if (prev <= 1) {
          if (resendIntervalRef.current) {
            clearInterval(resendIntervalRef.current);
            resendIntervalRef.current = null;
          }
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    resendIntervalRef.current = id;
  };

  useEffect(() => {
    if (stage === "3ds_challenge") {
      startResendCountdown();
    } else {
      if (resendIntervalRef.current) {
        clearInterval(resendIntervalRef.current);
        resendIntervalRef.current = null;
      }
    }
  }, [stage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setStage("processing");

    const t1 = window.setTimeout(() => {
      setStage("3ds_intro");

      const t2 = window.setTimeout(() => {
        setStage("3ds_challenge");
      }, 2000);
      timersRef.current.push(t2);
    }, 3000);
    timersRef.current.push(t1);
  };

  const submitOtp = () => {
    if (!/^\d{6}$/.test(otp)) {
      setOtpError("Wpisz 6‑cyfrowy kod");
      return;
    }
    setOtpError(undefined);
    // Show processing for 5 seconds, then always fail and preserve fields except CVV
    setStage("processing");
    const t = window.setTimeout(() => {
      setStage("rejected");
      setIsSubmitting(false);
      setOtp("");
      setFormData((prev) => ({ ...prev, cvv: "" }));
    }, 5000);
    timersRef.current.push(t);
  };

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-transparent">
        <div className="container mx-auto px-2 md:px-4 py-20 md:py-32">
          <div className="max-w-md mx-auto text-center">
            <div className="w-16 h-16 bg-koffee-green rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-koffee-dark-blue" />
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-koffee-dark-blue mb-4 font-archivo">
              Zamówienie potwierdzone!
            </h1>

            <p className="text-koffee-text-gray mb-8">
              Dziękujemy za zamówienie. Twoja darmowa próbka zostanie do Ciebie wysłana
              wkrótce.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/shop">
                <Button className="bg-koffee-purple text-white hover:bg-koffee-purple/90">
                  Kontynuuj zakupy
                </Button>
              </Link>
              <Link to="/">
                <Button
                  variant="outline"
                  className="border-koffee-dark-blue text-koffee-dark-blue hover:bg-koffee-dark-blue hover:text-white"
                >
                  Powrót na stronę główną
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-koffee-gray">
      <div className="bg-white border-b">
        <div className="container mx-auto px-2 md:px-4 py-4">
          <Link
            to="/shop"
            className="inline-flex items-center text-koffee-dark-blue hover:text-koffee-purple transition-colors"
          >
            <ArrowLeft className="w-4 md:w-5 h-4 md:h-5 mr-1 md:mr-2" />
            <span className="text-sm md:text-base">Wróć do sklepu</span>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-2 md:px-4 py-6 md:py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-koffee-dark-blue mb-6 md:mb-8 font-archivo text-center">
            Finalizacja zakupu
          </h1>

          <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
            <div className="bg-white rounded-2xl p-4 md:p-6 shadow-md">
              <h2 className="text-xl font-bold text-koffee-dark-blue mb-6">
                Podsumowanie zamówienia
              </h2>

              <div className="flex gap-4">
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={cartItem.product.image}
                    alt={cartItem.product.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-koffee-dark-blue mb-1">
                    {cartItem.product.name}
                  </h3>
                  <p className="text-sm text-koffee-text-gray mb-2">
                    {cartItem.product.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-koffee-text-gray">Ilość: 1</span>
                    <span className="font-bold text-koffee-dark-blue">
                      <p>0.00$</p>
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t mt-6 pt-6">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span className="text-koffee-dark-blue">Razem</span>
                  <span className="text-koffee-dark-blue"><p>0.00$</p></span>
                </div>
                <p className="text-sm text-koffee-green mt-2">Darmowa próbka — bez opłat</p>
                <p className="text-sm text-koffee-text-gray">Próbka: 250 g</p>
                <p className="text-sm text-koffee-text-gray mt-1">Nie zostanie pobrana żadna opłata. Dane karty są wymagane wyłącznie w celu zapobiegania nadużyciom i weryfikacji.</p>
              </div>
            </div>

            <div className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6 pb-24 md:pb-0">
                <div className="bg-white rounded-2xl p-4 md:p-6 shadow-md">
                  <h3 className="text-lg font-bold text-koffee-dark-blue mb-4">Dane kontaktowe</h3>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                      Adres e‑mail (opcjonalnie)
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-koffee-text-gray" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full pl-10 pr-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.email ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="Wpisz swój adres e‑mail (opcjonalnie)"
                      />
                    </div>
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-4 md:p-6 shadow-md">
                  <h3 className="text-lg font-bold text-koffee-dark-blue mb-4">Adres dostawy</h3>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                        Imię
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.firstName ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="Imię"
                      />
                      {errors.firstName && <p className="mt-1 text-xs text-red-600">{errors.firstName}</p>}
                    </div>

                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                        Nazwisko
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.lastName ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="Nazwisko"
                      />
                      {errors.lastName && <p className="mt-1 text-xs text-red-600">{errors.lastName}</p>}
                    </div>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="address" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                      Adres
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                        errors.address ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                      }`}
                      placeholder="Ulica i numer"
                    />
                    {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address}</p>}
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="city" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                        Miasto
                      </label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.city ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="Miasto"
                      />
                      {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city}</p>}
                    </div>

                    <div>
                      <label htmlFor="postalCode" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                        Kod pocztowy
                      </label>
                      <input
                        type="text"
                        id="postalCode"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        inputMode="text"
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.postalCode ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="Kod pocztowy"
                      />
                      {errors.postalCode && <p className="mt-1 text-xs text-red-600">{errors.postalCode}</p>}
                    </div>

                    <div className="col-span-2 md:col-span-1">
                      <label htmlFor="country" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                        Kraj
                      </label>
                      <select
                        id="country"
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.country ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                      >
                        <option value="">Wybierz kraj</option>
                        {countries.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                      {errors.country && <p className="mt-1 text-xs text-red-600">{errors.country}</p>}
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-4 md:p-6 shadow-md">
                  <h3 className="text-lg font-bold text-koffee-dark-blue mb-4">Informacje o płatności</h3>

                  <div className="mb-4">
                    <label htmlFor="cardNumber" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                      Numer karty
                    </label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-koffee-text-gray" />
                      <input
                        type="text"
                        id="cardNumber"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        maxLength={19}
                        inputMode="numeric"
                        pattern="[0-9 ]*"
                        className={`w-full pl-10 pr-20 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.cardNumber ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="1234 5678 9012 3456"
                      />
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex gap-1">
                        <img
                          src="https://cdn.builder.io/api/v1/image/assets%2Fc645f7ad8ddf4135a50bb0effd13556f%2Fce8fa20f0f584305997480d2b1238308"
                          alt="Visa"
                          loading="lazy"
                          decoding="async"
                          className="w-5 h-5"
                          style={{ margin: "-2px 0 -7px 6px", border: "1px solid rgba(255, 255, 255, 1)" }}
                        />
                        <img
                          src="https://cdn.builder.io/api/v1/image/assets%2Faa57fa3495ed440bb8d5e43633a5eae3%2Fb06545ee54ef4728b9c82a7890201872"
                          alt="Mastercard"
                          loading="lazy"
                          decoding="async"
                          className="w-6 h-4 bg-white border border-gray-100"
                          style={{ color: "rgb(40, 50, 79)" }}
                        />
                      </div>
                    </div>
                    {errors.cardNumber && <p className="mt-1 text-xs text-red-600">{errors.cardNumber}</p>}
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="col-span-2">
                      <label htmlFor="expiryDate" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                        Data ważności
                      </label>
                      <input
                        type="text"
                        id="expiryDate"
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        maxLength={5}
                        inputMode="numeric"
                        pattern="[0-9/]*"
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.expiryDate ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="MM/YY"
                      />
                      {errors.expiryDate && <p className="mt-1 text-xs text-red-600">{errors.expiryDate}</p>}
                    </div>

                    <div>
                      <label htmlFor="cvv" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        id="cvv"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        maxLength={4}
                        inputMode="numeric"
                        pattern="[0-9]*"
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.cvv ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="123"
                      />
                      {errors.cvv && <p className="mt-1 text-xs text-red-600">{errors.cvv}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cardHolder" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                      Imię i nazwisko posiadacza karty
                    </label>
                    <input
                      type="text"
                      id="cardHolder"
                      name="cardHolder"
                      value={formData.cardHolder}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                        errors.cardHolder ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                      }`}
                      placeholder="Imię i nazwisko na karcie"
                    />
                    {errors.cardHolder && <p className="mt-1 text-xs text-red-600">{errors.cardHolder}</p>}
                  </div>
                </div>

                {/* Mobile sticky confirm button */}
                <div className="block md:hidden sticky bottom-[calc(env(safe-area-inset-bottom)+1rem)] z-30">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-koffee-green text-koffee-dark-blue hover:bg-koffee-green/90 py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <div className="w-5 h-5 border-2 border-koffee-dark-blue border-t-transparent rounded-full animate-spin"></div>
                        Przetwarzanie...
                      </span>
                    ) : (
                      "Potwierdź zamówienie"
                    )}
                  </Button>
                </div>

                {/* Desktop confirm button */}
                <div className="hidden md:block">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-koffee-green text-koffee-dark-blue hover:bg-koffee-green/90 py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <div className="w-5 h-5 border-2 border-koffee-dark-blue border-t-transparent rounded-full animate-spin"></div>
                        Przetwarzanie...
                      </span>
                    ) : (
                      "Potwierdź zamówienie"
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {stage === "processing" && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-6 w-[90%] max-w-sm text-center shadow-xl">
            <div className="w-10 h-10 border-4 border-koffee-purple border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-koffee-dark-blue font-semibold">Przetwarzanie płatności…</p>
            <p className="text-sm text-koffee-text-gray mt-1">Proszę czekać</p>
          </div>
        </div>
      )}

      {stage === "3ds_intro" && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-6 w-[90%] max-w-sm text-center shadow-xl">

            <div className="w-8 h-8 border-4 border-koffee-dark-blue border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-koffee-dark-blue font-semibold">3D Secure</p>
            <p className="text-sm text-koffee-text-gray mt-1">Uwierzytelnianie…</p>
          </div>
        </div>
      )}

      {stage === "3ds_challenge" && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-6 w-[90%] max-w-sm text-center shadow-xl">

            <h4 className="text-lg font-semibold text-koffee-dark-blue mb-2">Weryfikacja 3D Secure</h4>
            <p className="text-sm text-koffee-text-gray mb-4">Wpisz 6‑cyfrowy kod wysłany na Twój telefon</p>
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={6}
              value={otp}
              onChange={(e) => {
                const v = e.target.value.replace(/\D/g, "").slice(0, 6);
                setOtp(v);
                if (otpError) setOtpError(undefined);
              }}
              className="w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple tracking-widest text-center"
              placeholder="••••••"
            />
            {otpError && <p className="mt-2 text-xs text-red-600">{otpError}</p>}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                className="border-koffee-dark-blue text-koffee-dark-blue hover:bg-koffee-dark-blue hover:text-white"
                onClick={() => {
                  setStage("idle");
                  setIsSubmitting(false);
                  setOtp("");
                  setOtpError(undefined);
                }}
              >
                Anuluj
              </Button>
              <Button className="bg-koffee-purple text-white hover:bg-koffee-purple/90" onClick={submitOtp}>
                Potwierdź
              </Button>
            </div>
            <div className="mt-3">
              <button
                type="button"
                disabled={!canResend}
                onClick={() => {
                  if (!canResend) return;
                  setOtp("");
                  setOtpError(undefined);
                  startResendCountdown();
                }}
                className={`text-sm underline ${canResend ? "text-koffee-dark-blue" : "text-gray-400 cursor-not-allowed"}`}
              >
                {canResend ? "Wyślij kod ponownie" : `Wyślij kod ponownie za ${resendSeconds}s`}
              </button>
            </div>
          </div>
        </div>
      )}

      {stage === "rejected" && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-6 w-[90%] max-w-sm text-center shadow-xl">
            <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-3">
              <XCircle className="w-8 h-8 text-red-600" />
            </div>
            <h4 className="text-lg font-semibold text-koffee-dark-blue mb-2">Płatność odrzucona</h4>
            <p className="text-sm text-koffee-text-gray mb-4">Spróbuj ponownie lub użyj innej karty.</p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                className="border-koffee-dark-blue text-koffee-dark-blue hover:bg-koffee-dark-blue hover:text-white"
                onClick={() => {
                  setOtp("");
                  setOtpError(undefined);
                  setIsSubmitting(false);
                  setStage("idle");
                }}
              >
                Spróbuj ponownie
              </Button>
              <Button
                className="bg-koffee-purple text-white hover:bg-koffee-purple/90"
                onClick={() => {
                  setIsSubmitting(false);
                  setStage("idle");
                }}
              >
                Użyj innej karty
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
