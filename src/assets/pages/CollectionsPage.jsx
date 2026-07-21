import React from "react";
import Navbar from "../components/Navbar";

const CollectionsPage = () => {
  const collections = [
    {
      name: "The Fall Capsule",
      desc: "Layered essentials in espresso and brass — built for transitional weather without losing the silhouette.",
      img: "https://picsum.photos/seed/coll1/900/1000",
      count: "12 pieces",
    },
    {
      name: "Vintage Archive",
      desc: "Reworked vintage shirts and graphic tees, each piece washed and distressed by hand for a lived-in feel.",
      img: "https://picsum.photos/seed/coll2/900/1000",
      count: "9 pieces",
    },
    {
      name: "Everyday Essentials",
      desc: "Round neck, joggers, slides — the foundation pieces every wardrobe needs, cut from premium heavyweight cotton.",
      img: "https://picsum.photos/seed/coll3/900/1000",
      count: "15 pieces",
    },
  ];

  return (
    <div style={{ backgroundColor: "#0B0906", color: "#F3EDE4", fontFamily: "'Manrope', sans-serif", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,500;9..144,600&family=Manrope:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; }

        .cl-hero { padding: 170px 48px 60px; text-align: center; }
        .cl-feature { display: flex; min-height: 78vh; }
        .cl-feature.reverse { flex-direction: row-reverse; }
        .cl-feature-img { flex: 1.1; background-size: cover; background-position: center; position: relative; overflow: hidden; }
        .cl-feature-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.8s ease; }
        .cl-feature:hover .cl-feature-img img { transform: scale(1.05); }
        .cl-feature-text { flex: 0.9; display: flex; flex-direction: column; justify-content: center; padding: 70px; }
        .cl-explore { transition: all 0.3s ease; cursor: pointer; display: inline-flex; align-items: center; gap: 10px; }
        .cl-explore:hover { gap: 18px; color: #B08D57; }

        @media (max-width: 900px) {
          .cl-feature, .cl-feature.reverse { flex-direction: column; min-height: auto; }
          .cl-feature-img { height: 380px; }
          .cl-feature-text { padding: 44px 32px; }
          .cl-hero { padding: 150px 28px 40px; }
          .cl-hero h1 { font-size: 2.6rem !important; }
        }
        @media (max-width: 480px) {
          .cl-feature-text { padding: 36px 22px; }
          .cl-feature-img { height: 300px; }
        }
      `}</style>

      <Navbar />

      <div className="cl-hero">
        <div style={{ fontSize: "0.8rem", letterSpacing: "3px", color: "#B08D57" }}>CURATED SETS</div>
        <h1 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500, fontSize: "3rem", margin: "12px 0 0" }}>Collections</h1>
        <p style={{ color: "#C9BFB2", maxWidth: "500px", margin: "16px auto 0", lineHeight: 1.7 }}>
          Three stories, three moods — each collection built around a single idea, not just a season.
        </p>
      </div>

      {collections.map((c, i) => (
        <div key={c.name} className={`cl-feature ${i % 2 !== 0 ? "reverse" : ""}`}>
          <div className="cl-feature-img">
            <img src={c.img} alt={c.name} />
          </div>
          <div className="cl-feature-text" style={{ backgroundColor: "#15110C" }}>
            <div style={{ fontSize: "0.78rem", letterSpacing: "2px", color: "#B08D57", marginBottom: "12px" }}>
              {c.count}
            </div>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500, fontSize: "2.2rem", marginBottom: "18px", maxWidth: "420px" }}>
              {c.name}
            </h2>
            <p style={{ color: "#C9BFB2", lineHeight: 1.8, maxWidth: "420px", marginBottom: "26px" }}>
              {c.desc}
            </p>
            <div className="cl-explore" style={{ fontSize: "0.85rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "#F3EDE4" }}>
              Explore Collection →
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CollectionsPage;