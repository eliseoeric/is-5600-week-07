import { Link } from 'react-router-dom';
import { useCart } from '../state/CartProvider';

export default function Header() {
  const { cartItems } = useCart();
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="flex flex-wrap items-center justify-between pa3 ph5-ns">
      <Link to="/" className="link dark-gray b f3">
        Fullstack Prints
      </Link>

      <div className="pv3">
        <Link className="link dark-gray mr4" to="/">
          Products
        </Link>
        <Link className="link dark-gray mr4" to="/orders">
          Orders
        </Link>
        <Link className="link dark-gray" to="/cart">
          Cart{' '}
          <span className="ba b--black-20 br-pill pa2">
            {totalItems}
          </span>
        </Link>
      </div>
    </nav>
  );
}