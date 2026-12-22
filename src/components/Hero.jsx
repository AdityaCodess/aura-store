import React, { useState, useEffect } from 'react';

const SLIDES = [
  {
    title: 'Everyday Essentials, Refined',
    subtitle: 'Clean silhouettes and durable objects built for daily use.',
    cta: 'Shop Collection',
    bg: 'bg-neutral-100',
  },
  {
    title: 'Seasonal Clearance',
    subtitle: 'Up to 30% off select electronics, apparel, and jewelry.',
    cta: 'Explore Deals',
    bg: 'bg-stone-100',
  },
];

export default function Hero() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  const slide = SLIDES[idx];

  return (
    <section className={`${slide.bg} border-b border-neutral-200 transition-colors duration-500`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28 flex flex-col items-start">
        <span className="text-xs uppercase tracking-[0.2em] text-neutral-500 mb-3">
          Aura Fest 2026
        </span>
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-900 max-w-xl">
          {slide.title}
        </h1>
        <p className="mt-4 text-neutral-600 max-w-md text-sm sm:text-base">{slide.subtitle}</p>
        <a
          href="#catalog"
          className="mt-8 inline-block bg-neutral-900 text-white px-6 py-3 text-sm font-medium hover:bg-neutral-800 transition"
        >
          {slide.cta}
        </a>

        <div className="flex gap-2 mt-10">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1 w-8 transition ${i === idx ? 'bg-neutral-900' : 'bg-neutral-300'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}