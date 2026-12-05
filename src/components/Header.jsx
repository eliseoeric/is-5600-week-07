import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../state/CartProvider";
export default function Header() {
  const { cartItems } = useCart();
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );
  return (
    <header className="bb b--black-10 mb3">
      <nav
        aria-label="Main navigation"
        className="flex flex-wrap items-center justify-between pa3"
      >
        <Link className="f3 fw6 dark-gray no-underline mr3" to="/">
          Fullstack Prints
        </Link>
        <div className="pv2">
          <Link className="link dark-gray mr3" to="/">
            Products
          </Link>
          <Link className="link dark-gray mr3" to="/orders">
            Orders
          </Link>
          <Link className="link dark-gray" to="/cart">
            Cart ({totalItems})
          </Link>
        </div>
      </nav>
    </header>
  );
}
