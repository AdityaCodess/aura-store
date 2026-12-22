import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from './Modal';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [modal, setModal] = useState(null);

  const onSub = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setMsg('Please enter a valid email address.');
      return;
    }
    setMsg('Subscribed to Aura updates.');
    setEmail('');
  };

  return (
    <footer className="bg-neutral-50 border-t border-neutral-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
        <div>
          <h4 className="font-bold tracking-[0.2em] text-neutral-900 mb-3">AURA</h4>
          <p className="text-neutral-600 text-xs leading-relaxed">
            Clean everyday goods curated for durability and simple living.
          </p>
          <p className="text-neutral-600 text-xs mt-3">+91-98*******6 · support@aura.store</p>
        </div>

        <div>
          <h4 className="font-semibold text-neutral-900 mb-3">Quick Links</h4>
          <ul className="space-y-2 text-xs text-neutral-600">
            <li><Link to="/" className="hover:text-black">Shop</Link></li>
            <li><Link to="/cart" className="hover:text-black">Cart</Link></li>
            <li><Link to="/wishlist" className="hover:text-black">Wishlist</Link></li>
            <li><Link to="/login" className="hover:text-black">Login</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-neutral-900 mb-3">Legal</h4>
          <ul className="space-y-2 text-xs text-neutral-600">
            <li>
              <button
                onClick={() =>
                  setModal({
                    title: 'Privacy Policy',
                    content:
                      'Aura stores cart and wishlist selections locally in your browser using localStorage.',
                  })
                }
                className="hover:text-black"
              >
                Privacy Policy
              </button>
            </li>
            <li>
              <button
                onClick={() =>
                  setModal({
                    title: 'Terms & Conditions',
                    content:
                      'All prices and inventory are fetched dynamically from the Fake Store API.',
                  })
                }
                className="hover:text-black"
              >
                Terms & Conditions
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-neutral-900 mb-3">Newsletter</h4>
          <form onSubmit={onSub} className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              className="border border-neutral-300 px-3 py-2 text-xs flex-1 bg-white focus:outline-none focus:border-neutral-900"
            />
            <button type="submit" className="bg-neutral-900 text-white px-4 py-2 text-xs">
              Join
            </button>
          </form>
          {msg && <p className="text-xs text-neutral-600 mt-2">{msg}</p>}
        </div>
      </div>

      <Modal title={modal?.title} content={modal?.content} onClose={() => setModal(null)} />
    </footer>
  );
}