import React, { useState } from "react";
import { useShop } from "./ShopContext";

const formatPrice = (num) => `₦${num.toLocaleString()}`;

const CartBag = () => {
    const [open, setOpen] = useState(false);
    const { cartItems, increment, decrement, removeFromCart, cartCount, cartTotal } = useShop();

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Manrope:wght@400;500;600;700&display=swap');
        .cb-fab { position: fixed; bottom: 26px; right: 26px; z-index: 1400; width: 58px; height: 58px; border-radius: 50%; background-color: #F2C14E; color: #0E6B4F; display: flex; align-items: center; justify-content: center; font-size: 1.4rem; cursor: pointer; box-shadow: 0 8px 24px rgba(0,0,0,0.35); transition: transform 0.3s ease; }
        .cb-fab:hover { transform: scale(1.08); }
        .cb-badge { position: absolute; top: -4px; right: -4px; background-color: #F3EDE4; color: #0E6B4F; font-size: 0.7rem; font-weight: 700; width: 22px; height: 22px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
        .cb-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.55); z-index: 1450; }
        .cb-drawer { position: fixed; top: 0; right: 0; bottom: 0; z-index: 1500; width: 90%; max-width: 400px; background: linear-gradient(180deg, #0A4B39 0%, #0C5A44 100%); color: #F3EDE4; font-family: 'Manrope', sans-serif; transform: translateX(100%); transition: transform 0.45s cubic-bezier(0.77,0,0.175,1); display: flex; flex-direction: column; box-shadow: -10px 0 30px rgba(0,0,0,0.4); }
        .cb-drawer.cb-open { transform: translateX(0); }
        .cb-header { padding: 26px 24px; display: flex; justify-content: space-between; align-items: center; font-family: 'Fraunces', serif; font-size: 1.2rem; border-bottom: 1px solid rgba(176,141,87,0.25); }
        .cb-empty { padding: 60px 24px; text-align: center; color: #DCE8E1; font-size: 0.9rem; }
        .cb-items { flex: 1; overflow-y: auto; padding: 16px 24px; }
        .cb-item { display: flex; gap: 14px; padding: 16px 0; border-bottom: 1px solid rgba(176,141,87,0.15); }
        .cb-item img { width: 70px; height: 85px; object-fit: cover; border-radius: 3px; flex-shrink: 0; }
        .cb-item-info { flex: 1; min-width: 0; }
        .cb-item-name { font-family: 'Fraunces', serif; font-size: 0.95rem; margin-bottom: 4px; }
        .cb-item-price { color: #F2C14E; font-size: 0.85rem; margin-bottom: 10px; }
        .cb-qty-row { display: flex; align-items: center; gap: 10px; }
        .cb-qty-row button { width: 26px; height: 26px; border-radius: 50%; border: 1px solid #F2C14E; background: transparent; color: #F3EDE4; cursor: pointer; font-size: 0.9rem; display: flex; align-items: center; justify-content: center; }
        .cb-remove { margin-left: auto; font-size: 0.75rem; color: #DCE8E1; cursor: pointer; text-decoration: underline; }
        .cb-footer { padding: 22px 24px; border-top: 1px solid rgba(176,141,87,0.25); }
        .cb-total-row { display: flex; justify-content: space-between; font-family: 'Fraunces', serif; font-size: 1.15rem; margin-bottom: 16px; }
        .cb-checkout-btn { width: 100%; padding: 14px; background-color: #F2C14E; border: none; color: #0E6B4F; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; font-size: 0.85rem; cursor: pointer; border-radius: 3px; transition: opacity 0.3s ease; }
        .cb-checkout-btn:hover { opacity: 0.85; }
        @media (max-width: 480px) { .cb-fab { width: 52px; height: 52px; bottom: 18px; right: 18px; font-size: 1.2rem; } }
      `}</style>

            <div className="cb-fab" onClick={() => setOpen(true)}>
                🛍
                {cartCount > 0 && <span className="cb-badge">{cartCount}</span>}
            </div>

            {open && <div className="cb-overlay" onClick={() => setOpen(false)} />}

            <div className={`cb-drawer ${open ? "cb-open" : ""}`}>
                <div className="cb-header">
                    <span>Your Bag ({cartCount})</span>
                    <span onClick={() => setOpen(false)} style={{ cursor: "pointer" }}>✕</span>
                </div>

                {cartItems.length === 0 ? (
                    <div className="cb-empty">Your bag is empty.</div>
                ) : (
                    <div className="cb-items">
                        {cartItems.map((item) => (
                            <div key={item.id} className="cb-item">
                                <img src={item.img} alt={item.name} />
                                <div className="cb-item-info">
                                    <div className="cb-item-name">{item.name}</div>
                                    <div className="cb-item-price">{formatPrice(item.price)}</div>
                                    <div className="cb-qty-row">
                                        <button onClick={() => decrement(item.id)}>−</button>
                                        <span>{item.qty}</span>
                                        <button onClick={() => increment(item.id)}>+</button>
                                        <span className="cb-remove" onClick={() => removeFromCart(item.id)}>Remove</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {cartItems.length > 0 && (
                    <div className="cb-footer">
                        <div className="cb-total-row">
                            <span>Total</span>
                            <span>{formatPrice(cartTotal)}</span>
                        </div>
                        <button className="cb-checkout-btn">Checkout</button>
                    </div>
                )}
            </div>
        </>
    );
};

export default CartBag;