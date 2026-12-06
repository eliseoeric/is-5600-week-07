import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BASE_URL } from '../config';
import '../App.css';
import AddToCart from './AddToCart';

export default function SingleView() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProduct() {
      setLoading(true);
      setError('');
      setProduct(null);

      try {
        const response = await fetch(
          `${BASE_URL}/products/${encodeURIComponent(id)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(
            `Unable to load product (${response.status})`
          );
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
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

  if (loading) {
    return <p className="pa3" role="status">Loading product...</p>;
  }

  if (error) {
    return <p className="pa3" role="alert">{error}</p>;
  }

  if (!product) {
    return <p className="pa3">Product not found.</p>;
  }

  const user = product.user ?? {};
  const title =
    product.description ?? product.alt_description ?? 'Untitled print';

  const style = {
    backgroundImage: `url(${product.urls?.regular})`,
  };

  return (
    <article className="bg-white center mw7 ba b--black-10 mv4">
      <div className="pv2 ph3">
        <Link to="/" className="link dim">
          ← Back to Prints
        </Link>

        <div className="flex items-center">
          {user.profile_image?.medium && (
            <img
              src={user.profile_image.medium}
              className="br-100 h3 w3 dib"
              alt={user.username ?? 'Photographer'}
            />
          )}

          <h1 className="ml3 f4">
            {user.first_name} {user.last_name}
          </h1>
        </div>
      </div>

      <div className="aspect-ratio aspect-ratio--4x3">
        <div
          className="aspect-ratio--object cover"
          style={style}
          role="img"
          aria-label={title}
        />
      </div>

      <div className="pa3 flex justify-between">
        <div className="mw6">
          <h1 className="f6 ttu tracked">
            Product ID: {product._id}
          </h1>
          <p className="lh-title">{title}</p>
        </div>

        <div className="gray db pv2">
          &hearts; <span>{product.likes}</span>
        </div>
      </div>

      <div className="pa3 flex justify-end">
        <span className="ma2 f4">
          ${Number(product.price ?? 0).toFixed(2)}
        </span>
       <AddToCart product={product} />
      </div>
    </article>
  );
}