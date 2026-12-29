import React from 'react';
import { Quote } from 'lucide-react';
import { testimonialsData } from '@/data/siteData';

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-brand-sky)] block mb-2">
              Client Stories
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-brand-navy)]">
              Trusted Across Anand &amp; Gujarat
            </h2>
          </div>
          <p className="text-sm text-slate-500 max-w-md">
            Real feedback from homeowners, industrialists, and institutions powered by Panchamrut Solar Energy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {testimonialsData.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#F4F8FB] border border-slate-200/80 rounded-2xl p-7 flex flex-col justify-between hover:bg-white hover:shadow-lg transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <Quote className="h-6 w-6 text-[var(--color-brand-sky)]" />
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white text-[var(--color-brand-sky)] border border-sky-200/80">
                    {item.saving}
                  </span>
                </div>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="pt-4 border-t border-slate-200/80">
                <div className="font-bold text-[var(--color-brand-navy)] text-sm">{item.name}</div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {item.system} &bull; {item.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
