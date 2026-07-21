import React, { useRef, useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaWhatsapp, FaInstagram, FaTiktok, FaTelegramPlane } from "react-icons/fa";

const Reveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { threshold: 0.05 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)", transition: `opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform 1.2s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s` }}>
      {children}
    </div>
  );
};

const AboutPage = () => {
  const [heroLoaded, setHeroLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHeroLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  const principles = [
    { code: "[ 01 ]", name: "INDUSTRIAL SUPPLY", detail: "As a primary warehouse distributor, we handle high-volume bulk supply for clothing brands, printing houses, and creators requiring premium blank canvases that don't warp or lose shape." },
    { code: "[ 02 ]", name: "LUXURY WARDROBE DEPT", detail: "Beyond foundational blanks, our curated luxury wing drops high-GSM heavy apparel, premium streetwear statements crafted for elevated style." },
    { code: "[ 03 ]", name: "THE LOGISTICS EDGE", detail: "By acting as the direct source, we wipe out standard retail markups. You get access to premium fabric densities and luxury-tier fits directly from our warehouse floor." }
  ];

  return (
    <div
      className="ab-viewport-lock"
      style={{
        width: "100vw",
        minHeight: "100vh",
        position: "relative",
        left: "50%",
        right: "50%",
        marginLeft: "-50vw",
        marginRight: "-50vw",
        background: "linear-gradient(160deg, #0A4B39 0%, #0E6B4F 45%, #0C5A44 100%)",
        color: "#F3EDE4",
        fontFamily: "'Manrope', sans-serif",
        boxSizing: "border-box",
        overflowX: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,200;0,9..144,400;0,9..144,500;1,9..144,300&family=Manrope:wght@200;400;600;700&display=swap');
        
        /* Viewport Structural Resets */
        html, body, #root { width: 100% !important; max-width: 100% !important; margin: 0 !important; padding: 0 !important; }
        .ab-viewport-lock *, .ab-viewport-lock div, .ab-viewport-lock section { box-sizing: border-box !important; }

        /* Full Width Section Blueprints */
        .ab-strip { width: 100% !important; max-width: 100% !important; padding: clamp(40px, 8vw, 120px) clamp(20px, 6vw, 80px); position: relative; }
        
        /* REDESIGNED SECTION 1: HERO */
        .ab-hero-layout { display: grid; grid-template-columns: 1.3fr 0.7fr; gap: clamp(30px, 5vw, 80px); padding-top: clamp(160px, 18vw, 240px); align-items: end; }
        .ab-pre-title { font-size: 0.75rem; letter-spacing: 7px; color: #F2C14E; text-transform: uppercase; margin-bottom: 24px; font-weight: 600; }
        .ab-massive-text { font-family: 'Fraunces', serif; font-weight: 200; font-size: clamp(2.8rem, 8.5vw, 7.5rem); line-height: 0.9; margin: 0; letter-spacing: -3px; }
        .ab-massive-text em { font-style: italic; font-weight: 400; color: #F2C14E; }
        
        .ab-hero-right { padding-bottom: 15px; border-left: 1px solid rgba(242,193,78,0.25); padding-left: clamp(20px, 3vw, 40px); }
        .ab-hero-side-statement { font-size: clamp(0.95rem, 1.2vw, 1.15rem); line-height: 1.7; color: #DCE8E1; font-weight: 300; margin: 0; }

        /* REDESIGNED SECTION 2: CONCEPTUAL EDITORIAL SPLIT */
        .ab-editorial-showcase { display: grid; grid-template-columns: 0.8fr 1.2fr; gap: clamp(40px, 6vw, 100px); align-items: center; border-top: 1px solid rgba(242,193,78,0.2); }
        .ab-ed-accent-box { background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(242,193,78,0.15); padding: clamp(30px, 4vw, 50px); border-radius: 4px; }
        .ab-ed-accent-title { font-family: 'Fraunces', serif; font-size: clamp(1.8rem, 3vw, 2.6rem); font-weight: 300; line-height: 1.1; margin: 0 0 16px 0; color: #F3EDE4; }
        .ab-ed-accent-label { font-size: 0.75rem; letter-spacing: 2px; color: #F2C14E; font-weight: 600; text-transform: uppercase; }
        
        .ab-body-narrative { font-size: clamp(1.05rem, 1.4vw, 1.35rem); line-height: 1.75; color: #DCE8E1; font-weight: 200; margin: 0; }
        .ab-body-narrative strong { color: #F3EDE4; font-weight: 600; }

        /* Geometric Principle Grid */
        .ab-manifesto-strip { background-color: #0B5540; display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; padding: 0 !important; border-top: 1px solid rgba(242,193,78,0.2); border-bottom: 1px solid rgba(242,193,78,0.2); }
        .ab-principle-box { padding: clamp(40px, 6vw, 70px) clamp(20px, 4vw, 45px); border-right: 1px solid rgba(242,193,78,0.2); height: 100%; display: flex; flex-direction: column; justify-content: space-between; }
        .ab-principle-box:last-child { border-right: none; }
        .ab-p-code { font-size: 0.8rem; color: #F2C14E; font-weight: 600; letter-spacing: 2px; margin-bottom: 30px; }
        .ab-p-name { font-family: 'Fraunces', serif; font-size: 1.4rem; margin: 0 0 16px 0; color: #F3EDE4; font-weight: 400; letter-spacing: 0.5px; }
        .ab-p-detail { color: #DCE8E1; font-size: 0.9rem; line-height: 1.7; margin: 0; font-weight: 200; }

        /* Large Image Showcases */
        .ab-banner-frame { width: 100%; height: clamp(350px, 50vw, 650px); overflow: hidden; position: relative; padding: 0; }
        .ab-banner-frame img { width: 100%; height: 100%; object-fit: cover; filter: brightness(0.9); transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1); }
        .ab-banner-frame:hover img { transform: scale(1.03); }

        /* Physical Grid Map Block */
        .ab-hub-grid { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 0; padding: 0 !important; background-color: rgba(11, 85, 64, 0.4); }
        .ab-hub-details { padding: clamp(40px, 7vw, 90px) clamp(20px, 6vw, 80px); display: flex; flex-direction: column; justify-content: center; }
        .ab-hub-tag { font-size: 0.7rem; color: #F2C14E; letter-spacing: 3px; font-weight: 600; text-transform: uppercase; margin-bottom: 16px; }
        .ab-hub-heading { font-family: 'Fraunces', serif; font-size: clamp(2rem, 4vw, 3.2rem); margin: 0 0 40px 0; font-weight: 300; line-height: 1.1; }
        .ab-hub-row { display: grid; grid-template-columns: 120px 1fr; gap: 16px; padding: 20px 0; border-top: 1px solid rgba(242,193,78,0.15); }
        .ab-row-title { font-size: 0.75rem; text-transform: uppercase; color: #F2C14E; letter-spacing: 1px; font-weight: 600; align-self: center; }
        .ab-row-body { color: #DCE8E1; font-size: 0.95rem; line-height: 1.5; font-weight: 200; }

        /* Direct Connection Network */
        .ab-network-title { font-family: 'Fraunces', serif; font-size: clamp(1.8rem, 3.5vw, 3rem); font-weight: 300; text-align: center; margin: 0 0 50px 0; }
        .ab-network-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background-color: rgba(242,193,78,0.2); border: 1px solid rgba(242,193,78,0.2); }
        .ab-network-card { background: #0A4B39; padding: 40px 30px; text-decoration: none; color: #F3EDE4; display: flex; flex-direction: column; align-items: center; text-align: center; transition: background 0.4s ease; }
        .ab-network-card:hover { background: #0E6B4F; }
        .ab-net-icon { color: #F2C14E; margin-bottom: 20px; transition: transform 0.4s ease; }
        .ab-network-card:hover .ab-net-icon { transform: scale(1.15); }
        .ab-net-label { font-family: 'Fraunces', serif; font-size: 1.15rem; margin-bottom: 4px; font-weight: 400; }
        .ab-net-handle { font-size: 0.8rem; color: #DCE8E1; font-weight: 200; }

        /* Responsive Breakpoints */
        @media (max-width: 1024px) {
          .ab-manifesto-strip { grid-template-columns: 1fr; }
          .ab-principle-box { border-right: none; border-bottom: 1px solid rgba(242,193,78,0.2); }
          .ab-principle-box:last-child { border-bottom: none; }
          .ab-network-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 850px) {
          .ab-hero-layout { grid-template-columns: 1fr; gap: 30px; }
          .ab-hero-right { border-left: none; border-top: 1px solid rgba(242,193,78,0.2); padding-left: 0; padding-top: 20px; }
          .ab-editorial-showcase { grid-template-columns: 1fr; gap: 30px; }
          .ab-hub-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 500px) {
          .ab-network-grid { grid-template-columns: 1fr; }
          .ab-hub-row { grid-template-columns: 1fr; gap: 4px; padding: 14px 0; }
          .ab-row-title { align-self: start; }
        }
      `}</style>

      <Navbar />

      {/* STAGE 1: ASYMMETRICAL TYPOGRAPHY GRID */}
      <section className="ab-strip ab-hero-layout">
        <div className="ab-hero-left">
          <div className="ab-pre-title">SUPPLY CHAIN & LUXURY APPAREL</div>
          <h1 
            className="ab-massive-text" 
            style={{ 
              opacity: heroLoaded ? 1 : 0, 
              transform: heroLoaded ? "none" : "translateY(30px)", 
              transition: "opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)" 
            }}
            >
            The master source for blank tees and <em>luxury Wears</em>.
          </h1>
        </div>
        <div className="ab-hero-right">
          <Reveal delay={0.2}>
            <p className="ab-hero-side-statement">
              TABITHA operates seamlessly at the intersection of high-volume industrial warehouse logistics and high-end curated apparel design. 
            </p>
          </Reveal>
        </div>
      </section>

      {/* STAGE 2: CONCEPTUAL EDITORIAL SPLIT */}
      <section className="ab-strip ab-editorial-showcase">
        <Reveal>
          <div className="ab-ed-accent-box">
            <h3 className="ab-ed-accent-title">Bulk Blanks & Elite Luxury Wear</h3>
            <span className="ab-ed-accent-label">Warehouse Core </span>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="ab-body-narrative">
            We bridge two worlds under one roof: functioning as an elite <strong>bulk supplier of high-GSM plain t-shirts</strong> while housing an exclusive collection of heavy architectural luxury wear. Whether equipping a brand drop or refining your personal style, our pieces provide the canvas and confidence required to stand out cleanly.
          </p>
        </Reveal>
      </section>
{/* STAGE 3: REDESIGNED MONOLITHIC LUXURY PLATFORM */}
      <section className="ab-strip" style={{ paddingTop: 0, paddingBottom: 0, borderTop: "1px solid rgba(242,193,78,0.2)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 0 }}>
          {principles.map((p, idx) => (
            <div 
              key={p.code} 
              style={{
                display: "grid",
                gridTemplateColumns: "clamp(80px, 10vw, 150px) 1.5fr 2.5fr",
                alignItems: "start",
                padding: "clamp(40px, 5vw, 70px) 0",
                borderBottom: "1px solid #F2C14E",
                gap: "24px"
              }}
              className="ab-vault-row"
            >
              <Reveal delay={idx * 0.08}>
                <div style={{ 
                  fontSize: "0.75rem", 
                  color: "#F2C14E", 
                  fontWeight: 600, 
                  letterSpacing: "2px",
                  fontFamily: "monospace"
                }}>
                  {p.code}
                </div>
              </Reveal>

              <Reveal delay={idx * 0.1}>
                <h3 style={{ 
                  fontFamily: "'Fraunces', serif", 
                  fontSize: "clamp(1.4rem, 2.2vw, 2rem)", 
                  margin: 0, 
                  color: "#F3EDE4", 
                  fontWeight: 300,
                  letterSpacing: "-0.5px",
                  lineHeight: 1.1
                }}>
                  {p.name}
                </h3>
              </Reveal>

              <Reveal delay={idx * 0.12}>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <p style={{ 
                    color: "#DCE8E1", 
                    fontSize: "clamp(0.95rem, 1.2vw, 1.1rem)", 
                    lineHeight: 1.65, 
                    margin: 0, 
                    fontWeight: 200 
                  }}>
                    {p.detail}
                  </p>
                  <span style={{ 
                    fontSize: "0.65rem", 
                    letterSpacing: "3px", 
                    color: "#F2C14E", 
                    textTransform: "uppercase",
                    fontWeight: 600
                  }}>
                    Verified Warehouse Core 
                  </span>
                </div>
              </Reveal>
            </div>
          ))}
        </div>

        {/* CSS Addition for Responsive Row Adaptability */}
        <style>{`
          @media (max-width: 850px) {
            .ab-vault-row {
              grid-template-columns: 1fr !important;
              gap: 16px !important;
              padding: 40px 0 !important;
            }
          }
        `}</style>
      </section>

      {/* STAGE 4: REDESIGNED CINEMATIC LUXURY SHOWCASE BANNER */}
      <section className="ab-strip ab-banner-frame" style={{ borderBottom: "1px solid rgba(242,193,78,0.2)" }}>
        <div style={{ position: "absolute", zIndex: 2, bottom: "40px", left: "40px", right: "40px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "20px" }}>
          <div style={{ maxWidth: "500px" }}>
            <span style={{ fontSize: "0.7rem", letterSpacing: "3px", color: "#F2C14E", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>The Collection Framework</span>
            <p style={{ fontFamily: "'Fraunces', serif", fontSize: "1.3rem", margin: 0, fontWeight: 300, lineHeight: 1.3, color: "#F3EDE4" }}>Heavyweight structures met with uncompromising high-fashion tailoring.</p>
          </div>
          <span style={{ fontSize: "0.75rem", letterSpacing: "1px", color: "rgba(243,237,228,0.6)", fontFamily: "monospace" }}>[ APPAREL DEPT // EDITORIAL EDITION ]</span>
        </div>
        <div style={{ position: "absolute", top: 0, left: 0, width: 100 + "%", height: 100 + "%", background: "linear-gradient(to top, rgba(10,75,57,0.9) 0%, rgba(10,75,57,0.3) 50%, transparent 100%)", zIndex: 1 }} />
        <img src="https://picsum.photos/seed/tabitha-luxury-runway/1800/800" alt="Tabitha Luxury Brand curated runway aesthetic banner" />
      </section>

      {/* STAGE 5: REDESIGNED EXCLUSIVE SHOWROOM ATELIER */}
      <section className="ab-strip ab-hub-grid">
        <div style={{ position: "relative", minHeight: "450px", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, left: 0, width: 100 + "%", height: 100 + "%", background: "rgba(10,75,57,0.25)", zIndex: 1 }} />
          <img 
            style={{ width: "100%", height: "100%", minHeight: "450px", objectFit: "cover", display: "block" }}
            src="https://picsum.photos/seed/tabitha-showroom-atelier/800/900" 
            alt="Tabitha Luxury private showroom interior in Mokola, Ibadan" 
          />
        </div>
        <div className="ab-hub-details" style={{ backgroundColor: "rgba(11, 85, 64, 0.3)" }}>
          <Reveal>
            <div className="ab-hub-tag">The Showroom Atelier</div>
            <h2 className="ab-hub-heading">Experience custom luxury wears in person.</h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="ab-hub-row">
              <div className="ab-row-title">The Suite</div>
              <div className="ab-row-body" style={{ color: "#F3EDE4" }}>
                Back of Stanbic Bank, Mokola Branch,<br />
                Iyana Cele Junction, Ibadan, Oyo State, Nigeria.
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="ab-hub-row">
              <div className="ab-row-title">Availability</div>
              <div className="ab-row-body">
                <strong>Monday – Saturday</strong> / 09:00 AM – 6:00 PM.<br />
                Private evening styling sessions and Sunday gallery views are hosted strictly via priority request.
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="ab-hub-row">
              <div className="ab-row-title">Atelier Pickup</div>
              <div className="ab-row-body">
                Bypass all standard transit frameworks. Choose immediate, direct vault collection at checkout for personalized apparel handling.
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      {/* STAGE 6: MONOLITHIC SOCIAL INTERFACE */}
      <section className="ab-strip" style={{ borderTop: "1px solid rgba(242,193,78,0.2)" }}>
        <Reveal>
          <h2 className="ab-network-title">Secure Immediate Access</h2>
        </Reveal>
        <div className="ab-network-grid">
          <Reveal delay={0.05}>
            <a href="https://instagram.com/tabitha_luxury_brand" target="_blank" rel="noopener noreferrer" className="ab-network-card">
              <FaInstagram size={28} className="ab-net-icon" />
              <div className="ab-net-label">Instagram</div>
              <div className="ab-net-handle">@tabitha_luxury_brand</div>
            </a>
          </Reveal>
          <Reveal delay={0.1}>
            <a href="https://tiktok.com/@tabitha_luxury_brand1" target="_blank" rel="noopener noreferrer" className="ab-network-card">
              <FaTiktok size={26} className="ab-net-icon" />
              <div className="ab-net-label">TikTok</div>
              <div className="ab-net-handle">@tabitha_luxury_brand1</div>
            </a>
          </Reveal>
          <Reveal delay={0.15}>
            <a href="https://wa.me/2349035427526" target="_blank" rel="noopener noreferrer" className="ab-network-card">
              <FaWhatsapp size={28} className="ab-net-icon" />
              <div className="ab-net-label">WhatsApp Hub</div>
              <div className="ab-net-handle">09035427526</div>
            </a>
          </Reveal>
          <Reveal delay={0.2}>
            <a href="https://t.me/+PA6F4udvpew0YmE0" target="_blank" rel="noopener noreferrer" className="ab-network-card">
              <FaTelegramPlane size={28} className="ab-net-icon" />
              <div className="ab-net-label">Telegram Link</div>
              <div className="ab-net-handle">Join Channels</div>
            </a>
      
          </Reveal>
        </div>
      </section>

      <div style={{ height: "40px" }} />
      <Footer/>
    </div>
  );
};

export default AboutPage;