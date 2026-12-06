import { useState, useEffect } from 'react';
import Card from './Card';
import Button from './Button';
import Search from './Search';
import { BASE_URL } from '../config';

const CardList = () => {
  const limit = 10;

  const [offset, setOffset] = useState(0);
  const [tag, setTag] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      setLoading(true);
      setError('');

      const params = new URLSearchParams({
        offset: String(offset),
        limit: String(limit)
      });

      if (tag) {
        params.set('tag', tag);
      }

      try {
        const response = await fetch(
          `${BASE_URL}/products?${params}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`Unable to load products (${response.status})`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error('The API did not return a product list.');
        }

        setProducts(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
          setProducts([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, [offset, tag]);

  function filterTags(searchTerm) {
    setTag(searchTerm.trim().toLowerCase());
    setOffset(0);
  }

  function handlePageChange(direction) {
    if (loading) return;
    if (direction === -1 && offset === 0) return;
    if (direction === 1 && products.length < limit) return;

    setOffset((current) => Math.max(0, current + direction * limit));
  }

  return (
    <main className="cf pa2">
      <Search handleSearch={filterTags} />

      {loading ? (
        <p role="status">Loading products...</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="mt2 mb2 cf">
          {products.map((product) => (
            <Card
              key={product._id ?? product.id}
              {...product}
            />
          ))}
        </div>
      )}

      <div className="flex items-center justify-center pa4">
        <Button
          text="Previous"
          handleClick={() => handlePageChange(-1)}
        />
        <Button
          text="Next"
          handleClick={() => handlePageChange(1)}
        />
      </div>
    </main>
  );
};

export default CardList;