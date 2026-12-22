// src/components/Filter.jsx
import React from 'react';

export default function Filter({ categories, active, onSelect }) {
  const all = ['all', ...categories];
  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {all.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-4 py-1.5 text-xs uppercase tracking-wider border transition ${
            active === cat
              ? 'bg-neutral-900 text-white border-neutral-900'
              : 'bg-white text-neutral-700 border-neutral-300 hover:border-neutral-900'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}