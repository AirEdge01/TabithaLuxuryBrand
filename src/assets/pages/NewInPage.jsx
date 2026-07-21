import React from "react";
import Navbar from "../components/Navbar";

const ServicesPage = () => {
  const services = [
    {
      icon: "✨",
      title: "Private Wardrobe Curation",
      desc: "Gain early access to exclusive collection releases. Work directly with our styling experts to piece together high-end streetwear rotations from our signature Graphic Tees, heavy-knit Round Necks, and classic Collar Necks.",
    },
    {
      icon: "🎁",
      title: "Signature House Packaging",
      desc: "Every order arrives meticulously packed in premium TABITHA luxury heavy-boxes, complete with custom protective dust bags designed specifically to preserve our high-end Slides and luxury leather Slippers.",
    },
    {
      icon: "🚚",
      title: "Priority Express Dispatch",
      desc: "Fast, premium delivery service. Get same-day secure drop-offs within Ibadan, and fully tracked, insured priority nationwide shipping on all luxury streetwear items.",
    },
    {
      icon: "🔁",
      title: "Seamless Size Exchanges",
      desc: "Securing your perfect fit is effortless. Unworn luxury streetwear pieces—from structural Joggers to high-grade Short Jeans—can be exchanged seamlessly within 14 days with tags intact.",
    },
    {
      icon: "🏆",
      title: "Team & Institutional Jerseys",
      desc: "Procuring apparel for a high-profile club, corporate team, or exclusive event? We manage bulk retail allocations of our luxury premium Jerseys with dedicated VIP order support.",
    },
    {
      icon: "🏢",
      title: "Atelier Boutique Pickup",
      desc: "Skip the courier wait times completely. Secure your desired drops online—including rare, sourced Vintage Shirts—and collect your package directly from our premium Ibadan retail store.",
    },
  ];

  const steps = [
    { step: "01", title: "Browse & Connect", desc: "Explore our collections online or connect with our concierge team via WhatsApp or phone call to check item availability." },
    { step: "02", title: "Curate Your Haul", desc: "Select your exact luxury items—whether you're picking up the latest Graphic Tees, Joggers, or our premium footwear drops." },
    { step: "03", title: "Secure Retail Payment", desc: "Confirm your selected pieces, review final itemized totals, and complete your checkout securely through our digital payment channels." },
    { step: "04", title: "Immediate Fulfilment", desc: "Pick up your pieces directly at our Ibadan storefront or have your signature-wrapped package dispatched straight to your doorstep." },
  ];

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(160deg, #0A4B39 0%, #0E6B4F 45%, #0C5A44 100%)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          color: "#F3EDE4",
          fontFamily: "'Manrope', sans-serif",
          width: "100%",
          height: "100%",
          maxWidth: "100vw",
          overflowX: "hidden",
          overflowY: "auto",
          position: "relative",
          isolation: "isolate",
          WebkitOverflowScrolling: "touch",
          overscrollBehaviorY: "contain",
        }}
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,500;9..144,600&family=Manrope:wght@300;400;500;600;700&display=swap');
          
          html, body { 
            margin: 0; 
            padding: 0; 
            width: 100%;
            height: 100%;
            max-width: 100%;
            overflow: hidden; 
            overscroll-behavior: none;
          }
          *, *::before, *::after { box-sizing: border-box; }
          img { max-width: 100%; display: block; }

          @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }

          .sv-hero { padding: clamp(140px, 18vw, 190px) clamp(20px, 5vw, 48px) clamp(50px, 8vw, 80px); display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
          .sv-dot { width: 8px; height: 8px; border-radius: 50%; background-color: #E8C468; display: inline-block; animation: pulse 1.6s ease-in-out infinite; margin-right: 8px; }
          .sv-hero-title { font-family: 'Fraunces', serif; font-weight: 500; font-size: clamp(2.2rem, 6vw, 3.4rem); margin: 16px 0 0; }
          .sv-hero-p { color: #DCE8E1; max-width: 560px; margin-top: 16px; line-height: 1.7; padding: 0 20px; font-size: clamp(0.85rem, 1.6vw, 1rem); }

          .sv-content-container { width: 100%; max-width: 1400px; margin: 0 auto; }

          .sv-section { padding: clamp(40px, 6vw, 70px) clamp(20px, 4vw, 48px); width: 100%; box-sizing: border-box; }
          .sv-section-title { text-align: center; margin-bottom: clamp(30px, 5vw, 50px); }
          .sv-eyebrow { font-size: 0.8rem; letter-spacing: 3px; color: #E8C468; margin-bottom: 10px; text-transform: uppercase; }
          .sv-heading { font-family: 'Fraunces', serif; font-weight: 500; font-size: clamp(1.6rem, 4vw, 2.4rem); margin: 0; }

          .sv-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: clamp(16px, 2.5vw, 28px); width: 100%; }
          .sv-card { border: 1px solid rgba(232,196,104,0.25); border-radius: 8px; padding: clamp(26px, 3vw, 34px) clamp(22px, 3vw, 28px); background: rgba(11,9,6,0.15); transition: all 0.35s ease; }
          .sv-card:hover { transform: translateY(-6px); border-color: #E8C468; background: rgba(232,196,104,0.08); }
          .sv-icon { font-size: 2.2rem; margin-bottom: 16px; display: block; }
          .sv-card-title { font-family: 'Fraunces', serif; font-size: 1.15rem; margin-bottom: 10px; }
          .sv-card-desc { color: #DCE8E1; font-size: 0.88rem; line-height: 1.7; }

          .sv-steps { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: clamp(18px, 3vw, 30px); width: 100%; }
          .sv-step-item { border-top: 1px solid rgba(232,196,104,0.3); padding-top: 20px; }
          .sv-step-num { font-family: 'Fraunces', serif; font-size: 1.4rem; color: #E8C468; margin-bottom: 10px; }
          .sv-step-title { font-family: 'Fraunces', serif; font-size: 1.1rem; margin-bottom: 8px; }
          .sv-step-desc { color: #DCE8E1; font-size: 0.88rem; line-height: 1.7; }

          .sv-cta { text-align: center; padding: clamp(50px, 8vw, 80px) clamp(20px, 4vw, 48px); background-color: #0B5540; width: 100%; box-sizing: border-box; }
          .sv-cta-title { font-family: 'Fraunces', serif; font-weight: 500; font-size: clamp(1.5rem, 3.5vw, 2.1rem); margin-bottom: 14px; }
          .sv-cta-p { color: #DCE8E1; max-width: 480px; margin: 0 auto 28px; line-height: 1.7; font-size: 0.92rem; }
          .sv-cta-btn { background: transparent; border: 1px solid #E8C468; color: #F3EDE4; padding: 13px 36px; font-size: 0.85rem; letter-spacing: 2px; text-transform: uppercase; cursor: pointer; border-radius: 3px; transition: all 0.3s ease; }
          .sv-cta-btn:hover { background-color: #E8C468; color: #0E6B4F; }

          @media (max-width: 1024px) {
            html, body { width: 100vw; overflow-x: hidden; }
          }
          @media (max-width: 900px) {
            html, body { width: 100vw; overflow-x: hidden; }
            .sv-steps { grid-template-columns: repeat(2, minmax(0,1fr)); }
          }
          @media (max-width: 480px) {
            html, body { width: 100vw; overflow-x: hidden; }
            .sv-steps { grid-template-columns: 1fr; }
            .sv-grid { grid-template-columns: 1fr; }
          }
        `}</style>

        <Navbar />

        {/* HERO */}
        <div className="sv-hero">
          <div style={{ fontSize: "0.85rem", letterSpacing: "2px", color: "#DCE8E1", display: "flex", alignItems: "center" }}>
            <span className="sv-dot"></span> PREMIUM STREETWEAR BRAND
          </div>
          <h1 className="sv-hero-title">Brand Services</h1>
          <p className="sv-hero-p">
            Elite procurement architecture. Experience direct retail access, signature packaging, and white-glove logistics for your favorite streetwear collections.
          </p>
        </div>

        {/* SERVICES GRID */}
        <div className="sv-section">
          <div className="sv-content-container">
            <div className="sv-section-title">
              <div className="sv-eyebrow">Retail Concierge</div>
              <h2 className="sv-heading">Services Tailored to Luxury Shopping</h2>
            </div>
            <div className="sv-grid">
              {services.map((s) => (
                <div key={s.title} className="sv-card">
                  <span className="sv-icon">{s.icon}</span>
                  <div className="sv-card-title">{s.title}</div>
                  <div className="sv-card-desc">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* HOW IT WORKS */}
        <div className="sv-section">
          <div className="sv-content-container">
            <div className="sv-section-title">
              <div className="sv-eyebrow">The Purchasing Flow</div>
              <h2 className="sv-heading">How It Works</h2>
            </div>
            <div className="sv-steps">
              {steps.map((s) => (
                <div key={s.step} className="sv-step-item">
                  <div className="sv-step-num">{s.step}</div>
                  <div className="sv-step-title">{s.title}</div>
                  <div className="sv-step-desc">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="sv-cta">
          <div className="sv-cta-title">Looking for a Specific Drop?</div>
          <p className="sv-cta-p">
            Connect directly with our support desk to verify in-store stock levels for premium Jerseys, limited Vintage Shirts, or new footwear colorways.
          </p>
          <button className="sv-cta-btn">Contact Our Team</button>
        </div>

        <div style={{ height: "60px" }} />
      </div>
    </div>
  );
};

export default ServicesPage;