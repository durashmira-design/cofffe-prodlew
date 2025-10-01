import { useCart } from "../contexts/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useState } from "react";
import { RawImg } from "@components";

const onlyDigits = (v: string) => v.replace(/\D+/g, "");

function luhnCheck(num: string) {
  let sum = 0;
  let shouldDouble = false;
  for (let i = num.length - 1; i >= 0; i--) {
    let digit = parseInt(num.charAt(i), 10);
    if (Number.isNaN(digit)) return false;
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

const schema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Wpisz imię i nazwisko")
    .regex(/^[A-Za-zÀ-ÿ'\- ]+$/u, "Dozwolone tylko litery, spacje, łącznik i apostrof"),
  email: z.string().trim().email("Wpisz poprawny e‑mail"),
  phone: z
    .string()
    .transform((v) => onlyDigits(v))
    .refine((v) => v.length >= 7 && v.length <= 15, "Wpisz 7–15 cyfr"),
  address1: z.string().trim().min(5, "Wpisz poprawny adres"),
  address2: z.string().trim().optional(),
  city: z.string().trim().min(2, "Wpisz miasto"),
  state: z.string().trim().min(2, "Wpisz województwo/region"),
  postalCode: z
    .string()
    .transform((v) => v.replace(/[^A-Za-z0-9\- ]+/g, ""))
    .refine((v) => v.length >= 3 && v.length <= 10, "Wpisz prawidłowy kod"),
  country: z.string().trim().min(2, "Wpisz kraj"),
  cardName: z
    .string()
    .trim()
    .min(2, "Wpisz nazwisko posiadacza karty")
    .regex(/^[A-Za-zÀ-ÿ'\- ]+$/u, "Dozwolone tylko litery, spacje, łącznik i apostrof"),
  cardNumber: z
    .string()
    .transform((v) => onlyDigits(v))
    .refine((v) => v.length >= 12 && v.length <= 19, "Enter 12–19 digits")
    .refine((v) => luhnCheck(v), "Nieprawidłowy numer karty"),
  expiry: z
    .string()
    .transform((v) => v.replace(/[^0-9/]/g, ""))
    .refine((v) => /^\d{2}\/\d{2}$/.test(v), "Użyj MM/RR")
    .refine((v) => {
      const [mm, yy] = v.split("/");
      const month = parseInt(mm, 10);
      if (month < 1 || month > 12) return false;
      const year = 2000 + parseInt(yy, 10);
      const now = new Date();
      const endOfMonth = new Date(year, month, 0, 23, 59, 59, 999);
      return endOfMonth >= now;
    }, "Data karty wygasła"),
  cvc: z
    .string()
    .transform((v) => onlyDigits(v))
    .refine((v) => v.length === 3 || v.length === 4, "Wpisz 3 lub 4 cyfry"),
});

type FormData = z.infer<typeof schema>;

export default function Kasa() {
  const { state, clearCart } = useCart();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [stage, setStage] = useState<"idle" | "processing" | "launching" | "otp" | "verifying" | "declined">("idle");
  const [cardLast4, setCardLast4] = useState<string>("");
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [otpTimer, setOtpTimer] = useState(30);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    getValues,
  } = useForm<FormData>({ resolver: zodResolver(schema), mode: "onBlur" });

  const items = state.items;
  const total = useMemo(() => 0, [state.itemCount]);

  useEffect(() => {
    // Enforce sanitized inputs while typing
    const handleFormat = (e: Event) => {
      const target = e.target as HTMLInputElement;
      if (!target || !target.name) return;
      if (target.name === "cardNumber" || target.name === "cvc" || target.name === "phone") {
        const digits = onlyDigits(target.value);
        setValue(target.name as any, digits, { shouldValidate: false, shouldDirty: true });
      } else if (target.name === "expiry") {
        const raw = target.value.replace(/[^0-9]/g, "");
        const mm = raw.slice(0, 2);
        const yy = raw.slice(2, 4);
        const formatted = yy ? `${mm}/${yy}` : mm;
        setValue("expiry", formatted, { shouldValidate: false, shouldDirty: true });
      }
    };
    const node = document.getElementById("checkout-form");
    node?.addEventListener("input", handleFormat);
    return () => node?.removeEventListener("input", handleFormat);
  }, [setValue]);

  useEffect(() => {
    if (stage !== "otp") return;
    if (otpTimer <= 0) return;
    const id = setInterval(() => setOtpTimer((t) => (t > 0 ? t - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [stage, otpTimer]);

  const onSubmit = async (_data: FormData) => {
    setSubmitting(true);
    setOtp("");
    setOtpError("");
    const digits = onlyDigits(getValues("cardNumber"));
    setCardLast4(digits.slice(-4));
    setStage("processing");
    setTimeout(() => {
      setStage("launching");
      setTimeout(() => {
        setSubmitting(false);
        setOtpTimer(30);
        setStage("otp");
      }, 3000);
    }, 3000);
  };

  const handleZweryfikujOtp = async () => {
    setOtpError("");
    const code = onlyDigits(otp);
    if (code.length !== 6) {
      setOtpError("Wpisz 6‑cyfrowy kod");
      return;
    }
    setSubmitting(true);
    setStage("verifying");
    setTimeout(() => {
      setSubmitting(false);
      setStage("declined");
    }, 4000);
  };

  const handleResend = () => {
    if (otpTimer === 0 && stage === "otp") {
      setOtp("");
      setOtpError("");
      setOtpTimer(30);
    }
  };

  const resetAfterDecline = () => {
    setStage("idle");
    setOtp("");
    setOtpError("");
    setOtpTimer(30);
    setSubmitting(false);
    setValue("cardName", "", { shouldValidate: false });
    setValue("cardNumber", "", { shouldValidate: false });
    setValue("expiry", "", { shouldValidate: false });
    setValue("cvc", "", { shouldValidate: false });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-2xl font-semibold mb-2">Twoje zamówienie próbne jest puste</h1>
          <Link to="/" className="text-amber-600 underline">Wróć do sklepu</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-xl font-serif">Amaya Roastery</Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-12 py-8 pb-28" style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 6rem)' }}>
        {(stage === "processing" || stage === "launching" || stage === "verifying") && (
          <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center" onKeyDown={(e) => { if (e.key === 'Escape') setStage('idle'); }}>
            <div className="bg-white rounded-lg shadow p-6 w-80 text-center" tabIndex={-1}>
              <div className="mx-auto mb-4 h-10 w-10 rounded-full border-4 border-gray-300 border-t-amber-600 animate-spin" aria-hidden="true"></div>
              <p className="text-sm text-gray-800 font-medium">
                {stage === "processing" && "Przetwarzanie..."}
                {stage === "launching" && "Launching 3DS Challenge..."}
                {stage === "verifying" && "Przetwarzanie..."}
              </p>
            </div>
          </div>
        )}
        {stage === "otp" && (
          <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center" onKeyDown={(e) => { if (e.key === 'Escape') { setStage('idle'); setSubmitting(false); } }}>
            <div className="bg-white rounded-lg shadow p-6 w-full max-w-md" tabIndex={-1}>
              <h2 className="text-lg font-semibold mb-2">Weryfikacja 3D Secure</h2>
              <p className="text-sm text-gray-600 mb-4">
                Wprowadź 6‑cyfrowy kod wysłany na telefon powiązany z kartą kończącą się na {cardLast4}.
              </p>
              <div className="flex items-center gap-3 mb-2">
                <input
                  inputMode="numeric"
                  value={otp}
                  onChange={(e) => setOtp(onlyDigits(e.target.value))}
                  maxLength={6}
                  className="w-40 tracking-widest text-center rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  placeholder="••••••"
                  aria-label="One-time password"
                />
                <button onClick={handleZweryfikujOtp} className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-md font-medium">Zweryfikuj</button>
              </div>
              {otpError && <p className="text-xs text-red-600 mb-2">{otpError}</p>}
              <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
                <span>Ponowne wysłanie dostępne za 00:{String(otpTimer).padStart(2, '0')}</span>
                <button onClick={handleResend} disabled={otpTimer > 0} className="text-amber-600 disabled:text-gray-300 disabled:cursor-not-allowed underline">Wyślij kod ponownie</button>
              </div>
              <p className="text-[11px] text-gray-500 mt-3">Nie zamykaj tego okna.</p>
            </div>
          </div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <section className="lg:col-span-2">
            <h1 className="text-2xl font-semibold mb-4">Kasa</h1>
            <p className="text-sm text-gray-600 mb-6">Karta jest wymagana wyłącznie do potwierdzenia zamówienia i zapobiegania nadużyciom. Twoje zamówienie próbne nie zostanie obciążone.</p>

            <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold mb-4">Dane do wysyłki</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold uppercase text-gray-700">Imię i nazwisko</label>
                    <input {...register("fullName")} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500" autoComplete="name" />
                    {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName.message}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-gray-700">Email</label>
                    <input type="email" {...register("email")} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500" autoComplete="email" />
                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-gray-700">Telefon</label>
                    <input inputMode="numeric" {...register("phone")} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500" autoComplete="tel" />
                    {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone.message}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-gray-700">Kraj</label>
                    <input {...register("country")} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500" autoComplete="country-name" />
                    {errors.country && <p className="text-xs text-red-600 mt-1">{errors.country.message}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold uppercase text-gray-700">Adres – linia 1</label>
                    <input {...register("address1")} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500" autoComplete="address-line1" />
                    {errors.address1 && <p className="text-xs text-red-600 mt-1">{errors.address1.message}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold uppercase text-gray-700">Adres – linia 2 (opcjonalnie)</label>
                    <input {...register("address2")} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500" autoComplete="address-line2" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-gray-700">Miasto</label>
                    <input {...register("city")} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500" autoComplete="address-level2" />
                    {errors.city && <p className="text-xs text-red-600 mt-1">{errors.city.message}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-gray-700">Województwo/Region</label>
                    <input {...register("state")} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500" autoComplete="address-level1" />
                    {errors.state && <p className="text-xs text-red-600 mt-1">{errors.state.message}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-gray-700">Kod pocztowy</label>
                    <input {...register("postalCode")} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500" autoComplete="postal-code" />
                    {errors.postalCode && <p className="text-xs text-red-600 mt-1">{errors.postalCode.message}</p>}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold mb-4">Dane karty</h2>
                <div className="flex items-center gap-3 mb-4">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-6" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-10" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold uppercase text-gray-700">Imię i nazwisko na karcie</label>
                    <input {...register("cardName")} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500" autoComplete="cc-name" />
                    {errors.cardName && <p className="text-xs text-red-600 mt-1">{errors.cardName.message}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold uppercase text-gray-700">Numer karty</label>
                    <input inputMode="numeric" {...register("cardNumber")} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 tracking-widest focus:ring-2 focus:ring-amber-500 focus:border-amber-500" autoComplete="cc-number" />
                    {errors.cardNumber && <p className="text-xs text-red-600 mt-1">{errors.cardNumber.message}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-gray-700">Ważność (MM/RR)</label>
                    <input inputMode="numeric" {...register("expiry")} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500" autoComplete="cc-exp" />
                    {errors.expiry && <p className="text-xs text-red-600 mt-1">{errors.expiry.message}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-gray-700">CVC</label>
                    <input inputMode="numeric" {...register("cvc")} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500" autoComplete="cc-csc" />
                    {errors.cvc && <p className="text-xs text-red-600 mt-1">{errors.cvc.message}</p>}
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-3">Card is required only to confirm the order and prevent fraud. Za darmową próbkę nie zostaniesz obciążony.</p>
              </div>

              <div className="flex items-center justify-end gap-3">
                <Link to="/" className="text-gray-600 hover:text-gray-800 underline">Wróć do sklepu</Link>
                <button type="submit" disabled={submitting || stage !== "idle"} className="bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white px-6 py-3 rounded-md font-medium">
                  {submitting || stage !== "idle" ? "Przetwarzanie..." : "Złóż darmowe zamówienie"}
                </button>
              </div>
            </form>
          </section>

          <aside className="bg-white rounded-lg shadow p-6 h-fit">
            <h2 className="text-lg font-semibold mb-4">Podsumowanie zamówienia</h2>
            <ul className="divide-y divide-gray-200 mb-4">
              {items.map((item) => (
                <li key={item.id} className="py-3 flex items-start gap-3">
                  <div className="w-16 h-20 flex-shrink-0 overflow-hidden rounded">
                    <RawImg image={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{item.name}</p>
                    <p className="text-xs text-gray-600">{item.size} • {item.grind}{item.variant ? ` • ${item.variant}` : ""}</p>
                    <p className="text-xs text-gray-400">Ilość: {item.quantity}</p>
                  </div>
                  <div className="text-sm text-gray-900">$0.00</div>
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between text-base font-semibold">
              <span>Razem</span>
              <span>$0.00</span>
            </div>
            <p className="text-xs text-green-700 bg-green-50 border border-green-200 rounded mt-4 p-2">To zamówienie próbne. Nie zostaniesz obciążony.</p>
          </aside>
        </div>
        {stage === "declined" && (
          <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center" onKeyDown={(e) => { if (e.key === 'Escape') resetAfterDecline(); }}>
            <div className="bg-white rounded-lg shadow p-6 w-full max-w-sm text-center" tabIndex={-1}>
              <div className="mx-auto mb-4 h-10 w-10 rounded-full border-4 border-red-200 border-t-red-600 animate-spin" aria-hidden="true"></div>
              <h3 className="text-base font-semibold mb-1">Płatność odrzucona</h3>
              <p className="text-sm text-gray-600 mb-4">Spróbuj ponownie lub użyj innej karty.</p>
              <button onClick={resetAfterDecline} className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-md font-medium">Spróbuj ponownie</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
