// src/pages/Home.jsx
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, fetchCategories } from '../redux/products';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Filter from '../components/Filter';
import ProductCard from '../components/ProductCard';
import Faq from '../components/Faq';

export default function Home() {
  const [cat, setCat] = useState('all');
  const dispatch = useDispatch();
  const { items, categories, search, loading, error } = useSelector((s) => s.products);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchProducts(cat));
  }, [dispatch, cat]);

  const list = items.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <main>
      <Hero />
      <Features />

      <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-2xl font-semibold">Catalog</h2>
          <p className="text-xs text-neutral-500">{list.length} products</p>
        </div>

        <Filter categories={categories} active={cat} onSelect={setCat} />

        {loading && <p className="text-sm text-neutral-500 py-12">Loading...</p>}
        {error && <p className="text-sm text-red-600 py-12">{error}</p>}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {list.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <Faq />
    </main>
  );
}