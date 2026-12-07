import React from 'react';
import { Link } from "react-router-dom";
import { useCart } from '../state/CartProvider';

const Header = () => {
  const { cartItems } = useCart();
  // total number of items = sum of quantities
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="dt w-100 border-box pa3 ph5-ns">
      <a className="dtc v-mid mid-gray link dim w-25" href="/" title="Home">
        <span className="f4 fw7 dark-gray">
  Fullstack Prints
</span>
      </a>
      <div className="dtc v-mid w-75 tr">
        <Link className="link dim dark-gray f6 f5-ns dib mr3 mr4-ns" to="/" title="Products">Products</Link>
        <Link className="link dim dark-gray f6 f5-ns dib mr3 mr4-ns" to="/orders" title="Orders">Orders</Link>
        <Link className="link dim dark-gray f6 f5-ns dib" to="/cart" title="Cart">Cart <span className="ba b--black-20 br-pill pa2">{totalItems}</span></Link>
      </div>
    </nav>
  );
}

export default Header;
