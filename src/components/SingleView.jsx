import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BASE_URL } from '../config';
import { useCart } from '../state/CartProvider';

export default function SingleView() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProduct() {
      setLoading(true);
      setError('');
      setProduct(null);
      setAdded(false);

      try {
        const response = await fetch(
          `${BASE_URL}/products/${encodeURIComponent(id)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? 'Product not found.'
              : 'Unable to load this product.'
          );
        }

        const data = await response.json();
        if (!controller.signal.aborted) {
          setProduct(data);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProduct();
    return () => controller.abort();
  }, [id]);

  if (loading) return <p className="pa4">Loading product…</p>;

  if (error) {
    return (
      <main className="pa4">
        <p role="alert">{error}</p>
        <Link to="/">Back to products</Link>
      </main>
    );
  }

  if (!product) return <p className="pa4">Product not found.</p>;

  const title =
    product.description ||
    product.alt_description ||
    'Untitled print';

  const user = product.user || {};

  return (
    <article className="bg-white center mw7 ba b--black-10 mv4">
      <div className="pv2 ph3">
        <h1 className="f4">
          {user.first_name} {user.last_name}
        </h1>
      </div>

      <img
        src={product.urls?.regular}
        alt={title}
        className="db w-100"
      />

      <div className="pa3">
        <h2 className="f4">{title}</h2>
        <p>{product.likes ?? 0} likes</p>
        <p className="b">
          Price: ${Number(product.price).toFixed(2)}
        </p>

        <button
          type="button"
          className="pa3 bg-black white bn pointer"
          onClick={() => {
            addToCart(product);
            setAdded(true);
          }}
        >
          Add to Cart
        </button>

        {added && (
          <p role="status">
            Added to cart. <Link to="/cart">View cart</Link>
          </p>
        )}

        <p>
          <Link to="/">Back to products</Link>
        </p>
      </div>
    </article>
  );
}