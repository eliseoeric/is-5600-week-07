import React from 'react';
import { NavLink } from "react-router-dom";
import { useCart } from '../state/CartProvider';
import Mark from './Mark';

const Header = () => {
  const { cartItems } = useCart();
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="site-header">
      <NavLink className="brand" to="/" end aria-label="Prints, home">
        <Mark />
        <span className="wordmark">Pr<span>i</span>nts</span>
      </NavLink>
      <nav className="nav-links" aria-label="Primary">
        <NavLink to="/" end>Products</NavLink>
        <NavLink to="/orders">Orders</NavLink>
        <NavLink className="cart-link" to="/cart" aria-label={`Cart, ${totalItems} ${totalItems === 1 ? 'item' : 'items'}`}>
          Cart <span className="cart-count" aria-hidden="true">{totalItems}</span>
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
