import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const categoryRoutes = {
  "Graphic Tees": "/category/graphic-tees",
  "Round Neck": "/category/round-neck",
  "Collar Neck": "/category/collar-neck",
  "Joggers": "/category/joggers",
  "Short Jeans": "/category/short-jeans",
  "Vintage Shirts": "/category/vintage-shirts",
  "Slides": "/category/slides",
  "Slippers": "/category/slippers",
  "Baggy": "/baggy",
  "Jersey": "/jersey",
};

const ShopPage = () => {
  const navigate = useNavigate();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Graphic Tees", "Round Neck", "Collar Neck", "Joggers", "Short Jeans", "Vintage Shirts", "Slides", "Slippers", "Baggy", "Jersey"];

  const handleCategoryClick = (cat) => {
    if (cat === "All") {
      setActiveCategory("All");
      return;
    }
    navigate(categoryRoutes[cat]);
  };

  // Each product now carries its category, so its card knows where to link
  const products = [
    { name: "Onyx Graphic Tee", price: "₦45,000", category: "Graphic Tees", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEyDPCpZACfQqX4AJ8_cdSvRU4ih5FeWtVImPSMAUiPA&s=10" },
    { name: "Brass Collar Shirt", price: "₦58,000", category: "Collar Neck", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxmTw3OkQdF-mhHvLyu-DieOpF2wG-JbnpM-d24BEfZg&s=10" },
    { name: "Ivory Jogger", price: "₦52,000", category: "Joggers", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEn_Q9psWZ4L5yvXAZ7CDKYtIFnfuhoQpUeVn4T8oyrg&s=10" },
    { name: "Heritage Slides", price: "₦38,000", category: "Slides", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRioN8FzWKEriwX4iPJz1C-K6aPiRfe9KDfAtrhp499gg&s" },
    { name: "Espresso Round Neck", price: "₦40,000", category: "Round Neck", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1wCGhKUsDWQfWycu-zO80javY17wAdAwZnjMdNDdEBg&s=10" },
    { name: "Vintage Wash Shirt", price: "₦62,000", category: "Vintage Shirts", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsrgsDy6BwGaxGtbXS6eAIZOFvmzCzYx9KAmXR4PwYig&s=10" },
    { name: "Archive Short Jeans", price: "₦47,000", category: "Short Jeans", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8ZUkNW66Ix-OZh5JimbHKWZZDWExZW9W2XPAJAlmTYQ&s" },
    { name: "Studio Graphic Tee", price: "₦45,000", category: "Graphic Tees", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6DW2Bxrf7Mlkj9b3dFlPcocbwEzKbrd-CLMmuV6FHxA&s=10" },
    { name: "Taupe Slippers", price: "₦31,000", category: "Slippers", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSy62teNEHuxEkDyLs4TJ17AgpE8Ww-uzeRFQhC9w8YIA&s=10" },
    { name: "Jersey", price: "₦30,000", category: "Jersey", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJVBFhvDQzT7qYX8hFSAEqAiJt3CCA02tAtVFShZP6xA&s=10" },
    { name: "Baggy Jeans", price: "₦30,000", category: "Baggy", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpvw7nPVOCn5v-YsGVOVTsdb12eg43CabWjFWTDwn3Hw&s=10" },

    
  ];

  return (
    <div 
      style={{ 
        backgroundColor: "#0B0906", 
        color: "#F3EDE4", 
        fontFamily: "'Manrope', sans-serif", 
        minHeight: "100vh",
        width: "100%",
        margin: "0",
        padding: "0",
        overflowX: "hidden",
        position: "relative"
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

        img { 
          max-width: 100%; 
          display: block;
        }

        .sp-layout { 
          display: flex; 
          gap: clamp(20px, 4vw, 40px); 
          padding: clamp(40px, 6vw, 70px) clamp(16px, 4vw, 60px) 100px; 
          align-items: flex-start;
          width: 100%;
          box-sizing: border-box;
        }

        .sp-sidebar { 
          width: 220px; 
          flex-shrink: 0; 
          position: sticky; 
          top: 120px; 
        }

        .sp-cat-item { 
          padding: 9px 0; 
          cursor: pointer; 
          font-size: 0.9rem; 
          letter-spacing: 0.5px; 
          transition: color 0.25s ease, padding-left 0.25s ease; 
          border-bottom: 1px solid rgba(201,191,178,0.1); 
        }
        .sp-cat-item:hover { color: #F2C14E; padding-left: 6px; }

        .sp-grid { 
          flex: 1; 
          display: grid; 
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); 
          gap: clamp(16px, 2.5vw, 32px); 
          width: 100%;
          min-width: 0;
        }

        .sp-card { cursor: pointer; width: 100%; min-width: 0; }
        
        .sp-img-wrap { 
          overflow: hidden; 
          height: clamp(240px, 25vw, 420px); 
          border-radius: 2px; 
          position: relative; 
          width: 100%;
        }
        .sp-img-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease; }
        .sp-card:hover .sp-img-wrap img { transform: scale(1.08); }
        
        .sp-quick-add { 
          position: absolute; 
          bottom: 0; 
          left: 0; 
          right: 0; 
          background: rgba(11,9,6,0.9); 
          color: #F3EDE4; 
          text-align: center; 
          padding: 12px; 
          font-size: 0.78rem; 
          letter-spacing: 1.5px; 
          text-transform: uppercase; 
          transform: translateY(100%); 
          transition: transform 0.35s ease; 
        }
        .sp-card:hover .sp-quick-add { transform: translateY(0); }
        
        .sp-filter-btn { display: none; }
        .sp-drawer { transition: transform 0.4s cubic-bezier(0.77,0,0.175,1); }

        @media (max-width: 1100px) {
          .sp-grid { grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); }
        }

        @media (max-width: 900px) {
          .sp-layout { flex-direction: column; padding-top: 20px; }
          .sp-sidebar { display: none; }
          .sp-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
          .sp-filter-btn { 
            display: block; 
            margin-bottom: 20px; 
            background-color: transparent; 
            border: 1px solid #F2C14E; 
            color: #F3EDE4; 
            padding: 11px 24px; 
            font-size: 0.8rem; 
            letter-spacing: 1.5px; 
            text-transform: uppercase; 
            cursor: pointer;
            width: 100%;
            text-align: center;
          }
        }

        @media (max-width: 480px) {
          .sp-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
          .sp-img-wrap { height: clamp(170px, 50vw, 220px); }
          .sp-drawer { width: 85% !important; }
        }
        
        @media (max-width: 350px) {
          .sp-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <Navbar />

      <div style={{ paddingTop: "130px", textAlign: "center", width: "100%", paddingLeft: "16px", paddingRight: "16px", boxSizing: "border-box" }}>
        <div style={{ fontSize: "0.8rem", letterSpacing: "3px", color: "#F2C14E" }}>SHOP ALL</div>
        <h1 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500, fontSize: "clamp(2rem, 5vw, 2.8rem)", margin: "10px 0 0", lineHeight: "1.2" }}>The Full Edit</h1>
      </div>

      <div className="sp-layout">
        <button className="sp-filter-btn" onClick={() => setFiltersOpen(true)}>
          ☰ Filters
        </button>

        <div className="sp-sidebar">
          <div style={{ fontFamily: "'Fraunces', serif", fontSize: "1.1rem", marginBottom: "14px" }}>Category</div>
          {categories.map((cat) => (
            <div
              key={cat}
              className="sp-cat-item"
              onClick={() => handleCategoryClick(cat)}
              style={{ color: activeCategory === cat ? "#F2C14E" : "#F3EDE4", fontWeight: activeCategory === cat ? 600 : 400 }}
            >
              {cat}
            </div>
          ))}
          <div style={{ fontFamily: "'Fraunces', serif", fontSize: "1.1rem", margin: "28px 0 14px" }}>Price</div>
          <input type="range" min="10000" max="80000" style={{ width: "100%", accentColor: "#F2C14E" }} />
        </div>

        {/* Product grid — clicking any card now navigates to that product's category page */}
        <div className="sp-grid">
          {products.map((p) => (
            <div
              key={p.name}
              className="sp-card"
              onClick={() => navigate(categoryRoutes[p.category])}
            >
              <div className="sp-img-wrap">
                <img src={p.img} alt={p.name} />
                <div className="sp-quick-add">+ Quick Add</div>
              </div>
              <div style={{ marginTop: "14px", minWidth: "0" }}>
                <div style={{ fontFamily: "'Fraunces', serif", fontSize: "1rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
                <div style={{ color: "#F2C14E", fontSize: "0.88rem", marginTop: "4px" }}>{p.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        className="sp-drawer"
        style={{
          position: "fixed", top: 0, left: 0, bottom: 0, width: "290px",
          backgroundColor: "#15110C", zIndex: 1200, padding: "90px 32px 40px",
          transform: filtersOpen ? "translateX(0)" : "translateX(-100%)",
          borderRight: "1px solid rgba(176,141,87,0.2)", overflowY: "auto",
          boxSizing: "border-box"
        }}
      >
        <div onClick={() => setFiltersOpen(false)} style={{ position: "absolute", top: 30, right: 28, cursor: "pointer", fontSize: "1.2rem" }}>✕</div>
        <div style={{ fontFamily: "'Fraunces', serif", fontSize: "1.2rem", marginBottom: "18px" }}>Category</div>
        {categories.map((cat) => (
          <div
            key={cat}
            className="sp-cat-item"
            onClick={() => { handleCategoryClick(cat); setFiltersOpen(false); }}
            style={{ color: activeCategory === cat ? "#F2C14E" : "#F3EDE4" }}
          >
            {cat}
          </div>
        ))}
      </div>
      
      {filtersOpen && (
        <div onClick={() => setFiltersOpen(false)} style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.6)", zIndex: 1100 }} />
      )}
    </div>
  );
};

export default ShopPage;