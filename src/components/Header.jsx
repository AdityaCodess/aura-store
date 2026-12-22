import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiSearch, FiHeart, FiShoppingBag, FiUser, FiBell, FiX } from 'react-icons/fi';
import { setSearch } from '../redux/products';

export default function Header() {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartCount = useSelector((s) => s.cart.items.reduce((sum, i) => sum + i.qty, 0));
  const wishCount = useSelector((s) => s.wishlist.items.length);
  const search = useSelector((s) => s.products.search);

  const onType = (e) => {
    dispatch(setSearch(e.target.value));
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="text-xl font-bold tracking-[0.2em] text-neutral-900">
          AURA
        </Link>

        <div className="flex items-center gap-4 sm:gap-5 text-neutral-700">
          {open ? (
            <div className="flex items-center border-b border-neutral-900 pb-0.5">
              <input
                type="text"
                autoFocus
                value={search}
                onChange={onType}
                placeholder="Search..."
                className="text-sm w-32 sm:w-48 focus:outline-none bg-transparent"
              />
              <button
                onClick={() => {
                  setOpen(false);
                  dispatch(setSearch(''));
                }}
                aria-label="Close search"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button onClick={() => setOpen(true)} aria-label="Open search">
              <FiSearch className="w-5 h-5 hover:text-black transition" />
            </button>
          )}

          <button aria-label="Notifications" className="hidden sm:block">
            <FiBell className="w-5 h-5 hover:text-black transition" />
          </button>

          <Link to="/wishlist" className="relative" aria-label="Wishlist">
            <FiHeart className="w-5 h-5 hover:text-black transition" />
            {wishCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-neutral-900 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {wishCount}
              </span>
            )}
          </Link>

          <Link to="/cart" className="relative" aria-label="Cart">
            <FiShoppingBag className="w-5 h-5 hover:text-black transition" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-neutral-900 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          <Link to="/login" className="flex items-center gap-1 text-sm font-medium hover:text-black">
            <FiUser className="w-5 h-5" />
            <span className="hidden sm:inline">Login</span>
          </Link>
        </div>
      </div>
    </header>
  );
}