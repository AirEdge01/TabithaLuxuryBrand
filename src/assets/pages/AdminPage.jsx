import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useShop, CATEGORIES } from "./ShopContext";

const formatPrice = (num) => `₦${num.toLocaleString()}`;

const AdminPage = () => {
    const { products, addProduct, removeProduct } = useShop();
    const [form, setForm] = useState({ name: "", price: "", img: "", category: CATEGORIES[0], stock: "" });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name || !form.price || !form.img || !form.stock) return;
        addProduct({
            name: form.name,
            price: Number(form.price),
            img: form.img,
            category: form.category,
            stock: Number(form.stock),
        });
        setForm({ name: "", price: "", img: "", category: form.category, stock: "" });
    };

    return (
        <div
            style={{
                background: "linear-gradient(160deg, #0A4B39 0%, #0E6B4F 45%, #0C5A44 100%)",
                color: "#F3EDE4",
                minHeight: "100vh",
                fontFamily: "'Manrope', sans-serif",
                width: "100%",
                maxWidth: "100vw",
                margin: "0",
                padding: "0",
                overflowX: "hidden",
                position: "relative",
                isolation: "isolate",
            }}
        >
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Manrope:wght@300;400;500;600;700&display=swap');
        
        /* Strict document bounding reset — stops overflow AND shake */
        html, body, #root, .App { 
          margin: 0 !important; 
          padding: 0 !important; 
          width: 100% !important; 
          max-width: 100% !important; 
          overflow-x: hidden !important; 
          overscroll-behavior: none;
        }
        *, *::before, *::after { 
          box-sizing: border-box !important; 
        }
        img { 
          max-width: 100%; 
          display: block;
        }

        .ad-wrap { 
          padding: clamp(120px, 15vw, 160px) clamp(16px, 4vw, 60px) 80px; 
          width: 100%; 
          max-width: 1400px;
          margin: 0 auto;
          box-sizing: border-box;
        }
        .ad-title { font-family: 'Fraunces', serif; font-size: clamp(1.6rem, 4vw, 2.5rem); margin-bottom: 8px; word-break: break-word; }
        .ad-sub { color: #DCE8E1; font-size: clamp(0.8rem, 1.6vw, 0.92rem); margin-bottom: clamp(30px, 5vw, 40px); }

        .ad-form { 
          background: rgba(11,9,6,0.2); 
          border: 1px solid rgba(176,141,87,0.3); 
          border-radius: 8px; 
          padding: clamp(18px, 4vw, 36px); 
          margin-bottom: clamp(40px, 6vw, 60px); 
          width: 100%; 
          box-sizing: border-box;
        }
        
        .ad-form-grid { 
          display: grid; 
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); 
          gap: 20px; 
          margin-bottom: 24px; 
          width: 100%; 
        }
        .ad-field { min-width: 0; width: 100%; }
        .ad-field-full { grid-column: 1 / -1; }
        .ad-field label { display: block; font-size: 0.75rem; letter-spacing: 1px; color: #F2C14E; margin-bottom: 8px; text-transform: uppercase; }
        .ad-field input, .ad-field select { width: 100%; background: transparent; border: 1px solid rgba(220,232,225,0.35); color: #F3EDE4; padding: 12px; font-size: 0.9rem; border-radius: 4px; outline: none; font-family: 'Manrope', sans-serif; min-width: 0; box-sizing: border-box; }
        .ad-field input:focus, .ad-field select:focus { border-color: #F2C14E; }
        .ad-field select option { background-color: #0C5A44; color: #F3EDE4; }
        
        .ad-submit-btn { background-color: #F2C14E; border: none; color: #0E6B4F; font-weight: 700; letter-spacing: 1.2px; text-transform: uppercase; font-size: clamp(0.75rem, 1.6vw, 0.85rem); padding: 14px clamp(20px, 4vw, 36px); border-radius: 4px; cursor: pointer; transition: opacity 0.3s ease; width: 100%; max-width: 240px; display: block; }
        .ad-submit-btn:hover { opacity: 0.85; }

        .ad-cat-block { margin-bottom: clamp(35px, 6vw, 50px); width: 100%; }
        .ad-cat-title { font-family: 'Fraunces', serif; font-size: clamp(1.15rem, 2.5vw, 1.4rem); margin-bottom: 20px; border-bottom: 1px solid rgba(176,141,87,0.25); padding-bottom: 10px; }
        
        .ad-product-list { 
          display: grid; 
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); 
          gap: 18px; 
          width: 100%; 
        }
        .ad-product-row { 
          display: flex; 
          gap: 14px; 
          align-items: center; 
          background: rgba(11,9,6,0.15); 
          border: 1px solid rgba(176,141,87,0.2); 
          border-radius: 6px; 
          padding: 12px; 
          min-width: 0;
          width: 100%;
          box-sizing: border-box;
        }
        .ad-product-row img { width: 48px; height: 58px; object-fit: cover; border-radius: 3px; flex-shrink: 0; }
        .ad-product-details { flex: 1; min-width: 0; }
        .ad-product-name { font-size: 0.85rem; font-weight: 600; margin-bottom: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .ad-product-meta { font-size: 0.75rem; color: #DCE8E1; }
        .ad-remove-btn { background: transparent; border: 1px solid #B33A3A; color: #E88; font-size: 0.72rem; padding: 6px 12px; border-radius: 4px; cursor: pointer; letter-spacing: 0.5px; white-space: nowrap; flex-shrink: 0; transition: all 0.2s ease; }
        .ad-remove-btn:hover { background-color: #B33A3A; color: #fff; }
        .ad-no-products { color: #A9BFB4; font-size: 0.88rem; font-style: italic; }

        /* ===== SYSTEM RESPONSIVE BREAKPOINTS ===== */
        @media (max-width: 1024px) {
          html, body { width: 100vw; overflow-x: hidden; }
          .ad-product-list { grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); }
        }
        @media (max-width: 768px) {
          html, body { width: 100vw; overflow-x: hidden; }
          .ad-product-list { grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); }
          .ad-wrap { padding-top: clamp(100px, 14vw, 130px); }
        }
        @media (max-width: 600px) {
          html, body { width: 100vw; overflow-x: hidden; }
          .ad-product-list { grid-template-columns: 1fr; }
          .ad-form-grid { grid-template-columns: 1fr; }
          .ad-field-full { grid-column: auto; }
          .ad-submit-btn { max-width: 100%; }
        }
        @media (max-width: 380px) {
          .ad-wrap { padding-left: 14px; padding-right: 14px; }
          .ad-form { padding: 16px; }
        }
      `}</style>

            <Navbar />

            <div className="ad-wrap">
                <h1 className="ad-title">Admin Inventory Manager</h1>
                <p className="ad-sub">Add new items to any category, or remove items that are out of stock.</p>

                <form className="ad-form" onSubmit={handleSubmit}>
                    <div className="ad-form-grid">
                        <div className="ad-field">
                            <label>Product Name</label>
                            <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Onyx Graphic Tee" required />
                        </div>
                        <div className="ad-field">
                            <label>Category</label>
                            <select name="category" value={form.category} onChange={handleChange}>
                                {CATEGORIES.map((cat) => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>
                        <div className="ad-field">
                            <label>Price (₦)</label>
                            <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="45000" required />
                        </div>
                        <div className="ad-field">
                            <label>Stock Quantity</label>
                            <input type="number" name="stock" value={form.stock} onChange={handleChange} placeholder="10" required />
                        </div>
                        <div className="ad-field ad-field-full">
                            <label>Image URL</label>
                            <input type="text" name="img" value={form.img} onChange={handleChange} placeholder="https://..." required />
                        </div>
                    </div>
                    <button type="submit" className="ad-submit-btn">+ Add Product</button>
                </form>

                {CATEGORIES.map((cat) => {
                    const catProducts = products.filter((p) => p.category === cat);
                    return (
                        <div key={cat} className="ad-cat-block">
                            <div className="ad-cat-title">{cat}</div>
                            {catProducts.length === 0 ? (
                                <div className="ad-no-products">No products in this category yet.</div>
                            ) : (
                                <div className="ad-product-list">
                                    {catProducts.map((p) => (
                                        <div key={p.id} className="ad-product-row">
                                            <img src={p.img} alt={p.name} />
                                            <div className="ad-product-details">
                                                <div className="ad-product-name">{p.name}</div>
                                                <div className="ad-product-meta">{formatPrice(p.price)} • {p.stock} in stock</div>
                                            </div>
                                            <button className="ad-remove-btn" onClick={() => removeProduct(p.id)}>
                                                Remove
                                            </button>
                                          </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default AdminPage;