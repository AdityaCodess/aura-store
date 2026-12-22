import React from 'react';
import { FiTruck, FiRotateCcw, FiHeadphones, FiTag } from 'react-icons/fi';

const ITEMS = [
  { icon: FiTruck, title: 'Free Shipping', desc: 'Orders ₹4,000 or more' },
  { icon: FiRotateCcw, title: 'Free Returns', desc: 'Within 30 days' },
  { icon: FiTag, title: '20% Off 1 Item', desc: 'When you sign up' },
  { icon: FiHeadphones, title: '24/7 Support', desc: 'Real human assistance' },
];

export default function Features() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 border-b border-neutral-200">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {ITEMS.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex items-start gap-3">
            <Icon className="w-5 h-5 text-neutral-800 mt-0.5 shrink-0" />
            <div>
              <h3 className="text-sm font-semibold text-neutral-900">{title}</h3>
              <p className="text-xs text-neutral-500 mt-0.5">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}