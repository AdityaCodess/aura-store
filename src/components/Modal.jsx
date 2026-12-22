// src/components/Modal.jsx
import React from 'react';
import { FiX } from 'react-icons/fi';

export default function Modal({ title, content, onClose }) {
  if (!title) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white max-w-lg w-full p-6 border border-neutral-200">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-neutral-900">{title}</h3>
          <button onClick={onClose} aria-label="Close modal">
            <FiX className="w-5 h-5" />
          </button>
        </div>
        <p className="text-sm text-neutral-600 leading-relaxed">{content}</p>
      </div>
    </div>
  );
}