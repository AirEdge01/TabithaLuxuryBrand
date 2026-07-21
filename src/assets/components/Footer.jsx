import React from 'react';
import { FaInstagram, FaTiktok, FaWhatsapp, FaTelegramPlane } from "react-icons/fa";

const Footer = () => {
    return (
        <>
            <footer
                style={{
                    backgroundColor: "#1A1410",
                    borderTop: "1px solid rgba(232,196,104,0.25)",
                    padding: "clamp(40px, 6vw, 60px) clamp(16px, 4vw, 48px) 30px",
                    width: "100%",
                    maxWidth: "100%",
                    boxSizing: "border-box",
                    overflowX: "hidden", /* Absolute protection against horizontal spilling */
                    position: "relative",
                }}
            >
                <style>{`
          .ftr-grid {
            display: grid;
            grid-template-columns: 1.2fr 1fr 1fr;
            gap: clamp(24px, 4vw, 60px);
            max-width: 1400px;
            margin: 0 auto;
            padding-bottom: 36px;
            width: 100%;
          }
          .ftr-brand-name {
            font-family: 'Fraunces', serif;
            font-size: 1.5rem;
            letter-spacing: 2px;
            color: #F3EDE4;
            margin-bottom: 14px;
          }
          .ftr-brand-tagline {
            color: #A9A197;
            font-size: 0.85rem;
            line-height: 1.7;
            max-width: 100%; /* Prevents text boxes from extending beyond screen borders */
          }
          .ftr-col-title {
            font-family: 'Fraunces', serif;
            font-size: 0.95rem;
            color: #E8C468;
            margin-bottom: 16px;
            letter-spacing: 0.5px;
          }
          .ftr-link {
            display: block;
            color: #C9C2B8;
            font-size: 0.85rem;
            text-decoration: none;
            margin-bottom: 12px;
            transition: color 0.25s ease;
            cursor: pointer;
            width: max-content;
            max-width: 100%;
          }
          .ftr-link:hover { color: #E8C468; }
          .ftr-social-row {
            display: flex;
            gap: 12px;
            margin-top: 6px;
            flex-wrap: wrap; /* Prevents icons from punching out on tiny devices */
          }
          .ftr-social-icon {
            width: 38px;
            height: 38px;
            border-radius: 50%;
            border: 1px solid rgba(232,196,104,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            color: #E8C468;
            text-decoration: none;
            transition: all 0.3s ease;
          }
          .ftr-social-icon:hover {
            background-color: #E8C468;
            color: #1A1410;
            transform: translateY(-3px);
          }
          .ftr-bottom {
            max-width: 1400px;
            margin: 0 auto;
            padding-top: 22px;
            border-top: 1px solid rgba(232,196,104,0.15);
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 16px;
            width: 100%;
          }
          .ftr-copyright {
            color: #8A8278;
            font-size: 0.78rem;
          }
          
          /* Tablet Breakpoint Rules */
          @media (max-width: 900px) {
            .ftr-grid { 
              grid-template-columns: 1fr 1fr; 
            }
            .ftr-grid > div:first-child { 
              grid-column: span 2; 
            }
          }

          /* Mobile Breakpoint Rules */
          @media (max-width: 550px) {
            .ftr-grid { 
              grid-template-columns: 1fr; 
              gap: 32px; 
            }
            .ftr-grid > div:first-child { 
              grid-column: span 1; 
            }
            .ftr-bottom { 
              flex-direction: column; 
              text-align: center; 
              gap: 10px;
            }
            .ftr-link {
              width: 100%; /* Makes click zones easier to trigger on phone touch targets */
            }
          }
        `}</style>

                <div className="ftr-grid">
                    <div>
                        <div className="ftr-brand-name">TABITHA</div>
                        <p className="ftr-brand-tagline">
                            Ibadan's biggest and cheapest T-shirt warehouse. Supplying premium
                            streetwear blanks and high-quality drops at unbeatable direct prices.
                        </p>
                    </div>

                    <div>
                        <div className="ftr-col-title">Shop</div>
                        <a href="/shop" className="ftr-link">All Products</a>
                        <a href="/category/graphic-tees" className="ftr-link">Graphic Tees</a>
                        <a href="/category/joggers" className="ftr-link">Joggers</a>
                        {/* <a href="/baggy" className="ftr-link">Baggy Jeans</a>
                        <a href="/category/round-neck" className="ftr-link">Round Neck</a> */}
                        {/* <a href="/category/collar-neck" className="ftr-link">Collar Neck</a>
                        <a href="/category/short-jeans" className="ftr-link">Short Jeans</a> */}



                        <a href="/new" className="ftr-link">Services</a>
                    </div>

                    <div>
                        <div className="ftr-col-title">Connect</div>
                        <a href="/about" className="ftr-link">About Us</a>
                        <a href="/contact" className="ftr-link">Contact</a>
                        <div className="ftr-social-row">
                            <a
                                href="https://instagram.com/tabitha_luxury_brand"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ftr-social-icon"
                                aria-label="Instagram"
                            >
                                <FaInstagram size={17} />
                            </a>

                            <a
                                href="https://tiktok.com/@tabitha_luxury_brand1"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ftr-social-icon"
                                aria-label="TikTok"
                            >
                                <FaTiktok size={17} />
                            </a>

                            <a
                                href="https://wa.me/2349168302968"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ftr-social-icon"
                                aria-label="WhatsApp"
                            >
                                <FaWhatsapp size={17} />
                            </a>

                            <a
                                href="https://t.me/+PA6F4udvpew0YmE0"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ftr-social-icon"
                                aria-label="Telegram"
                            >
                                <FaTelegramPlane size={17} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="ftr-bottom">
                    <div className="ftr-copyright">© 2026 Tabitha Luxury Brand. All rights reserved.</div>
                    <div className="ftr-copyright">Ibadan, Oyo State, Nigeria</div>
                </div>
            </footer>
        </>
    );
}

export default Footer;