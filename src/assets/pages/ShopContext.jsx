import React, { createContext, useContext, useState, useEffect } from "react";

const ShopContext = createContext();

export const CATEGORIES = [
  "Graphic Tees",
  "Round Neck",
  "Collar Neck",
  "Joggers",
  "Short Jeans",
  "Vintage Shirts",
  "Slides",
  "Slippers",
  "Baggy",
  "Jersey",
];

const seedProducts = [
  { id: "gt-1", category: "Graphic Tees", name: "Onyx Graphic Tee", price: 45000, img: "https://picsum.photos/seed/gt1/400/500", stock: 8 },
  { id: "gt-2", category: "Graphic Tees", name: "Studio Print Tee", price: 46000, img: "https://picsum.photos/seed/gt2/400/500", stock: 5 },
  { id: "rn-1", category: "Round Neck", name: "Espresso Round Neck", price: 40000, img: "https://picsum.photos/seed/rn1/400/500", stock: 10 },
  { id: "rn-2", category: "Round Neck", name: "Ivory Round Neck", price: 39000, img: "https://picsum.photos/seed/rn2/400/500", stock: 6 },
  { id: "cn-1", category: "Collar Neck", name: "Brass Collar Shirt", price: 58000, img: "https://picsum.photos/seed/cn1/400/500", stock: 7 },
  { id: "cn-2", category: "Collar Neck", name: "Ivory Collar Shirt", price: 59000, img: "https://picsum.photos/seed/cn2/400/500", stock: 4 },
  { id: "jg-1", category: "Joggers", name: "Ivory Jogger", price: 52000, img: "https://picsum.photos/seed/jg1/400/500", stock: 9 },
  { id: "jg-2", category: "Joggers", name: "Brass Trim Jogger", price: 53000, img: "https://picsum.photos/seed/jg2/400/500", stock: 5 },
  { id: "sj-1", category: "Short Jeans", name: "Archive Short Jeans", price: 47000, img: "https://picsum.photos/seed/sj1/400/500", stock: 6 },
  { id: "sj-2", category: "Short Jeans", name: "Washed Denim Shorts", price: 46000, img: "https://picsum.photos/seed/sj2/400/500", stock: 8 },
  { id: "vs-1", category: "Vintage Shirts", name: "Vintage Wash Shirt", price: 62000, img: "https://picsum.photos/seed/vs1/400/500", stock: 4 },
  { id: "vs-2", category: "Vintage Shirts", name: "Midnight Vintage Shirt", price: 64000, img: "https://picsum.photos/seed/vs2/400/500", stock: 3 },
  { id: "sl-1", category: "Slides", name: "Heritage Slides", price: 38000, img: "https://picsum.photos/seed/sl1/400/500", stock: 10 },
  { id: "sl-2", category: "Slides", name: "Brass Buckle Slides", price: 39000, img: "https://picsum.photos/seed/sl2/400/500", stock: 7 },
  { id: "sp-1", category: "Slippers", name: "Taupe Slippers", price: 31000, img: "https://picsum.photos/seed/sp1/400/500", stock: 12 },
  { id: "sp-2", category: "Slippers", name: "Espresso Slippers", price: 32000, img: "https://picsum.photos/seed/sp2/400/500", stock: 9 },
  { id: "bg-1", category: "Baggy", name: "Relaxed Fit Baggy Pants", price: 55000, img: "https://picsum.photos/seed/bg1/400/500", stock: 5 },
  { id: "bg-2", category: "Baggy", name: "Casual Baggy Trousers", price: 56000, img: "https://picsum.photos/seed/bg2/400/500", stock: 4 },
  { id: "jr-1", category: "Jersey", name: "Classic Jersey Tee", price: 42000, img: "https://picsum.photos/seed/jr1/400/500", stock: 8 },
  { id: "jr-2", category: "Jersey", name: "Classic Jersey Tee", price: 42000, img: "https://picsum.photos/seed/jr1/400/500", stock: 8 },
  
];

export const ShopProvider = ({ children }) => {
  // ---------- PRODUCTS ----------
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("tabitha_products");
    return saved ? JSON.parse(saved) : seedProducts;
  });

  useEffect(() => {
    localStorage.setItem("tabitha_products", JSON.stringify(products));
  }, [products]);

  const addProduct = (product) => {
    const newProduct = { ...product, id: `${product.category.slice(0, 2).toLowerCase()}-${Date.now()}` };
    setProducts((prev) => [...prev, newProduct]);
  };

  const removeProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const getProductsByCategory = (category) =>
    products.filter((p) => p.category === category && p.stock > 0);

  // ---------- CART ----------
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const increment = (id) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item))
    );
  };

  const decrement = (id) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item)).filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.qty * item.price, 0);

  return (
    <ShopContext.Provider
      value={{
        products,
        addProduct,
        removeProduct,
        getProductsByCategory,
        cartItems,
        addToCart,
        increment,
        decrement,
        removeFromCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => useContext(ShopContext);