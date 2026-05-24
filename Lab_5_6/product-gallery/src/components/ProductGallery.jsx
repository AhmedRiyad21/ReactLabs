import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setProducts } from '../store/productsSlice';
import ProductCard from './ProductCard';

export default function ProductGallery() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);
  const hasLoaded = useSelector((state) => state.products.hasLoaded);
  
  const [loading, setLoading] = useState(!hasLoaded);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const currentCategory = searchParams.get('category');

  useEffect(() => {
    if (hasLoaded) return;

    const fetchProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) throw new Error("Failed to load products");
        const data = await response.json();
        const dataWithStock = data.map(p => ({
          ...p,
          stock: p.rating && p.rating.count ? p.rating.count : 5
        }));
        dispatch(setProducts(dataWithStock));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [hasLoaded, dispatch]);

  const filtered = currentCategory
    ? products.filter(p => p.category.toLowerCase() === currentCategory.toLowerCase())
    : products;

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-20">
      <span className="loading loading-infinity loading-lg text-primary"></span>
    </div>
  );

  if (error) return <div className="alert alert-error max-w-lg mx-auto">{error}</div>;

  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-secondary uppercase tracking-wider">
          {currentCategory ? `Currently Browsing: ${currentCategory}` : "All Products"}
        </h2>
        <div className="divider w-48 mx-auto divider-secondary"></div>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-10">
        <button onClick={() => setSearchParams({})} className={`btn btn-sm ${!currentCategory ? 'btn-primary' : 'btn-outline'}`}>All</button>
        <button onClick={() => setSearchParams({ category: 'electronics' })} className={`btn btn-sm ${currentCategory === 'electronics' ? 'btn-primary' : 'btn-outline'}`}>Electronics</button>
        <button onClick={() => setSearchParams({ category: 'jewelery' })} className={`btn btn-sm ${currentCategory === 'jewelery' ? 'btn-primary' : 'btn-outline'}`}>Jewelry</button>
        <button onClick={() => setSearchParams({ category: "men's clothing" })} className={`btn btn-sm ${currentCategory === "men's clothing" ? 'btn-primary' : 'btn-outline'}`}>Men's Clothing</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}