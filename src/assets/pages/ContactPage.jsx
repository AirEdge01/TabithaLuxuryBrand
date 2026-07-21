import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ContactPage = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    { q: "What are your shipping times?", a: "Orders within Nigeria ship in 2-4 business days. International shipping takes 7-14 business days." },
    { q: "Do you offer returns or exchanges?", a: "Yes — unworn items with tags attached can be returned or exchanged within 14 days of delivery." },
    { q: "How do I find my size?", a: "Each product page includes a full size chart. Still unsure? Message us and we'll help you pick." },
    { q: "Do you restock sold-out items?", a: "Limited drops don't restock. Core essentials restock monthly — join the newsletter for alerts." },
  ];

  return (
    <div
      style={{
        background: "linear-gradient(160deg, #0A4B39 0%, #0E6B4F 45%, #0C5A44 100%)",
        color: "#F3EDE4",
        minHeight: "100dvh",
        fontFamily: "'Manrope', sans-serif",
        width: "100%",
        margin: "0",
        padding: "0",
        overflowX: "hidden",
        position: "relative",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,500;9..144,600&family=Manrope:wght@300;400;500;600;700&display=swap');
        
        html, body, #root, .App { 
          margin: 0 !important; 
          padding: 0 !important; 
          width: 100% !important; 
          max-width: 100% !important; 
          overflow-x: hidden !important; 
        }
        *, *::before, *::after { 
          box-sizing: border-box !important; 
        }

        .ct-wrap { 
          display: flex; 
          padding-top: clamp(80px, 12vw, 120px); 
          min-height: 80vh; 
          width: 100%;
        }
        .ct-form-side { 
          flex: 1.1; 
          padding: clamp(40px, 6vw, 90px) clamp(20px, 5vw, 60px); 
          min-width: 0;
        }
        .ct-info-side { 
          flex: 0.9; 
          background-color: #06221A; 
          padding: clamp(40px, 6vw, 90px) clamp(20px, 5vw, 60px); 
          display: flex; 
          flex-direction: column; 
          justify-content: center; 
          min-width: 0;
        }
        .ct-input { 
          width: 100%; 
          background: transparent; 
          border: none; 
          border-bottom: 1px solid rgba(243,237,228,0.3); 
          color: #F3EDE4; 
          padding: 12px 0; 
          font-size: 0.95rem; 
          outline: none; 
          margin-bottom: 24px; 
          transition: border-color 0.3s ease; 
          font-family: 'Manrope', sans-serif; 
          border-radius: 0;
        }
        .ct-input:focus { border-color: #F2C14E; }
        textarea.ct-input { resize: none; height: 110px; }
        
        .ct-submit { 
          transition: all 0.35s ease; 
          cursor: pointer; 
          display: inline-block;
        }
        .ct-submit:hover { 
          background-color: #F2C14E !important; 
          color: #0E6B4F !important; 
          letter-spacing: 2.5px !important; 
        }

        .ct-info-row { 
          display: flex; 
          gap: 16px; 
          margin-bottom: 26px; 
          align-items: flex-start; 
          width: 100%;
        }
        .ct-info-text-wrap {
          flex: 1;
          min-width: 0;
          word-break: break-word;
        }

        .ct-faq-section { 
          padding: clamp(40px, 6vw, 80px) clamp(16px, 4vw, 40px); 
          max-width: 800px;
          margin: 0 auto;
          width: 100%;
        }
        .ct-faq-item { 
          border-bottom: 1px solid rgba(176,141,87,0.2); 
          padding: 20px 0; 
          cursor: pointer; 
          width: 100%;
        }
        .ct-faq-q { 
          display: flex; 
          justify-content: space-between; 
          align-items: center; 
          font-family: 'Fraunces', serif; 
          font-size: clamp(1rem, 2.5vw, 1.15rem); 
          gap: 16px;
        }
        .ct-faq-icon { 
          transition: transform 0.3s ease; 
          color: #F2C14E; 
          font-size: 1.3rem; 
          flex-shrink: 0;
          user-select: none;
        }
        .ct-faq-a { 
          max-height: 0; 
          overflow: hidden; 
          transition: max-height 0.3s ease-out, opacity 0.3s ease, margin 0.3s ease; 
          opacity: 0; 
          color: #DCE8E1; 
          line-height: 1.6;
          font-size: 0.92rem;
        }
        .ct-faq-a.open { 
          max-height: 300px; 
          opacity: 1; 
          margin-top: 12px; 
        }

        @media (max-width: 900px) {
          .ct-wrap { flex-direction: column; }
          .ct-info-side { background-color: rgba(6,34,26,0.5); }
          .ct-submit { width: 100%; }
        }
      `}</style>

      <Navbar />

      <div className="ct-wrap">
        <div className="ct-form-side">
          <div style={{ fontSize: "0.75rem", letterSpacing: "3px", color: "#F2C14E", marginBottom: "12px" }}>GET IN TOUCH</div>
          <h1 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500, fontSize: "clamp(2rem, 5vw, 2.8rem)", marginBottom: "32px", margin: "0 0 32px 0" }}>
            Let's Talk
          </h1>
          <input className="ct-input" type="text" placeholder="Full Name" />
          <input className="ct-input" type="email" placeholder="Email Address" />
          <input className="ct-input" type="text" placeholder="Subject" />
          <textarea className="ct-input" placeholder="Your Message"></textarea>
          <button
            className="ct-submit"
            style={{ backgroundColor: "transparent", border: "1px solid #F2C14E", color: "#F3EDE4", padding: "14px 42px", fontSize: "0.8rem", letterSpacing: "2px", textTransform: "uppercase" }}
          >
            Send Message
          </button>
        </div>

        <div className="ct-info-side">
          <h3 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500, fontSize: "clamp(1.3rem, 3vw, 1.6rem)", marginBottom: "28px", margin: "0 0 28px 0" }}>
            Visit or Reach Us
          </h3>
          
          <div className="ct-info-row">
            <span style={{ color: "#F2C14E", flexShrink: 0 }}>📍</span>
            <div className="ct-info-text-wrap">
              <div style={{ fontWeight: 600, fontSize: "0.9rem" }}> Address</div>
              <div style={{ color: "#DCE8E1", fontSize: "0.88rem", marginTop: "2px" }}>Back of Stanbic Bank, Mokola Branch,
Iyana Cele Junction, Ibadan, Oyo State, Nigeria.</div>
            </div>
          </div>

          <div className="ct-info-row">
            <span style={{ color: "#F2C14E", flexShrink: 0 }}>✉</span>
            <div className="ct-info-text-wrap">
              <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>Email</div>
              <div style={{ color: "#DCE8E1", fontSize: "0.88rem", marginTop: "2px" }}>tabithaluxurybrand@gmail.com</div>
            </div>
          </div>

          <div className="ct-info-row">
            <span style={{ color: "#F2C14E", flexShrink: 0 }}>📞</span>
            <div className="ct-info-text-wrap">
              <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>Phone / WhatsApp</div>
              <div style={{ color: "#DCE8E1", fontSize: "0.88rem", marginTop: "2px" }}>+234 :09168302968</div>
            </div>
          </div>

          <div className="ct-info-row">
            <span style={{ color: "#F2C14E", flexShrink: 0 }}>🕐</span>
            <div className="ct-info-text-wrap">
              <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>Warehouse Hours</div>
              <div style={{ color: "#DCE8E1", fontSize: "0.88rem", marginTop: "2px" }}>Mon – Sat, 10am – 6pm</div>
            </div>
          </div>
        </div>
      </div>

      {/* <div className="ct-faq-section">
        <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500, fontSize: "clamp(1.6rem, 4vw, 2.2rem)", marginBottom: "32px", textAlign: "center", margin: "0 0 32px 0" }}>
          Frequently Asked
        </h2>
        {faqs.map((f, i) => (
          <div key={f.q} className="ct-faq-item" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
            <div className="ct-faq-q">
              <span>{f.q}</span>
              <span className="ct-faq-icon" style={{ transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)" }}>+</span>
            </div>
            <div className={`ct-faq-a ${openFaq === i ? "open" : ""}`}>{f.a}</div>
          </div>
        ))}
      </div>
      <div style={{ height: "40px" }} /> */}
      <Footer />  
    </div>
  );
};

export default ContactPage;