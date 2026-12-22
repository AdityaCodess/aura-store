import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiX } from 'react-icons/fi';
import { removeWish } from '../redux/wishlist';
import { addCart } from '../redux/cart';
import { fmt } from '../utils/price';

export default function Wishlist() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.wishlist.items);

  if (items.length === 0) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-neutral-900">Your wishlist is empty</h1>
        <Link
          to="/"
          className="inline-block mt-6 bg-neutral-900 text-white px-6 py-3 text-xs uppercase tracking-wider"
        >
          Browse Products
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-2xl font-semibold text-neutral-900 mb-8">Wishlist</h1>
      <div className="divide-y divide-neutral-200 border-y border-neutral-200">
        {items.map((item) => (
          <div key={item.id} className="py-5 flex items-center gap-4">
            <img src={item.image} alt={item.title} className="w-16 h-16 object-contain" />
            <div className="flex-1 min-w-0">
              <Link
                to={`/product/${item.id}`}
                className="text-sm font-medium text-neutral-900 line-clamp-1"
              >
                {item.title}
              </Link>
              <p className="text-xs text-neutral-500 mt-1">{fmt(item.price)}</p>
            </div>
            <button
              onClick={() => dispatch(addCart(item))}
              className="border border-neutral-900 px-4 py-2 text-xs uppercase tracking-wider hover:bg-neutral-900 hover:text-white transition"
            >
              Add to Cart
            </button>
            <button
              onClick={() => dispatch(removeWish(item.id))}
              aria-label="Remove from wishlist"
              className="text-neutral-400 hover:text-neutral-900"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}