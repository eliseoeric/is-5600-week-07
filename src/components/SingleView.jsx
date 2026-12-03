import React, { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom';
import { BASE_URL } from '../config';
import AddToCart from './AddToCart';

export default function SingleView() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    let active = true;
    setProduct(null);
    fetch(`${BASE_URL}/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (active) setProduct(data);
      });
    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    const title = product?.description || product?.alt_description;
    document.title = title ? `${title} · Prints` : 'Print · Prints';
  }, [product]);

  if (!product) return (<div className="spinner" role="status" aria-label="Loading print"></div>);

  const { user } = product;
  const title = product.description || product.alt_description || 'Untitled print';
  const artist = [user?.first_name, user?.last_name].filter(Boolean).join(' ');

  return (
    <article className="detail">
      <div className="artist">
        {user?.profile_image?.medium && (
          <img className="avatar" src={user.profile_image.medium} alt="" />
        )}
        <p className="kicker">{artist}</p>
      </div>
      <img className="detail-photo" src={product.urls?.regular} alt={title} />
      <div className="detail-body">
        <p className="muted">Product {id}</p>
        <h1>{title}</h1>
        <p className="muted">{product.likes} likes</p>
        <Link className="back-link" to="/">Back to all prints</Link>
      </div>
      <div className="buy-row">
        <p className="price">${product.price}</p>
        <AddToCart product={product} />
      </div>
    </article>
  )
}
