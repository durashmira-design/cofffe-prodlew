import { useEffect, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const Section = ({ children, style = {} }: { children: any; style?: React.CSSProperties }) => (
  <section
    style={{
      width: "100%",
      maxWidth: "1272px",
      margin: "0 auto",
      padding: "24px",
      boxSizing: "border-box",
      ...style,
    }}
  >
    {children}
  </section>
);

const FLAVOR_VARIANTS = [
  {
    id: "mixed-berry",
    label: "Mixed Berry Bliss",
    accent: "#8186FF",
    softAccent: "rgba(129, 134, 255, 0.14)",
    image: "https://cdn.prod.website-files.com/67a213c5f2009abc920ea607/67a52ef7cf6e8d6ddd6ef354_mixed-berry-bliss-gummie-x-webflow-template.png",
    description: "Juicy blueberry and raspberry notes with a bright finish.",
    tagline: "Bright berry calm",
  },
  {
    id: "lavender-vanilla",
    label: "Lavender Vanilla Dream",
    accent: "#9F84FF",
    softAccent: "rgba(159, 132, 255, 0.16)",
    image: "https://cdn.prod.website-files.com/67a213c5f2009abc920ea607/67a52f02dc1a45cbe45e34c8_lavender-vanilla-dream-gummie-x-webflow-template.png",
    description: "Soothing lavender and creamy vanilla for nighttime unwind.",
    tagline: "Lavender-scented ease",
  },
  {
    id: "apple-cinnamon",
    label: "Apple Cinnamon Comfort",
    accent: "#EA580C",
    softAccent: "rgba(234, 88, 12, 0.14)",
    image: "https://cdn.prod.website-files.com/67a213c5f2009abc920ea607/67a52f0d41799ddac77d2503_apple-cinnamon-comfort-gummie-x-webflow-template.png",
    description: "Warm baked-apple sweetness with a hint of spice.",
    tagline: "Cozy apple warmth",
  },
  {
    id: "peach-mango",
    label: "Peach Mango Serenity",
    accent: "#F59E0B",
    softAccent: "rgba(245, 158, 11, 0.16)",
    image: "https://cdn.prod.website-files.com/67a213c5f2009abc920ea607/67a52f17351dd7dbbddb3c9a_peach-mango-serenity-gummie-x-webflow-template.png",
    description: "Tropical peach and mango with mellow sweetness.",
    tagline: "Tropical sunset vibe",
  },
] as const;

const DEFAULT_VARIANT = FLAVOR_VARIANTS[0];

type FlavorVariant = (typeof FLAVOR_VARIANTS)[number];

export default function LearnMore() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const flavorParam = searchParams.get("flavor") ?? "";

  const selectedVariant = useMemo<FlavorVariant>(() => {
    const match = FLAVOR_VARIANTS.find((variant) => variant.id === flavorParam);
    return match ?? DEFAULT_VARIANT;
  }, [flavorParam]);

  useEffect(() => {
    const isValid = FLAVOR_VARIANTS.some((variant) => variant.id === flavorParam);
    if (!isValid) {
      setSearchParams({ flavor: selectedVariant.id }, { replace: true });
    }
  }, [flavorParam, selectedVariant.id, setSearchParams]);

  useEffect(() => {
    document.title = `Learn More – ${selectedVariant.label}`;
  }, [selectedVariant]);

  const bottleUrl = selectedVariant.image;
  const accentColor = selectedVariant.accent;
  const softAccent = selectedVariant.softAccent;
  const accentShadow = `${accentColor}33`;

  const goBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  return (
    <div
      style={{
        color: "rgb(2, 8, 23)",
        backgroundColor: "#fff",
        font: '400 14px/1.6 ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
        width: "100%",
        overflowX: "hidden",
      }}
    >
      {/* Top back bar */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          background: "#fff",
          borderBottom: "1px solid #E5E7EB",
        }}
      >
        <Section style={{ paddingTop: 12, paddingBottom: 12 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:16 }}>
            <button
              onClick={goBack}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 12px",
                borderRadius: 9999,
                border: "1px solid #E5E7EB",
                background: "#fff",
                color: "#111827",
                cursor: "pointer",
                fontWeight: 700,
              }}
              aria-label="Go back"
            >
              <span aria-hidden="true" style={{ fontSize: 18, lineHeight: 1 }}>←</span>
              <span>Back</span>
            </button>
            <nav style={{ display:'flex', gap:20 }}>
              <button onClick={() => navigate('/products')} style={{ background:'none', border:'none', color:'#10103E', fontWeight:700, cursor:'pointer' }}>Assortment</button>
              <button onClick={() => navigate('/learn-more')} style={{ background:'none', border:'none', color:'#10103E', fontWeight:700, cursor:'pointer' }}>About</button>
              <button onClick={() => navigate('/faq')} style={{ background:'none', border:'none', color:'#10103E', fontWeight:700, cursor:'pointer' }}>FAQ</button>
            </nav>
          </div>
        </Section>
      </div>

      {/* Hero */}
      <Section style={{ paddingTop: "16px", paddingBottom: "16px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 24,
          }}
        >
          <div style={{ textAlign: "center" }}>
            <img
              src={bottleUrl}
              alt={`${selectedVariant.label} bottle`}
              style={{
                width: "min(360px, 80%)",
                height: "auto",
                margin: "0 auto",
                display: "block",
                filter: `drop-shadow(0 20px 40px ${accentShadow})`,
              }}
            />
          </div>
          <div style={{ textAlign: "center", marginTop: 8 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                backgroundColor: softAccent,
                color: accentColor,
                padding: "6px 14px",
                borderRadius: 999,
                fontWeight: 700,
                fontSize: 14,
                marginBottom: 14,
                textTransform: "capitalize",
              }}
            >
              {selectedVariant.tagline}
            </span>
            <h1
              style={{
                fontSize: "clamp(28px, 6vw, 48px)",
                fontWeight: 900,
                lineHeight: 1.12,
                letterSpacing: "-0.02em",
                color: "#10103E",
                margin: 0,
                marginBottom: 10,
              }}
            >
              Premium Natural Sleep Formula – Full Guide
            </h1>
            <p
              style={{
                fontSize: "clamp(14px, 3.8vw, 18px)",
                color: "#4B5563",
                margin: 0,
                maxWidth: 820,
                marginInline: "auto",
              }}
            >
              Everything you need to know about ingredients, dosage, effects, safety, and who it is right for – presented in easy-to-read sections.
            </p>
            <p
              style={{
                fontSize: "clamp(13px, 3.4vw, 16px)",
                color: "#374151",
                margin: 0,
                marginTop: 12,
              }}
            >
              Flavor focus: {selectedVariant.label}. {selectedVariant.description}
            </p>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 12,
            marginTop: 28,
          }}
        >
          {FLAVOR_VARIANTS.map((variant) => {
            const isActive = variant.id === selectedVariant.id;
            return (
              <button
                key={variant.id}
                type="button"
                onClick={() => setSearchParams({ flavor: variant.id }, { replace: true })}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 16px",
                  borderRadius: 999,
                  border: isActive ? `2px solid ${variant.accent}` : "1px solid #E5E7EB",
                  backgroundColor: isActive ? variant.softAccent : "#fff",
                  color: isActive ? variant.accent : "#1F2937",
                  fontWeight: isActive ? 700 : 600,
                  fontSize: 14,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  boxShadow: isActive ? `0 10px 25px ${variant.softAccent}` : "none",
                  minWidth: 0,
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: 999,
                    backgroundColor: variant.accent,
                    boxShadow: isActive ? `0 0 0 2px ${variant.accent}` : "0 0 0 1px rgba(0,0,0,0.08)",
                  }}
                />
                {variant.label}
              </button>
            );
          })}
        </div>
      </Section>

      {/* Composition */}
      <Section>
        <h2 style={{ fontSize: "clamp(22px, 5vw, 36px)", fontWeight: 800, margin: 0, marginBottom: 12, color: "#10103E" }}>Composition</h2>
        <p style={{ marginTop: 8, color: "#374151", marginBottom: 16 }}>
          Each gummy contains a balanced blend designed to support natural sleep architecture without next‑day drowsiness.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 12,
          }}
        >
          <div style={{ background: "#F8FAFC", borderRadius: 16, padding: 16 }}>
            <h3 style={{ margin: 0, marginBottom: 6, fontWeight: 800, color: "#111827", fontSize: 18 }}>Melatonin (2–5 mg)</h3>
            <p style={{ margin: 0, color: "#4B5563" }}>
              Supports the body’s circadian rhythm and helps signal sleep onset. Dose range covers light to moderate needs without excessive sedation.
            </p>
          </div>
          <div style={{ background: "#F8FAFC", borderRadius: 16, padding: 16 }}>
            <h3 style={{ margin: 0, marginBottom: 6, fontWeight: 800, color: "#111827", fontSize: 18 }}>Chamomile extract</h3>
            <p style={{ margin: 0, color: "#4B5563" }}>
              Traditionally used for relaxation and sleep quality; contains apigenin which may promote calm and reduce pre‑sleep restlessness.
            </p>
          </div>
          <div style={{ background: "#F8FAFC", borderRadius: 16, padding: 16 }}>
            <h3 style={{ margin: 0, marginBottom: 6, fontWeight: 800, color: "#111827", fontSize: 18 }}>Valerian root</h3>
            <p style={{ margin: 0, color: "#4B5563" }}>
              May improve sleep latency and overall sleep satisfaction by supporting GABA signaling and relaxation.
            </p>
          </div>
          <div style={{ background: "#F8FAFC", borderRadius: 16, padding: 16 }}>
            <h3 style={{ margin: 0, marginBottom: 6, fontWeight: 800, color: "#111827", fontSize: 18 }}>Magnesium</h3>
            <p style={{ margin: 0, color: "#4B5563" }}>
              An essential mineral that supports relaxation and quality of sleep through neuromuscular balance.
            </p>
          </div>
          <div style={{ background: "#F8FAFC", borderRadius: 16, padding: 16 }}>
            <h3 style={{ margin: 0, marginBottom: 6, fontWeight: 800, color: "#111827", fontSize: 18 }}>Natural flavors</h3>
            <p style={{ margin: 0, color: "#4B5563" }}>
              Mixed Berry, Lavender Vanilla, Apple Cinnamon, and Peach Mango. Vegan, gluten‑free, and non‑habit forming.
            </p>
          </div>
        </div>
      </Section>

      {/* Usage & Dosage */}
      <Section>
        <h2 style={{ fontSize: "clamp(22px, 5vw, 36px)", fontWeight: 800, margin: 0, marginBottom: 12, color: "#10103E" }}>How to Use</h2>
        <ul style={{ margin: 0, paddingLeft: 18, color: "#374151" }}>
          <li><p>Take 1-2 gummies 30 minutes before bedtime.</p></li>
          <li>Start with 1 gummy; increase to 2 only if needed.</li>
          <li>For best results, avoid heavy meals and caffeine within 3–4 hours before sleep.</li>
          <li>Use consistently for several nights to evaluate personal response.</li>
        </ul>
      </Section>

      {/* Who it is for */}
      <Section>
        <h2 style={{ fontSize: "clamp(22px, 5vw, 36px)", fontWeight: 800, margin: 0, marginBottom: 12, color: "#10103E" }}>Who It Is For</h2>
        <p style={{ margin: 0, color: "#374151" }}>
          Adults with racing thoughts, irregular schedules, or situational sleep difficulties including professionals, parents, and students.
        </p>
      </Section>

      {/* Who should not use */}
      <Section>
        <h2 style={{ fontSize: "clamp(22px, 5vw, 36px)", fontWeight: 800, margin: 0, marginBottom: 12, color: "#10103E" }}>Who Should Not Use</h2>
        <ul style={{ margin: 0, paddingLeft: 18, color: "#374151" }}>
          <li>Individuals under 18 years of age.</li>
          <li>Pregnant or breastfeeding individuals (unless advised by a healthcare professional).</li>
          <li>People operating heavy machinery or driving within 6–8 hours of use.</li>
          <li>Individuals with known allergies to any listed ingredients.</li>
          <li>Those taking sedatives, antidepressants, anticoagulants, or other interacting medications should consult a clinician first.</li>
        </ul>
      </Section>

      {/* Effects & Benefits */}
      <Section>
        <h2 style={{ fontSize: "clamp(22px, 5vw, 36px)", fontWeight: 800, margin: 0, marginBottom: 12, color: "#10103E" }}>Expected Effects and Benefits</h2>
        <ul style={{ margin: 0, paddingLeft: 18, color: "#374151" }}>
          <li>Faster sleep onset within about 15–30 minutes for most individuals.</li>
          <li>Improved sleep continuity and fewer awakenings during the night.</li>
          <li>Waking refreshed without next‑day grogginess when used as directed.</li>
          <li>Non‑habit forming support suitable for occasional use or short routines.</li>
        </ul>
      </Section>

      {/* Safety & Quality */}
      <Section>
        <h2 style={{ fontSize: "clamp(22px, 5vw, 36px)", fontWeight: 800, margin: 0, marginBottom: 12, color: "#10103E" }}>Safety and Quality</h2>
        <ul style={{ margin: 0, paddingLeft: 18, color: "#374151" }}>
          <li>Produced in FDA‑registered facilities following current Good Manufacturing Practices (cGMP).</li>
          <li>Vegan, gluten‑free, non‑habit forming; free from artificial preservatives and synthetic dyes.</li>
          <li>Each batch is third‑party tested for identity, purity, and potency.</li>
          <li>Store in a cool, dry place; keep out of reach of children.</li>
        </ul>
      </Section>

      {/* Flavor note */}
      <Section>
        <h2 style={{ fontSize: "clamp(22px, 5vw, 36px)", fontWeight: 800, margin: 0, marginBottom: 12, color: "#10103E" }}>Flavors</h2>
        <p style={{ margin: 0, color: "#374151" }}>
          Available in Mixed Berry, Lavender Vanilla, Apple Cinnamon, and Peach Mango. Choose your preferred flavor without changing the core formula.
        </p>
      </Section>

      {/* Disclaimer */}
      <Section>
        <p style={{ margin: 0, color: "#6B7280", fontSize: 12 }}>
          This information is for educational purposes and not a substitute for professional medical advice. Always consult your healthcare provider regarding your specific circumstances.
        </p>
      </Section>
    </div>
  );
}
