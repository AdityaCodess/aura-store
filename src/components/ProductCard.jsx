import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiHeart, FiStar } from 'react-icons/fi';
import { addCart } from '../redux/cart';
import { toggleWish } from '../redux/wishlist';
import { fmt } from '../utils/price';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const inCart = useSelector((s) => s.cart.items.some((i) => i.id === product.id));
  const inWish = useSelector((s) => s.wishlist.items.some((i) => i.id === product.id));

  return (
    <div className="group border border-neutral-200 bg-white flex flex-col justify-between p-4 hover:border-neutral-400 transition">
      <div className="relative">
        <button
          onClick={() => dispatch(toggleWish(product))}
          aria-label="Toggle wishlist"
          className="absolute top-1 right-1 z-10 p-1.5 rounded-full bg-white/90 hover:bg-neutral-100"
        >
          <FiHeart
            className={`w-4 h-4 ${inWish ? 'fill-neutral-900 text-neutral-900' : 'text-neutral-500'}`}
          />
        </button>

        <Link to={`/product/${product.id}`} className="block aspect-square p-4 overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
          />
        </Link>
      </div>

      <div className="mt-4 flex flex-col flex-1">
        <span className="text-[11px] uppercase tracking-wider text-neutral-500">
          {product.category}
        </span>
        <Link
          to={`/product/${product.id}`}
          className="text-sm font-medium text-neutral-900 line-clamp-2 mt-1 hover:underline"
        >
          {product.title}
        </Link>

        <div className="flex items-center gap-1 mt-2 text-xs text-neutral-600">
          <FiStar className="w-3.5 h-3.5 fill-neutral-900 text-neutral-900" />
          <span>{product.rating?.rate ?? 4.5}</span>
          <span className="text-neutral-400">({product.rating?.count ?? 0})</span>
        </div>

        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-sm font-semibold text-neutral-900">{fmt(product.price)}</span>
          <span className="text-xs text-neutral-400 line-through">{fmt(product.price * 1.2)}</span>
        </div>

        <button
          onClick={() => (inCart ? navigate('/cart') : dispatch(addCart(product)))}
          className={`mt-4 w-full py-2 text-xs font-medium uppercase tracking-wider transition ${
            inCart
              ? 'border border-neutral-900 text-neutral-900 hover:bg-neutral-100'
              : 'bg-neutral-900 text-white hover:bg-neutral-800'
          }`}
        >
          {inCart ? 'Go to Cart' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}