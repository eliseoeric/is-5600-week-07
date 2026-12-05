import React from "react";
import { Link, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import CardList from "./components/CardList";
import SingleView from "./components/SingleView";
import Cart from "./components/Cart";
import Orders from "./components/Orders";
import { CartProvider } from "./state/CartProvider";

export default function App() {
  return (
    <CartProvider>
      <Header />
      <main className="mw9 center ph3 pb4">
        <Routes>
          <Route path="/" element={<CardList />} />
          <Route path="/product/:id" element={<SingleView />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route
            path="*"
            element={
              <section>
                <h1>Page not found</h1>
                <Link to="/">Browse products</Link>
              </section>
            }
          />
        </Routes>
      </main>
    </CartProvider>
  );
}
