import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../state/CartProvider';

const Header = () => {
  const { cartItems } = useCart();

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="dt w-100 border-box pa3 ph5-ns">
      <Link
        className="dtc v-mid mid-gray link dim w-25"
        to="/"
        title="Home"
      >
        <span className="f4 fw6">Fullstack Prints</span>
      </Link>

      <div className="dtc v-mid w-75 tr">
        <Link
          className="link dim dark-gray f6 f5-ns dib mr3 mr4-ns"
          to="/"
        >
          Products
        </Link>

        <Link
          className="link dim dark-gray f6 f5-ns dib mr3 mr4-ns"
          to="/orders"
        >
          Orders
        </Link>

        <Link
          className="link dim dark-gray f6 f5-ns dib"
          to="/cart"
        >
          Cart{' '}
          <span className="ba b--black-20 br-pill pa2">
            {totalItems}
          </span>
        </Link>
      </div>
    </nav>
  );
};

export default Header;