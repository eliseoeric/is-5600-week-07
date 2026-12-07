import { useEffect, useState } from 'react';
import { BASE_URL } from '../config';
import Card from './Card';
import Button from './Button';
import Search from './Search';

export default function CardList() {
  const limit = 10;
  const [offset, setOffset] = useState(0);
  const [tag, setTag] = useState('');
  const [products, setProducts] = useState([]);
  const [hasNext, setHasNext] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      setLoading(true);
      setError('');

      try {
        const query = new URLSearchParams({
          offset: String(offset),
          limit: String(limit + 1),
        });

        if (tag) query.set('tag', tag);

        const response = await fetch(`${BASE_URL}/products?${query}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Could not load products (${response.status}).`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error('The API returned an unexpected product list.');
        }

        if (!controller.signal.aborted) {
          setProducts(data.slice(0, limit));
          setHasNext(data.length > limit);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
          setProducts([]);
          setHasNext(false);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchProducts();
    return () => controller.abort();
  }, [offset, tag]);

  function filterTags(value) {
    setTag(value.trim());
    setOffset(0);
  }

  function handlePagination(direction) {
    setOffset((current) => Math.max(0, current + direction * limit));
  }

  return (
    <main className="cf pa3">
      <Search filter={filterTags} />

      {loading && <p role="status">Loading products…</p>}
      {error && <p role="alert" className="dark-red">{error}</p>}

      {!loading && !error && (
        <>
          <p role="status">
            {products.length
              ? `Showing ${offset + 1}–${offset + products.length}`
              : 'No products found.'}
          </p>
          <div className="cf">
            {products.map((product) => (
              <Card key={product._id} {...product} />
            ))}
          </div>
        </>
      )}

      <div className="flex justify-center pv4">
        <Button
          text="Previous"
          handleClick={() => handlePagination(-1)}
          disabled={loading || offset === 0}
        />
        <Button
          text="Next"
          handleClick={() => handlePagination(1)}
          disabled={loading || !!error || !hasNext}
        />
      </div>
    </main>
  );
}
