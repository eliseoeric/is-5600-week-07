import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { BASE_URL } from '../config';
import AddToCart from './AddToCart';
import '../App.css';

export default function SingleView() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          `${BASE_URL}/products/${id}`
        );

        if (!response.ok) {
          throw new Error('Product not found');
        }

        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error(error);
        setError('Unable to load product.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="loading-spinner"></div>;
  }

  if (error || !product) {
    return (
      <p className="tc red">
        {error || 'Product not found'}
      </p>
    );
  }

  const user = product.user;

  const title =
    product.description ?? product.alt_description;

  const style = {
    backgroundImage: `url(${product.urls?.regular})`
  };

  return (
    <article className="bg-white center mw7 ba b--black-10 mv4">
      <div className="pv2 ph3">
        <div className="flex items-center">
          <img
            src={user?.profile_image?.medium}
            className="br-100 h3 w3 dib"
            alt={user?.instagram_username || 'Artist'}
          />

          <h1 className="ml3 f4">
            {user?.first_name} {user?.last_name}
          </h1>
        </div>
      </div>

      <div className="aspect-ratio aspect-ratio--4x3">
        <div
          className="aspect-ratio--object cover"
          style={style}
        ></div>
      </div>

      <div className="pa3 flex justify-between">
        <div className="mw6">
          <h1 className="f6 ttu tracked">
            Product ID: {id}
          </h1>

          <p className="lh-title">{title}</p>
        </div>

        <div className="gray db pv2">
          &hearts; {product.likes}
        </div>
      </div>

      <div className="pa3 flex justify-end">
        <span className="ma2 f4">
          ${product.price}
        </span>

        <AddToCart product={product} />
      </div>
    </article>
  );
}