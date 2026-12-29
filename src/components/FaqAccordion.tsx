"use client";

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How long does a residential or commercial solar installation take?',
    a: 'Physical installation for a typical residential rooftop (3 kW – 10 kW) takes 2 to 3 days. Complete MGVCL net-metering and inspection usually completes within 2 to 4 weeks depending on DISCOM scheduling.',
  },
  {
    q: 'Will drilling into my terrace cause water leakage during monsoon?',
    a: 'No. For RCC terraces we use chemical anchoring with waterproof epoxy sealing, or elevated hot-dip galvanized structures. For industrial metal sheds, we use non-penetrating standing-seam clamps with zero roof drilling.',
  },
  {
    q: 'How does the PM Surya Ghar subsidy work?',
    a: 'Residential consumers receive ₹30,000/kW up to 2 kW and ₹18,000 for the 3rd kW (capped at ₹78,000 for 3 kW and above). Once net-metering is commissioned, the subsidy is credited directly to your bank account via DBT.',
  },
  {
    q: 'What maintenance is required after installation?',
    a: 'Solar systems have no moving parts and require minimal upkeep—primarily periodic water cleaning of panels to remove dust and checking inverter generation on the mobile app. We also provide up to 5 years of local service support.',
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-[#F4F8FB]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-brand-sky)] block mb-2">
            Common Questions
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-brand-navy)]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden transition-shadow hover:shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-[var(--color-brand-navy)] text-base sm:text-lg">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-[var(--color-brand-sky)] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
