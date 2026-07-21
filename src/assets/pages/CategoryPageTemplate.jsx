import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useShop } from "./ShopContext";

const formatPrice = (num) => `₦${num.toLocaleString()}`;

const categoryRoutes = {
  "Graphic Tees": "/category/graphic-tees",
  "Round Neck": "/category/round-neck",
  "Collar Neck": "/category/collar-neck",
  "Joggers": "/category/joggers",
  "Short Jeans": "/category/short-jeans",
  "Vintage Shirts": "/category/vintage-shirts",
  "Slides": "/category/slides",
  "Slippers": "/category/slippers",
  "Jersey" : "/jersey",
  "Baggy": "/baggy",
};

const ProductCard = ({ product }) => {
  const { cartItems, addToCart, increment, decrement } = useShop();
  const inCart = cartItems.find((item) => item.id === product.id);

  return (
    <div className="cp-card">
      <div className="cp-img-wrap">
        <img src={product.img} alt={product.name} />
      </div>
      <div className="cp-info">
        <div className="cp-name">{product.name}</div>
        <div className="cp-price">{formatPrice(product.price)}</div>
        <div className="cp-stock">{product.stock} in stock</div>

        {!inCart ? (
          <button className="cp-add-btn" onClick={() => addToCart(product)}>
            + Add to Bag
          </button>
        ) : (
          <div className="cp-stepper">
            <button onClick={() => decrement(product.id)}>−</button>
            <span>{inCart.qty}</span>
            <button onClick={() => increment(product.id)}>+</button>
          </div>
        )}
      </div>
    </div>
  );
};

const CategoryPageTemplate = ({ title, tagline, heroImg, category }) => {
  const navigate = useNavigate();
  const { getProductsByCategory } = useShop();
  const products = getProductsByCategory(category);
  const [viewAllOpen, setViewAllOpen] = useState(false);

  const categoryNames = Object.keys(categoryRoutes);

  return (
    <div
      style={{
        background: "linear-gradient(160deg, #0A4B39 0%, #0E6B4F 45%, #0C5A44 100%)",
        color: "#F3EDE4",
        fontFamily: "'Manrope', sans-serif",
        width: "100%",
        maxWidth: "100vw",
        minHeight: "100vh",
        margin: "0",
        padding: "0",
        overflowX: "hidden",
        position: "relative",
        transform: "translateZ(0)",
        isolation: "isolate",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Manrope:wght@300;400;500;600;700&display=swap');
        
        /* Strict global resets — stops overflow AND mobile shake */
        html, body { 
          margin: 0 !important; 
          padding: 0 !important; 
          width: 100% !important; 
          max-width: 100% !important; 
          overflow-x: hidden !important; 
          overscroll-behavior: none;
        }
        *, *::before, *::after { box-sizing: border-box; }
        img { max-width: 100%; }

        /* ---- STICKY UTILITY BAR ---- */
        .cp-utility-bar {
          position: sticky; top: 0; z-index: 900;
          display: flex; align-items: center; justify-content: space-between;
          padding: 14px clamp(16px, 4vw, 48px);
          background-color: rgba(10, 40, 30, 0.92);
          backdrop-filter: blur(6px);
          border-bottom: 1px solid rgba(176,141,87,0.2);
          margin-top: 78px;
        }
        .cp-back-btn {
          display: flex; align-items: center; gap: 6px;
          background: transparent; border: none; color: #F3EDE4;
          font-size: 0.85rem; cursor: pointer; letter-spacing: 0.5px;
          padding: 6px 4px; transition: color 0.25s ease;
        }
        .cp-back-btn:hover { color: #F2C14E; }

        .cp-viewall-wrap { position: relative; }
        .cp-viewall-btn {
          background: transparent; border: 1px solid #F2C14E; color: #F3EDE4;
          font-size: 0.78rem; letter-spacing: 1.2px; text-transform: uppercase;
          padding: 8px 18px; border-radius: 30px; cursor: pointer;
          transition: all 0.3s ease; display: flex; align-items: center; gap: 6px;
        }
        .cp-viewall-btn:hover { background-color: #F2C14E; color: #0E6B4F; }
        .cp-viewall-caret { transition: transform 0.3s ease; font-size: 0.7rem; }
        .cp-viewall-caret.open { transform: rotate(180deg); }

        .cp-viewall-dropdown {
          position: absolute; top: calc(100% + 10px); right: 0;
          background-color: #0C3F2F; border: 1px solid rgba(176,141,87,0.3);
          border-radius: 8px; padding: 8px; min-width: 190px;
          box-shadow: 0 12px 30px rgba(0,0,0,0.4);
          opacity: 0; visibility: hidden; transform: translateY(-8px);
          transition: all 0.25s ease; z-index: 950;
        }
        .cp-viewall-dropdown.open { opacity: 1; visibility: visible; transform: translateY(0); }
        .cp-viewall-item {
          padding: 10px 12px; font-size: 0.85rem; border-radius: 5px;
          cursor: pointer; transition: background 0.2s ease; color: #F3EDE4;
        }
        .cp-viewall-item:hover { background-color: rgba(176,141,87,0.18); }
        .cp-viewall-item.active { color: #F2C14E; font-weight: 600; }

        .cp-hero { position: relative; width: 100%; height: clamp(240px, 40vw, 420px); padding: 0 20px; display: flex; align-items: center; justify-content: center; text-align: center; background-size: cover; background-position: center; overflow: hidden; }
        .cp-hero-overlay { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(6,26,19,0.4) 0%, rgba(6,26,19,0.88) 100%); }
        .cp-hero-content { position: relative; z-index: 2; padding: 0 12px; width: 100%; max-width: 700px; }
        .cp-eyebrow { font-size: clamp(0.65rem, 1.4vw, 0.75rem); letter-spacing: 3px; color: #F2C14E; margin-bottom: 12px; text-transform: uppercase; }
        .cp-hero-title { font-family: 'Fraunces', serif; font-weight: 500; font-size: clamp(1.7rem, 5vw, 3.4rem); margin: 0 0 12px; line-height: 1.1; word-break: break-word; }
        .cp-hero-tagline { color: #DCE8E1; font-size: clamp(0.8rem, 1.6vw, 1.05rem); line-height: 1.6; }

        /* Content capped on very large screens, full width below that */
        .cp-content-container { width: 100%; max-width: 1500px; margin: 0 auto; }

        .cp-grid-wrap { padding: clamp(40px, 6vw, 70px) clamp(20px, 4vw, 60px) 100px; width: 100%; }
        .cp-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
          gap: clamp(16px, 2vw, 28px);
          width: 100%;
        }
        .cp-empty-msg { text-align: center; color: #DCE8E1; padding: 60px 20px; font-size: 0.95rem; }

        .cp-card { display: flex; flex-direction: column; width: 100%; min-width: 0; }
        .cp-img-wrap { overflow: hidden; border-radius: 3px; height: clamp(220px, 22vw, 380px); }
        .cp-img-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease; display: block; }
        .cp-card:hover .cp-img-wrap img { transform: scale(1.06); }
        .cp-info { padding-top: 14px; min-width: 0; }
        .cp-name { font-family: 'Fraunces', serif; font-size: clamp(0.9rem, 1.2vw, 1.05rem); margin-bottom: 4px; overflow-wrap: break-word; }
        .cp-price { color: #F2C14E; font-size: 0.86rem; margin-bottom: 4px; }
        .cp-stock { color: #A9BFB4; font-size: 0.74rem; margin-bottom: 12px; }

        .cp-add-btn { width: 100%; padding: 11px; background: transparent; border: 1px solid #F2C14E; color: #F3EDE4; font-size: clamp(0.72rem, 1vw, 0.8rem); letter-spacing: 1.2px; text-transform: uppercase; cursor: pointer; border-radius: 3px; transition: all 0.3s ease; }
        .cp-add-btn:hover { background-color: #F2C14E; color: #0E6B4F; }

        .cp-stepper { display: flex; align-items: center; justify-content: center; gap: 20px; border: 1px solid #F2C14E; border-radius: 3px; padding: 9px 0; }
        .cp-stepper button { width: 26px; height: 26px; border-radius: 50%; border: none; background-color: #F2C14E; color: #0E6B4F; cursor: pointer; font-size: 1rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .cp-stepper span { font-size: 0.95rem; min-width: 16px; text-align: center; }

        /* ===== RESPONSIVE BREAKPOINTS ===== */
        @media (min-width: 1600px) {
          .cp-grid { grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); }
        }
        @media (max-width: 1024px) {
          html, body { width: 100vw; overflow-x: hidden; }
        }
        @media (max-width: 900px) {
          html, body { width: 100vw; overflow-x: hidden; }
          .cp-grid { grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); }
          .cp-grid-wrap { padding: 40px 20px 80px; }
        }
        @media (max-width: 600px) {
          html, body { width: 100vw; overflow-x: hidden; }
          .cp-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
          .cp-img-wrap { height: 200px; }
          .cp-grid-wrap { padding: 34px 16px 60px; }
          .cp-utility-bar { padding: 12px 16px; }
          .cp-viewall-btn { padding: 7px 14px; font-size: 0.72rem; }
          .cp-back-btn { font-size: 0.78rem; }
        }
        @media (max-width: 380px) {
          .cp-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <Navbar />

      {/* STICKY UTILITY BAR — Back + View All */}
      <div className="cp-utility-bar">
        <button className="cp-back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="cp-viewall-wrap">
          <button className="cp-viewall-btn" onClick={() => setViewAllOpen(!viewAllOpen)}>
            View All <span className={`cp-viewall-caret ${viewAllOpen ? "open" : ""}`}>▾</span>
          </button>

          <div className={`cp-viewall-dropdown ${viewAllOpen ? "open" : ""}`}>
            {categoryNames.map((cat) => (
              <div
                key={cat}
                className={`cp-viewall-item ${cat === category ? "active" : ""}`}
                onClick={() => {
                  setViewAllOpen(false);
                  navigate(categoryRoutes[cat]);
                }}
              >
                {cat}
              </div>
            ))}
          </div>
        </div>
      </div>

      {viewAllOpen && (
        <div
          onClick={() => setViewAllOpen(false)}
          style={{ position: "fixed", inset: 0, zIndex: 890 }}
        />
      )}

      <div className="cp-hero" style={{ backgroundImage: `url(${heroImg})` }}>
        <div className="cp-hero-overlay" />
        <div className="cp-hero-content">
          <div className="cp-eyebrow">Tabitha Luxury Brand</div>
          <h1 className="cp-hero-title">{title}</h1>
          <p className="cp-hero-tagline">{tagline}</p>
        </div>
      </div>

      <div className="cp-grid-wrap">
        <div className="cp-content-container">
          {products.length === 0 ? (
            <div className="cp-empty-msg">No items currently in stock in this category. Check back soon.</div>
          ) : (
            <div className="cp-grid">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer /> 
    </div>
  );
};

export default CategoryPageTemplate;