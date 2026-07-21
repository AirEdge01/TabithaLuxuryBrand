// import React, { createContext, useContext, useState } from "react";

// const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const [cartItems, setCartItems] = useState([]);

//   const addToCart = (product) => {
//     setCartItems((prev) => {
//       const existing = prev.find((item) => item.id === product.id);
//       if (existing) {
//         return prev.map((item) =>
//           item.id === product.id ? { ...item, qty: item.qty + 1 } : item
//         );
//       }
//       return [...prev, { ...product, qty: 1 }];
//     });
//   };

//   const increment = (id) => {
//     setCartItems((prev) =>
//       prev.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item))
//     );
//   };

//   const decrement = (id) => {
//     setCartItems((prev) =>
//       prev
//         .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
//         .filter((item) => item.qty > 0)
//     );
//   };

//   const removeFromCart = (id) => {
//     setCartItems((prev) => prev.filter((item) => item.id !== id));
//   };

//   const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
//   const cartTotal = cartItems.reduce((sum, item) => sum + item.qty * item.price, 0);

//   return (
//     <CartContext.Provider
//       value={{ cartItems, addToCart, increment, decrement, removeFromCart, cartCount, cartTotal }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

// export const useCart = () => useContext(CartContext);