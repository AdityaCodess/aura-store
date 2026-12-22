import React, { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';

const FAQS = [
  {
    q: 'How long does shipping take?',
    a: 'Standard shipping takes 3–5 business days. Orders over ₹4,000 qualify for free delivery.',
  },
  {
    q: 'What is your return policy?',
    a: 'Unused items can be returned within 30 days of delivery for a full refund.',
  },
  {
    q: 'How can I contact customer support?',
    a: 'You can reach our customer support team via email at support@aura.com or by phone at +91-98*******6.',
  },
];

export default function Faq() {
  const [open, setOpen] = useState(null);

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <h2 className="text-xl font-semibold text-neutral-900 mb-6">Frequently Asked Questions</h2>
      <div className="divide-y divide-neutral-200 border-y border-neutral-200">
        {FAQS.map((item, i) => (
          <div key={item.q}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full py-4 flex items-center justify-between text-left text-sm font-medium text-neutral-900"
            >
              <span>{item.q}</span>
              <FiChevronDown
                className={`w-4 h-4 transition-transform ${open === i ? 'rotate-180' : ''}`}
              />
            </button>
            {open === i && <p className="pb-4 text-sm text-neutral-600">{item.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}