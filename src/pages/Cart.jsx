import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiTrash2 } from 'react-icons/fi';
import { removeCart, setQty } from '../redux/cart';
import { toInr, fmt } from '../utils/price';

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.cart.items);
  const subtotalInr = items.reduce((sum, i) => sum + toInr(i.price) * i.qty, 0);
  const shipping = subtotalInr >= 4000 ? 0 : 199;
  const total = subtotalInr + shipping;

  if (items.length === 0) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-neutral-900">Your cart is empty</h1>
        <Link
          to="/"
          className="inline-block mt-6 bg-neutral-900 text-white px-6 py-3 text-xs uppercase tracking-wider"
        >
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-2xl font-semibold text-neutral-900 mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 divide-y divide-neutral-200 border-y border-neutral-200">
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
              <input
                type="number"
                min="1"
                value={item.qty}
                onChange={(e) => dispatch(setQty(item.id, Number(e.target.value)))}
                className="w-14 border border-neutral-300 px-2 py-1 text-xs text-center"
              />
              <span className="text-sm font-medium w-24 text-right">
                ₹{(toInr(item.price) * item.qty).toLocaleString('en-IN')}
              </span>
              <button
                onClick={() => dispatch(removeCart(item.id))}
                aria-label="Remove item"
                className="text-neutral-400 hover:text-neutral-900"
              >
                <FiTrash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="border border-neutral-200 p-6 h-fit bg-neutral-50">
          <h2 className="text-sm font-semibold uppercase tracking-wider mb-4">Order Summary</h2>
          <div className="flex justify-between text-sm text-neutral-600 mb-2">
            <span>Subtotal</span>
            <span>₹{subtotalInr.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between text-sm text-neutral-600 mb-4">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
          </div>
          <div className="border-t border-neutral-200 pt-4 flex justify-between font-semibold text-neutral-900">
            <span>Total</span>
            <span>₹{total.toLocaleString('en-IN')}</span>
          </div>
          <button className="w-full mt-6 bg-neutral-900 text-white py-3 text-xs uppercase tracking-wider hover:bg-neutral-800">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </main>
  );
}