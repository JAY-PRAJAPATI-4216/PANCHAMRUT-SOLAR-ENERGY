import React from 'react';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
}

export default function PageBanner({ eyebrow, title, description }: PageBannerProps) {
  return (
    <section className="bg-[var(--color-brand-navy)] text-white py-14 lg:py-20 border-b border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-sky-300 mb-3">
          {eyebrow}
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
          {title}
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
          {description}
        </p>
      </div>
    </section>
  );
}
