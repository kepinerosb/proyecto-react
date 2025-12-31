import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";


import LandingPage from "./pages/LandingPage";
import ProductsPage from "./pages/productsPage";
import CartPage from "./pages/CartPage";
import Header from "./components/Header";

function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.id === product.id
      );
      if (existingItem){
        return prevCart.map((item) => 
          item.id === product.id
          ? {...item, quantity: item.quantity + 1}
          : item
        );
      }
      
      return [...prevCart, {...product, quantity: 1}];
    });
  }; 


  const increaseQuantity = (id) => {
    setCartItems((prevCart) =>
      prevCart.map((item) =>
        item.id === id
        ? {...item, quantity: item.quantity + 1}
        : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCartItems((prevCart) =>
      prevCart.map((item) => item.id === id
        ? {...item, quantity: item.quantity - 1}
        : item
      )
      .filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCartItems((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route
          path="/products"
          element={
            <>
              <Header cartCount={cartItems.reduce(
                (total, item) => total + item.quantity,
                0
              )} 
              />
              <ProductsPage addToCart={addToCart}/>
            </>
          }
        />

        <Route
          path="/cart"
          element={
            <>
              <Header cartCount={cartItems.reduce(
                (total, item) => total + item.quantity,
                0 
                )} 
              />
              <CartPage cartItems={cartItems}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
              removeItem={removeItem} 
               />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
