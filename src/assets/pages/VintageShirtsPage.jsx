import React from "react";
import CategoryPageTemplate from "./CategoryPageTemplate";

const VintageShirtsPage = () => {
  return (
    <div
      className="tb-absolute-viewport-lock"
      style={{
        width: "100vw",
        minHeight: "100vh",
        position: "relative",
        left: "50%",
        right: "50%",
        marginLeft: "-50vw",
        marginRight: "-50vw",
        backgroundColor: "#0A4B39",
        boxSizing: "border-box",
        overflowX: "hidden",
      }}
    >
      {/* Global deep-override injection to blast away all nested containers limits */}
      <style>{`
        /* Force parent resets */
        html, body, #root {
          width: 100% !important;
          max-width: 100% !important;
          margin: 0 !important;
          padding: 0 !important;
        }

        /* Remap CategoryPageTemplate child sections to full stretch */
        .tb-absolute-viewport-lock,
        .tb-absolute-viewport-lock *,
        .tb-absolute-viewport-lock div,
        .tb-absolute-viewport-lock section {
          box-sizing: border-box !important;
        }

        /* Target standard theme grid wrappers inside the template */
        .tb-absolute-viewport-lock .container,
        .tb-absolute-viewport-lock .row,
        .tb-absolute-viewport-lock [class*="container"] {
          width: 100% !important;
          max-width: 100% !important;
          margin-left: 0 !important;
          margin-right: 0 !important;
          padding-left: clamp(16px, 4vw, 48px) !important;
          padding-right: clamp(16px, 4vw, 48px) !important;
        }
      `}</style>

      <CategoryPageTemplate
        category="Vintage Shirts"
        title="Vintage Shirts"
        tagline="Curated vintage-inspired pieces, each with the worn-in character you can't fake."
        heroImg="https://picsum.photos/seed/vs-hero/1600/700"
      />
    </div>
  );
};

export default VintageShirtsPage;