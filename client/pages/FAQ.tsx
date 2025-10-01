import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Container = ({ children, style = {} as React.CSSProperties }) => (
  <section
    style={{
      width: "100%",
      maxWidth: 1100,
      margin: "0 auto",
      padding: "24px",
      boxSizing: "border-box",
      ...style,
    }}
  >
    {children}
  </section>
);

const QA = ({ q, a }: { q: string; a: JSX.Element }) => (
  <details
    style={{
      background: "#F8FAFC",
      borderRadius: 16,
      padding: "16px 20px",
      border: "1px solid #E5E7EB",
    }}
  >
    <summary
      style={{
        cursor: "pointer",
        fontWeight: 800,
        color: "#10103E",
        fontSize: 16,
        outline: "none",
        listStyle: "none",
      }}
    >
      {q}
    </summary>
    <div style={{ marginTop: 10, color: "#374151", lineHeight: 1.6, fontSize: 14 }}>{a}</div>
  </details>
);

export default function FAQ() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "FAQ – Gummie Sleep Gummies";
  }, []);

  return (
    <div style={{ background: "#fff", color: "#020817" }}>
      {/* Sticky top bar */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          background: "#fff",
          borderBottom: "1px solid #E5E7EB",
        }}
      >
        <Container style={{ paddingTop: 12, paddingBottom: 12 }}>
          <button
            onClick={() => (window.history.length > 1 ? navigate(-1) : navigate("/"))}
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
            <span aria-hidden>←</span>
            <span>Back</span>
          </button>
        </Container>
      </div>

      {/* Hero */}
      <Container style={{ paddingTop: 24 }}>
        <h1
          style={{
            fontSize: "clamp(28px, 6vw, 48px)",
            fontWeight: 900,
            letterSpacing: "-0.02em",
            color: "#10103E",
            margin: 0,
            marginBottom: 8,
          }}
        >
          Frequently Asked Questions
        </h1>
        <p style={{ margin: 0, color: "#4B5563", maxWidth: 900 }}>
          Everything about our sleep gummies, the Gummie brand, and our FREE bottle promotion. Clear, honest, and
          upbeat – so you can try better sleep with confidence.
        </p>
      </Container>

      {/* Promotion section highlight */}
      <Container>
        <div
          style={{
            background: "#F5F3FF",
            border: "1px solid #DDD6FE",
            borderRadius: 20,
            padding: 20,
          }}
        >
          <h2 style={{ margin: 0, marginBottom: 8, fontWeight: 900, color: "#4F46E5", fontSize: 20 }}>
            About the FREE Bottle Promotion
          </h2>
          <p style={{ margin: 0, color: "#4338CA" }}>
            You can receive one full-size bottle (40 gummies) absolutely free with FREE standard shipping. No hidden
            fees, no surprise subscriptions – just a friendly way to experience Gummie for yourself.
          </p>
        </div>
      </Container>

      {/* FAQ groups */}
      <Container style={{ display: "grid", gap: 16 }}>
        {/* Product & Ingredients */}
        <h3 style={{ margin: 0, fontWeight: 900, color: "#10103E", fontSize: 22 }}>Product & Ingredients</h3>
        <QA
          q="What makes Gummie sleep gummies effective?"
          a={
            <>
              Our formula combines melatonin with calming botanicals like chamomile, valerian root, lemon balm or
              L‑theanine (depending on flavor). Each batch is third‑party tested for identity, purity, and potency.
            </>
          }
        />
        <QA
          q="Are the gummies vegan, gluten‑free, and non‑habit forming?"
          a={
            <>
              Yes. All flavors are vegan and gluten‑free. They are non‑habit forming and designed for occasional or
              short‑term routines.
            </>
          }
        />
        <QA
          q="How many should I take and when?"
          a={
            <>
              Take 1–2 gummies 30–45 minutes before bedtime. Start with 1 gummy; increase to 2 only if needed. Avoid
              caffeine and heavy meals 3–4 hours before sleep for best results.
            </>
          }
        />
        <QA
          q="Who should not use Gummie?"
          a={
            <>
              Individuals under 18, pregnant or nursing people (unless advised by a clinician), and anyone operating
              machinery within 6–8 hours of use. If you take prescription medications or have medical conditions,
              consult your healthcare provider first.
            </>
          }
        />

        {/* Brand & Quality */}
        <h3 style={{ margin: 0, fontWeight: 900, color: "#10103E", fontSize: 22, marginTop: 16 }}>Brand & Quality</h3>
        <QA
          q="Where are Gummie products made?"
          a={
            <>
              Manufactured in FDA‑registered, cGMP‑compliant facilities. We partner with certified suppliers and use
              third‑party testing to verify quality.
            </>
          }
        />
        <QA
          q="Do you test for safety and potency?"
          a={
            <>
              Yes. Each batch is tested for identity, purity, and active ingredient levels. Certificates of Analysis are
              available upon request from support.
            </>
          }
        />

        {/* Free Promotion Details */}
        <h3 style={{ margin: 0, fontWeight: 900, color: "#10103E", fontSize: 22, marginTop: 16 }}>FREE Bottle Promotion</h3>
        <QA
          q="What exactly is included for free?"
          a={
            <>
              One full‑size bottle (40 gummies) in the flavor of your choice plus FREE standard shipping. Taxes may
              apply where required by law.
            </>
          }
        />
        <QA
          q="Are there limits?"
          a={
            <>
              Yes. One free bottle per person, household, and shipping address. Limited to in‑stock items only and while
              supplies last. We reserve the right to cancel duplicate or fraudulent requests.
            </>
          }
        />
        <QA
          q="Do I need to add a payment method?"
          a={
            <>
              A payment method may be requested to verify identity and enable future purchases, but your FREE bottle and
              standard shipping are not charged. There are no hidden subscriptions.
            </>
          }
        />
        <QA
          q="Which countries are eligible?"
          a={
            <>
              We currently ship the FREE offer to the United States, Canada, the United Kingdom, and select EU
              countries (Germany, France, Spain, Italy, Netherlands). We also ship to Australia and New Zealand. If your
              country is not listed, contact support for updates.
            </>
          }
        />
        <QA
          q="How long does shipping take?"
          a={
            <>
              Standard shipping is free and typically arrives within 3–7 business days in the U.S. and 5–12 business
              days internationally, depending on destination and customs.
            </>
          }
        />
        <QA
          q="Can I choose a different flavor later?"
          a={
            <>
              The free bottle flavor is fixed once the order is placed. You can try other flavors in future purchases.
            </>
          }
        />

        {/* Ordering & Payments */}
        <h3 style={{ margin: 0, fontWeight: 900, color: "#10103E", fontSize: 22, marginTop: 16 }}>Ordering & Payments</h3>
        <QA
          q="Which payment methods are accepted?"
          a={<>{"Major cards and digital wallets are supported. All transactions are processed over secure, encrypted connections."}</>}
        />
        <QA
          q="Can I track my shipment?"
          a={<>{"Yes. A tracking link is emailed once your order ships."}</>}
        />
        <QA
          q="What is your return policy for the free bottle?"
          a={
            <>
              Because the FREE bottle is a promotional sample, returns are not required. If something arrives damaged or
              missing, contact support and we will make it right.
            </>
          }
        />

        {/* Contact */}
        <h3 style={{ margin: 0, fontWeight: 900, color: "#10103E", fontSize: 22, marginTop: 16 }}>Support</h3>
        <QA
          q="How do I contact support?"
          a={
            <>
              Email us at support@gummie.example or use the help link in the footer. We’re happy to help with product
              questions, shipping updates, or documentation requests.
            </>
          }
        />

        <p style={{ marginTop: 8, color: "#6B7280", fontSize: 12 }}>
          This FAQ is for informational purposes only and is not medical advice. Always consult a healthcare
          professional regarding your specific needs.
        </p>
      </Container>
    </div>
  );
}
