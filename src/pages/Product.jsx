import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiStar, FiHeart } from 'react-icons/fi';
import { fetchProduct } from '../redux/products';
import { addCart } from '../redux/cart';
import { toggleWish } from '../redux/wishlist';
import { fmt } from '../utils/price';

export default function Product() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);

  const { current: p, loading } = useSelector((s) => s.products);
  const inCart = useSelector((s) => s.cart.items.some((i) => i.id === Number(id)));
  const inWish = useSelector((s) => s.wishlist.items.some((i) => i.id === Number(id)));

  useEffect(() => {
    dispatch(fetchProduct(id));
  }, [dispatch, id]);

  if (loading || !p) {
    return <div className="max-w-7xl mx-auto px-4 py-20 text-sm text-neutral-500">Loading...</div>;
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="border border-neutral-200 bg-white p-10 flex items-center justify-center aspect-square">
          <img src={p.image} alt={p.title} className="max-h-full object-contain" />
        </div>

        <div className="flex flex-col">
          <span className="text-xs uppercase tracking-wider text-neutral-500">{p.category}</span>
          <h1 className="text-2xl sm:text-3xl font-semibold text-neutral-900 mt-2">{p.title}</h1>

          <div className="flex items-center gap-2 mt-3 text-sm text-neutral-700">
            <FiStar className="w-4 h-4 fill-neutral-900 text-neutral-900" />
            <span>{p.rating?.rate}</span>
            <span className="text-neutral-400">({p.rating?.count} reviews)</span>
          </div>

          <p className="text-2xl font-semibold text-neutral-900 mt-5">{fmt(p.price)}</p>
          <p className="text-sm text-neutral-600 leading-relaxed mt-6">{p.description}</p>

          <div className="mt-6 flex items-center gap-3">
            <label htmlFor="qty" className="text-xs uppercase tracking-wider text-neutral-600">
              Qty
            </label>
            <input
              id="qty"
              type="number"
              min="1"
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
              className="w-16 border border-neutral-300 px-2 py-1.5 text-sm text-center"
            />
          </div>

          <div className="mt-8 flex gap-3">
            <button
              onClick={() => (inCart ? navigate('/cart') : dispatch(addCart(p, qty)))}
              className="flex-1 bg-neutral-900 text-white py-3 text-xs font-medium uppercase tracking-wider hover:bg-neutral-800 transition"
            >
              {inCart ? 'Go to Cart' : 'Add to Cart'}
            </button>
            <button
              onClick={() => dispatch(toggleWish(p))}
              aria-label="Toggle wishlist"
              className="px-4 border border-neutral-300 hover:border-neutral-900 transition"
            >
              <FiHeart className={`w-5 h-5 ${inWish ? 'fill-neutral-900' : ''}`} />
            </button>
          </div>

          <ul className="mt-8 border-t border-neutral-200 pt-6 space-y-2 text-xs text-neutral-600">
            <li>• Delivery by 3–5 business days</li>
            <li>• Free shipping on orders over ₹4,000</li>
            <li>• Payment options: UPI, Card, Net Banking, COD</li>
          </ul>
        </div>
      </div>
    </main>
  );
}