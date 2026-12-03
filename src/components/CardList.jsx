import React, { useState, useEffect } from "react";
import Card from './Card'
import Button from './Button'
import Search from './Search'
import { BASE_URL } from '../config';

const CardList = () => {
  const limit = 10;

  const [offset, setOffset] = useState(0);
  const [products, setProducts] = useState([]);
  const [tag, setTag] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchProducts = () => {
    setLoading(true);
    const tagQuery = tag ? `&tag=${encodeURIComponent(tag)}` : '';
    fetch(`${BASE_URL}/products?offset=${offset}&limit=${limit}${tagQuery}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(Array.isArray(data) ? data : []);
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, [offset, tag]);

  useEffect(() => {
    document.title = tag ? `Prints tagged ${tag}` : 'Prints';
  }, [tag]);

  const filterTags = (tagQuery) => {
    setOffset(0);
    setTag(tagQuery || '');
  };

  const page = Math.floor(offset / limit) + 1;

  return (
    <section className="catalog" aria-labelledby="catalog-heading">
      <h1 id="catalog-heading" className="visually-hidden">Print catalog</h1>
      <Search filter={filterTags}/>
      <div aria-live="polite">
        {loading && <div className="spinner" role="status" aria-label="Loading prints"></div>}
        {!loading && products.length === 0 && (
          <p className="empty">No prints match that tag.</p>
        )}
        {!loading && (
          <div className="grid">
            {products.map((product) => (
              <Card key={product._id} {...product} />
            ))}
          </div>
        )}
      </div>

      <div className="pager">
        <Button text="Previous" handleClick={() => setOffset(Math.max(0, offset - limit))} disabled={offset === 0} />
        <span className="page-label">Page {page}</span>
        <Button text="Next" handleClick={() => setOffset(offset + limit)} disabled={!loading && products.length < limit} />
      </div>
    </section>
  )
}

export default CardList;
