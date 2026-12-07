import React, { useEffect, useState } from 'react';
import { BASE_URL } from '../config';
import Card from './Card';
import Button from './Button';
import Search from './Search';

const pageSize = 10;

export default function CardList() {
  const [products, setProducts] = useState([]);
  const [offset, setOffset] = useState(0);
  const [tag, setTag] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      // One extra product tells us whether to show the Next button.
      const params = new URLSearchParams({ offset, limit: pageSize + 1 });
      if (tag) params.set('tag', tag);

      setProducts([]);
      setMessage('Loading products...');

      try {
        const response = await fetch(`${BASE_URL}/products?${params}`, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Could not load products (HTTP ${response.status}).`);
        }

        const items = await response.json();
        setProducts(items);
        setMessage(items.length ? '' : 'No products found.');
      } catch (error) {
        if (!controller.signal.aborted) setMessage(error.message);
      }
    }

    fetchProducts();
    return () => controller.abort();
  }, [offset, tag]);

  function filterTags(value) {
    setTag(value.trim());
    setOffset(0);
  }

  function changePage(event, nextOffset) {
    event.preventDefault();
    setOffset(nextOffset);
  }

  return (
    <div className="cf pa2">
      <Search filter={filterTags} />
      {message && <p role="status">{message}</p>}

      <div className="cf mt2 mb2">
        {products.slice(0, pageSize).map(product => (
          <Card key={product._id} {...product} />
        ))}
      </div>

      <div className="flex items-center justify-center pa4">
        {offset > 0 && (
          <Button text="Previous" handleClick={e => changePage(e, offset - pageSize)} />
        )}
        {products.length > pageSize && (
          <Button text="Next" handleClick={e => changePage(e, offset + pageSize)} />
        )}
      </div>
    </div>
  );
}