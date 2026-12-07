import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { BASE_URL } from '../config';
import AddToCart from './AddToCart';
import '../App.css';

export default function SingleView() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProduct() {
      setProduct(null);
      setError('');

      try {
        const response = await fetch(
          `${BASE_URL}/products/${encodeURIComponent(id)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`Could not load this print (HTTP ${response.status}).`);
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
        }
      }
    }

    fetchProduct();
    return () => controller.abort();
  }, [id]);

  if (error) return <p className="pa3" role="alert">{error}</p>;
  if (!product) return <p className="pa3" role="status">Loading print...</p>;

  const title = product.description || product.alt_description || 'Untitled print';

  return (
    <article className="bg-white center mw7 ba b--black-10 mv4">
      <header className="pv2 ph3">
        <h1 className="f4">
          {product.user.first_name} {product.user.last_name}
        </h1>
      </header>

      <div className="aspect-ratio aspect-ratio--4x3">
        <img
          src={product.urls.regular}
          alt={product.alt_description || title}
          className="aspect-ratio--object w-100 h-100"
          style={{ objectFit: 'cover' }}
        />
      </div>

      <div className="pa3 flex justify-between">
        <div>
          <p className="f6 ttu tracked">Product ID: {product._id}</p>
          <h2 className="f5 ma0">{title}</h2>
        </div>
        <span className="gray">♥ {product.likes}</span>
      </div>

      <div className="pa3 flex justify-end items-center">
        <span className="ma2 f4">${product.price}</span>
        <AddToCart product={product} />
      </div>
    </article>
  );
}