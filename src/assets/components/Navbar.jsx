import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflowX = "hidden";
    if (menuOpen) {
      document.body.style.overflowY = "hidden";
    } else {
      document.body.style.overflowY = "auto";
    }
    return () => {
      document.body.style.overflowX = "hidden";
      document.body.style.overflowY = "auto";
    };
  }, [menuOpen]);

  const navigationItems = [
    { label: "Shop", to: "/shop" },
    { label: "Services", selector: ".tb-product-grid", to: "/new" },
    { label: "About", selector: ".tb-split", to: "/about" },
    { label: "Contact", selector: ".tb-newsletter-form", to: "/contact" }
  ];

  const handleScrollToSection = (selector) => {
    setMenuOpen(false);

    const targetElement = document.querySelector(selector);
    if (targetElement) {
      const headerOffset = scrolled ? 75 : 95;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,500;9..144,600&family=Manrope:wght@400;500;600;700&display=swap');

        html, body {
          max-width: 100% !important;
          overflow-x: hidden !important;
        }

        .tb-navlink {
          position: relative;
          cursor: pointer;
          padding-bottom: 4px;
          text-decoration: none;
        }
        .tb-navlink::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0%;
          height: 1px;
          background-color: #B08D57;
          transition: width 0.35s ease;
        }
        .tb-navlink:hover::after { width: 100%; }
        .tb-hamburger-line { transition: all 0.3s ease; }

        .tb-mobile-panel {
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease;
        }
        .tb-mobile-overlay {
          position: fixed;
          inset: 0;
          background: rgba(6, 20, 15, 0.5);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          z-index: 1040;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.4s ease, visibility 0.4s ease;
        }
        .tb-mobile-overlay.open {
          opacity: 1;
          visibility: visible;
        }

        .tb-drawer-close {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: 1px solid rgba(176,141,87,0.4);
          background: transparent;
          color: #F3EDE4;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .tb-drawer-close:hover {
          background-color: #B08D57;
          color: #0E6B4F;
          border-color: #B08D57;
        }

        .tb-nav-wrap {
          padding: 26px 48px;
          width: 100% !important;
          box-sizing: border-box !important;
        }
        .tb-nav-wrap.tb-scrolled {
          padding: 16px 48px;
        }
        .tb-logo { font-size: 1.6rem; cursor: pointer; }

        @media (max-width: 900px) {
          .tb-desktop-links { display: none !important; }
          .tb-hamburger { display: flex !important; }
          .tb-nav-wrap, .tb-nav-wrap.tb-scrolled { padding: 18px 28px; }
        }
        @media (max-width: 480px) {
          .tb-nav-wrap, .tb-nav-wrap.tb-scrolled { padding: 16px 18px; }
          .tb-logo { font-size: 1.3rem; letter-spacing: 2px !important; }
          .tb-mobile-panel { right: 14px !important; width: 200px !important; }
        }
        @media (min-width: 901px) {
          .tb-mobile-panel { display: none !important; }
          .tb-mobile-overlay { display: none !important; }
        }
      `}</style>

      <nav
        className={`tb-nav-wrap ${scrolled ? "tb-scrolled" : ""}`}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: scrolled ? "#0E6B4F" : "transparent",
          borderBottom: scrolled ? "1px solid rgba(176,141,87,0.25)" : "1px solid transparent",
          transition: "all 0.4s ease",
          fontFamily: "'Manrope', sans-serif",
          boxSizing: "border-box",
        }}
      >
        <Link to="/">
          <div
            className="tb-logo"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{
              fontFamily: "'Fraunces', serif",
              fontWeight: 600,
              letterSpacing: "3px",
              color: "#F3EDE4",
            }}
          >
            TABITHA
          </div>
        </Link>

        <div
          className="tb-desktop-links"
          style={{ display: "flex", gap: "42px", alignItems: "center" }}
        >
          {navigationItems.map((item) => {
            const commonProps = {
              key: item.label,
              className: "tb-navlink",
              onMouseEnter: () => setHoveredLink(item.label),
              onMouseLeave: () => setHoveredLink(null),
              style: {
                color: hoveredLink === item.label ? "#B08D57" : "#F3EDE4",
                fontSize: "0.85rem",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                fontWeight: 500,
                transition: "color 0.3s ease",
                textDecoration: "none",
              }
            };

            return item.to ? (
              <Link to={item.to} {...commonProps}>
                {item.label}
              </Link>
            ) : (
              <span onClick={() => handleScrollToSection(item.selector)} {...commonProps}>
                {item.label}
              </span>
            );
          })}

          {/* <span
            onClick={() => handleScrollToSection(".tb-newsletter-form")}
            style={{ color: "#F3EDE4", fontSize: "1rem", cursor: "pointer" }}
          >
            🔍
          </span>
          <span
            onClick={() => handleScrollToSection(".tb-product-grid")}
            style={{ color: "#F3EDE4", fontSize: "1rem", cursor: "pointer" }}
          >
            🛍
          </span> */}
        </div>

        <div
          className="tb-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: "none",
            flexDirection: "column",
            gap: "6px",
            cursor: "pointer",
            zIndex: 1100,
            padding: "6px",
          }}
        >
          <span className="tb-hamburger-line" style={{ width: "26px", height: "1.5px", backgroundColor: "#F3EDE4", transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
          <span className="tb-hamburger-line" style={{ width: "26px", height: "1.5px", backgroundColor: "#F3EDE4", opacity: menuOpen ? 0 : 1 }} />
          <span className="tb-hamburger-line" style={{ width: "26px", height: "1.5px", backgroundColor: "#F3EDE4", transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
        </div>
      </nav>

      {/* DIMMED BACKDROP */}
      <div
        className={`tb-mobile-overlay ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* COMPACT PANEL — slides in horizontally from the right */}
      <div
        className="tb-mobile-panel"
        style={{
          position: "fixed",
          top: "78px",
          right: "20px",
          width: "230px",
          background: "linear-gradient(165deg, #0A4B39 0%, #0C5A44 55%, #0E6B4F 100%)",
          zIndex: 1050,
          transform: menuOpen ? "translateX(0)" : "translateX(120%)",
          opacity: menuOpen ? 1 : 0,
          visibility: menuOpen ? "visible" : "hidden",
          pointerEvents: menuOpen ? "auto" : "none",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          padding: "50px 26px 26px",
          borderRadius: "10px",
          border: "1px solid #B08D57",
          boxShadow: "0 20px 45px rgba(0,0,0,0.5)",
          boxSizing: "border-box",
        }}
      >
        <button className="tb-drawer-close" onClick={() => setMenuOpen(false)}>
          ✕
        </button>

        {navigationItems.map((item) => {
          const mobileStyles = {
            color: "#F3EDE4",
            fontFamily: "'Fraunces', serif",
            fontSize: "1.15rem",
            fontWeight: 400,
            cursor: "pointer",
            letterSpacing: "0.5px",
            textDecoration: "none",
          };

          return item.to ? (
            <Link
              key={item.label}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              style={mobileStyles}
            >
              {item.label}
            </Link>
          ) : (
            <span
              key={item.label}
              onClick={() => handleScrollToSection(item.selector)}
              style={mobileStyles}
            >
              {item.label}
            </span>
          );
        })}
      </div>
    </>
  );
};

export default Navbar;