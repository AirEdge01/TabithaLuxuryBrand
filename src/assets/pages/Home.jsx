import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Reveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.9s ease ${delay}s, transform 0.9s ease ${delay}s`,
        willChange: "transform, opacity",
      }}
    >
      {children}
    </div>
  );
};

const Home = () => {
  const [heroLoaded, setHeroLoaded] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setHeroLoaded(true), 200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced && videoRef.current) {
      videoRef.current.pause();
    }
  }, []);

  const wordmark = "TABITHA";

  const categories = [
    { name: "Graphic Tees", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzmZGvWubN8q5tXiKuOiO-4_Ywd9mZmg97QHYi4e5r0A&s=10", size: "large" },
    { name: "Joggers", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTICXIVJpCauYAtX94GC90yyv9K9uHLhIFRQIqPj9ko-A&s=10", size: "wide" },
    { name: "Slides", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg6cT9eJjG_IDVIhPQpl_tcu45iOh8eFJqXOX6OHEeXQ&s=10", size: "wide" },
    { name: "Vintage Shirts", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtI4FPN1x2CA9zTeAr9cmRROTE5E04yoEW-0Y_xT2Ilw&s=10", size: "large" },
    { name: "Round Neck", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGfKLIx3XGyX5OtKdgQXvkvutAglM2cx3ify6YqKf5Sg&s", size: "wide" },
    { name: "Short Jeans", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqOlXzU2_Y5UbbMHhq0TxE32i-EgFRcCXnlNvaLDSAMw&s=10", size: "wide" },
    { name: "Baggy Jeans", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnsqbICoyQRYg7WxBmhE7hEetRX_1epZbw-FzIzpY76g&s=10", size: "wide" },
    // { name: "Jersey", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbMo2njZvME3t9KRi_dcfodLr1hE5RYXexfa2oc-r7hQ&s=10", size: "wide" },
    { name: "Jersey", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbMo2njZvME3t9KRi_dcfodLr1hE5RYXexfa2oc-r7hQ&s=10", size: "large" },



  ];

  const bestSellers = [
    { name: "Onyx Graphic Tee", price: "₦45,000", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnlS7mzgEZ5lmsV0RVY89W7ywzH7EQhxTqN_xDircZCA&s=10" },
    { name: "Brass Collar Shirt", price: "₦58,000", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTRNWsRPkUjs-sMfXJxsU8oAdM4MQbI7Xozch5mxatHA&s=10" },
    { name: "Ivory Jogger", price: "₦52,000", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4bL5zzscPGWYYdyUugQKZwsRxDf7qjBDGSWXvUI-tUw&s=10" },
    { name: "Heritage Slides", price: "₦38,000", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6cNcrRAbJ8YU7FKhJLapOa6b5RUSdqge7X5i06qpnwg&s=10" },
    { name: "Baggy Jeans", price: "₦48,000", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk7BERpdpUna_wFjn5owVT202Hco3fer5r7h2swP7-Ww&s=10" },
    { name: "Jersey", price: "₦28,000", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQunLWzPHLzTtbsFKPUdivlPpMTOXQnZCL5pEJDjTYmjA&s=10" },

    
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
          *, *::before, *::after { 
            box-sizing: border-box; 
          }
          img, video { 
            max-width: 100%; 
            display: block;
          }

          @keyframes letterIn {
            0% { opacity: 0; transform: translateY(30px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes subFadeIn {
            0% { opacity: 0; transform: translateY(12px); letter-spacing: 0px; }
            100% { opacity: 1; transform: translateY(0); letter-spacing: 5px; }
          }
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes floatSlow {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          .tb-letter { 
            display: inline-block; 
            animation: letterIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; 
            opacity: 0; 
            will-change: transform, opacity;
          }
          .tb-sub-lockup { 
            opacity: 0; 
            animation: subFadeIn 0.9s ease forwards; 
            animation-delay: 1s; 
            will-change: transform, opacity;
          }

          .tb-cat-card { position: relative; overflow: hidden; cursor: pointer; border-radius: 2px; }
          .tb-cat-img { transition: transform 0.7s cubic-bezier(0.16,1,0.3,1), filter 0.7s ease; width: 100%; height: 100%; object-fit: cover; }
          .tb-cat-card:hover .tb-cat-img { transform: scale(1.05); filter: brightness(0.65); }
          .tb-cat-label { position: absolute; bottom: 20px; left: 20px; font-family: 'Fraunces', serif; font-size: clamp(1rem, 1.6vw, 1.3rem); letter-spacing: 0.5px; transition: transform 0.4s ease; z-index: 2; }
          .tb-cat-card:hover .tb-cat-label { transform: translateX(6px); }
          
          .tb-product-card { transition: transform 0.4s ease; cursor: pointer; width: 100%; }
          .tb-product-card:hover { transform: translateY(-6px); }
          .tb-product-card:hover .tb-product-img img { transform: scale(1.04); }
          
          .tb-btn-gold { transition: all 0.35s ease; }
          .tb-btn-gold:hover { background-color: #F2C14E !important; color: #0E6B4F !important; letter-spacing: 2.5px !important; }

          .tb-container { width: 100%; max-width: 1440px; margin: 0 auto; }

          .tb-hero { position: relative; width: 100%; height: 100vh; padding: 0 24px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; overflow: hidden; }
          .tb-hero-video { position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; z-index: 0; pointer-events: none; }
          .tb-hero-overlay { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(6,26,19,0.35) 0%, rgba(6,26,19,0.88) 100%); z-index: 1; }
          .tb-hero-content { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; width: 100%; max-width: 700px; padding: 0 16px; }
          .tb-hero-title { font-size: clamp(2.2rem, 8vw, 6.5rem); letter-spacing: clamp(1px, 0.6vw, 6px); line-height: 1.05; margin: 0; }
          .tb-hero-lockup-sub { font-size: clamp(0.75rem, 1.6vw, 1.15rem); letter-spacing: 5px; color: #F2C14E; margin-top: clamp(6px, 1.5vw, 12px); }
          .tb-hero-sub { font-size: clamp(0.62rem, 1.4vw, 0.8rem); letter-spacing: clamp(1.5px, 0.4vw, 4px); }
          .tb-hero-p { font-size: clamp(16px, 2vw, 1.05rem); max-width: 480px; }

          .tb-marquee-clip { width: 100%; max-width: 100%; overflow: hidden; }
          .tb-marquee-strip { background-color: #F2C14E; color: #0E6B4F; padding: 14px 0; overflow: hidden; transform: rotate(-1.2deg) scale(1.03); width: 100%; }
          .tb-marquee-track { display: flex; width: max-content; animation: marquee 22s linear infinite; will-change: transform; }

          .tb-section { padding: clamp(60px, 10vw, 110px) clamp(20px, 5vw, 48px) 60px; width: 100%; }
          .tb-section-tight { padding: clamp(50px, 8vw, 80px) clamp(20px, 5vw, 48px); width: 100%; }
          .tb-section-title { font-size: clamp(1.6rem, 4vw, 2.6rem); }

          .tb-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: clamp(8px, 1.5vw, 14px); width: 100%; }
          .tb-cat-large { grid-column: span 2; grid-row: span 2; height: clamp(240px, 40vw, 560px); }
          .tb-cat-wide { grid-column: span 4; height: clamp(180px, 20vw, 273px); }

          .tb-product-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: clamp(14px, 2vw, 26px); width: 100%; }
          .tb-product-img-wrap { height: clamp(200px, 30vw, 340px); }

          .tb-split { display: flex; flex-wrap: wrap; min-height: 70vh; width: 100%; }
          .tb-split-img { flex: 1 1 320px; min-height: 320px; background-size: cover; background-position: center; }
          .tb-split-text { flex: 1 1 320px; padding: clamp(36px, 6vw, 60px); min-width: 0; }
          .tb-split-text-inner { max-width: 440px; }

          .tb-newsletter-form { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; width: 100%; }
          .tb-newsletter-input { width: 300px; max-width: 100%; min-width: 0; }

          .tb-footer { padding: clamp(30px, 5vw, 50px) clamp(20px, 5vw, 48px); display: flex; justify-content: space-between; flex-wrap: wrap; gap: 20px; width: 100%; }

          @media (min-width: 1440px) {
            .tb-hero-title { font-size: 7rem; }
          }

          @media (max-width: 1200px) {
            .tb-cat-large { height: 420px; }
            .tb-cat-wide { height: 230px; }
          }

          /* ===== MEDIUM SCREENS — locked width/overflow to stop shake ===== */
          @media (max-width: 900px) {
            html, body { width: 100vw; overflow-x: hidden; }
            .tb-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            .tb-cat-large { grid-column: span 2; height: 380px; }
            .tb-cat-wide { grid-column: span 2; height: 300px; }
            .tb-hero { height: 100vh; height: 100dvh; }
            .tb-split-text { padding: 50px 32px; }
            .tb-footer { justify-content: center; text-align: center; }
            .tb-marquee-strip { transform: rotate(-1deg) scale(1.02); }
          }

          /* ===== SMALL SCREENS — dvh + tighter locks to stop shake ===== */
          @media (max-width: 600px) {
            html, body { width: 100vw; overflow-x: hidden; }
            .tb-hero { height: 90vh; height: 90dvh; }
            .tb-hero-video { object-position: center 30%; }
            .tb-hero-sub { text-align: center; }
            .tb-hero-lockup-sub { letter-spacing: 3px; }
            .tb-cat-large { height: 300px; }
            .tb-cat-wide { height: 220px; }
            .tb-cat-label { bottom: 14px; left: 14px; }
            .tb-product-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
            .tb-product-img-wrap { height: 200px; }
            .tb-split-text { padding: 40px 22px; }
            .tb-newsletter-input { width: 100%; }
            .tb-footer { flex-direction: column; align-items: center; text-align: center; }
            .tb-marquee-strip { transform: rotate(-0.8deg) scale(1.02); }
          }

          @media (max-width: 380px) {
            .tb-grid { gap: 8px; }
            .tb-cat-large { height: 220px; }
            .tb-cat-wide { height: 170px; }
            .tb-product-grid { grid-template-columns: 1fr; }
            .tb-hero-lockup-sub { letter-spacing: 2px; }
          }
        `}</style>

        <Navbar />

        {/* HERO — VIDEO BACKGROUND */}
        <div className="tb-hero">
          <video
            ref={videoRef}
            className="tb-hero-video"
            autoPlay
            muted
            loop
            playsInline
            poster="https://picsum.photos/seed/tabitha-hero/1800/1000"
          >
            <source src="/videos/tabitha-hero.mp4" type="video/mp4" />
          </video>
          <div className="tb-hero-overlay" />

          <div className="tb-hero-content">
            <div className="tb-hero-sub" style={{ fontFamily: "'Manrope', sans-serif", color: "#F2C14E", marginBottom: "20px", textTransform: "uppercase" }}>
              SUPPLY CHAIN & LUXURY APPAREL
            </div>

            {/* TWO-TIER WORDMARK LOCKUP: TABITHA / LUXURY BRAND */}
            <h1 className="tb-hero-title" style={{ fontFamily: "'Fraunces', serif", fontWeight: 500 }}>
              {wordmark.split("").map((char, i) => (
                <span key={i} className="tb-letter" style={{ animationDelay: heroLoaded ? `${i * 0.08}s` : "0s" }}>
                  {char}
                </span>
              ))}
            </h1>
            <div className="tb-hero-lockup-sub tb-sub-lockup" style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 900, textTransform: "uppercase" }}>
              Luxury Brand
            </div>

           <p style={{ color: "#DCE8E1", lineHeight: 1.8, marginBottom: "30px" }}>
  Discover Ibadan's largest and most affordable T-shirt warehouse. 
  We bridge the gap between street culture and premium quality,
  delivering massive variety, unmatched warehouse pricing, and premium wholesale 
  deals tailored for creators, brands, and everyday style.
</p>
            <Link to="/shop" style={{ textDecoration: "none", display: "inline-block" }}>
              <button
                className="tb-btn-gold"
                style={{
                  marginTop: "34px",
                  backgroundColor: "transparent",
                  border: "1px solid #F2C14E",
                  color: "#F3EDE4",
                  padding: "14px 42px",
                  fontSize: "0.85rem",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  cursor: "pointer",
                }}
              >
                Shop The Drop
              </button>
            </Link>

            <div style={{ marginTop: "40px", fontSize: "0.7rem", color: "#DCE8E1", letterSpacing: "2px", animation: "floatSlow 2.4s ease-in-out infinite" }}>
              ↓ SCROLL FOR MORE
            </div>
          </div>
        </div>

        {/* MARQUEE RIBBON */}
        <div className="tb-marquee-clip">
          <div className="tb-marquee-strip">
            <div className="tb-marquee-track">
              {[...Array(2)].map((_, i) => (
                <div key={i} style={{ display: "flex", gap: "40px", paddingRight: "40px" }}>
                  {["CURATED LUXURY", "LIMITED DROPS", "PREMIUM ESSENTIALS", "TIMELESS STYLE", "TABITHA"].map((word) => (
                    <span key={word} style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: "clamp(0.85rem, 1.5vw, 1.05rem)", letterSpacing: "2px", whiteSpace: "nowrap" }}>
                      {word} ✦
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CATEGORY LOOKBOOK GRID */}
        <div className="tb-section">
          <div className="tb-container">
            <Reveal>
              <div style={{ marginBottom: "50px", textAlign: "center" }}>
                <div style={{ fontSize: "0.8rem", letterSpacing: "3px", color: "#F2C14E", marginBottom: "10px" }}>
                  THE COLLECTION
                </div>
                <h2 className="tb-section-title" style={{ fontFamily: "'Fraunces', serif", fontWeight: 500, margin: 0 }}>
                  Shop By Category
                </h2>
              </div>
            </Reveal>

            <div className="tb-grid">
              {categories.map((cat, i) => (
                <Reveal key={cat.name} delay={i * 0.05}>
                  <div className={`tb-cat-card ${cat.size === "large" ? "tb-cat-large" : "tb-cat-wide"}`}>
                    <img src={cat.img} alt={cat.name} className="tb-cat-img" />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 40%, rgba(6,26,19,0.75) 100%)", zIndex: 1 }} />
                    <div className="tb-cat-label">{cat.name}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* BEST SELLERS */}
        <div className="tb-section-tight">
          <div className="tb-container">
            <Reveal>
              <div style={{ marginBottom: "44px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "12px" }}>
                <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500, fontSize: "clamp(1.5rem, 3vw, 2.2rem)", margin: 0 }}>
                  Best Sellers
                </h2>
                <Link to='/shop'>
                
                <span style={{ color: "#F2C14E", fontSize: "0.85rem", letterSpacing: "1px", cursor: "pointer" }}>
                  View All →
                </span>
                </Link>
              </div>
            </Reveal>

          <div className="tb-product-grid">
            {bestSellers.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.05}>
                <div className="tb-product-card">
                  <div className="tb-product-img tb-product-img-wrap" style={{ overflow: "hidden", borderRadius: "2px" }}>
                    <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease" }} />
                  </div>
                  <div style={{ marginTop: "14px" }}>
                    <div style={{ fontFamily: "'Fraunces', serif", fontSize: "1.05rem" }}>{p.name}</div>
                    <div style={{ color: "#F2C14E", fontSize: "0.9rem", marginTop: "4px" }}>{p.price}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

        {/* BRAND STORY SPLIT */}
        <div className="tb-split">
          <div className="tb-split-img" style={{ backgroundImage: "url(https://picsum.photos/seed/tabitha-story/900/1000)" }} />
          <div className="tb-split-text" style={{ backgroundColor: "#0B5540", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <Reveal>
              <div className="tb-split-text-inner">
                {/* <div style={{ fontSize: "0.8rem", letterSpacing: "3px", color: "#F2C14E", marginBottom: "16px" }}>
                  OUR STORY
                </div> */}
                <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", marginBottom: "20px", margin: "0 0 20px 0" }}>
          Ibadan's Biggest & Cheapest Tee Hub.
        </h2>
               <p style={{ color: "#DCE8E1", lineHeight: 1.8, marginBottom: "30px" }}>
          Why pay retail price when you can get it straight from the plug? As the largest 
          dedicated T-shirt warehouse in Ibadan, we supply premium streetwear and high-quality 
          blanks at the absolute cheapest rates. Whether you're buying single pieces to upgrade your 
          drip or stocking up on wholesale bundles, we've got the volume and the best prices guaranteed.
        </p>

                  <Link to="/new" style={{ textDecoration: "none", display: "inline-block" }}>
                  
                <button
                  className="tb-btn-gold"
                  style={{ backgroundColor: "transparent", border: "1px solid #F2C14E", color: "#F3EDE4", padding: "13px 36px", fontSize: "0.8rem", letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer", width: "fit-content" }}
                >
                 
                  Discover More
                </button>
                  </Link>
              </div>
            </Reveal>
          </div>
        </div>

        {/* NEWSLETTER */}
        <div className="tb-section-tight" style={{ textAlign: "center" }}>
          <Reveal>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500, fontSize: "clamp(1.5rem, 3vw, 2rem)", marginBottom: "12px" }}>
              Join The Wholesale Circle
            </h2>
            <p style={{ color: "#DCE8E1", marginBottom: "30px" }}>
              Early access to drops, restocks, and archive sales.<br/>
              Join our wholesale Channel
            </p>
            <div className="tb-newsletter-form">
              {/* <input
                type="email"
                placeholder="Enter your email"
                className="tb-newsletter-input"
                style={{ backgroundColor: "transparent", border: "1px solid #DCE8E1", color: "#F3EDE4", padding: "14px 20px", fontSize: "0.9rem", outline: "none" }}
              /> */}
              <Link to='https://wa.me/2349168302968'>
              <button
                className="tb-btn-gold"
                style={{ backgroundColor: "#F2C14E", border: "1px solid #F2C14E", color: "#0E6B4F", padding: "14px 32px", fontSize: "0.85rem", letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer" }}
              >
                JOIN NOW
              </button>
              </Link>
            </div>
          </Reveal>
        </div>
        <Footer/>
      </div>
    </div>
      
    );
  };

export default Home;