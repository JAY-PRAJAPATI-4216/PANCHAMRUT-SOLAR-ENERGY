import React from 'react';
import Link from 'next/link';
import { Phone, ArrowRight } from 'lucide-react';

export default function MobileStickyBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 shadow-[0_-4px_20px_rgba(11,30,51,0.08)]">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href="tel:+917016103662"
          className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold text-[var(--color-brand-navy)] bg-slate-100 hover:bg-slate-200 transition-colors"
        >
          <Phone className="h-4 w-4 text-[var(--color-brand-sky)]" /> Call Now
        </a>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-[var(--color-brand-sky)] hover:bg-sky-600 transition-colors"
        >
          Free Quote <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
