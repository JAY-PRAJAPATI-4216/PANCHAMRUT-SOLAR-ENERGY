import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Sun } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-20 bg-[#F4F8FB]">
      <div className="max-w-md w-full text-center space-y-6 bg-white p-10 rounded-3xl border border-slate-200/80 shadow-sm">
        <div className="w-14 h-14 rounded-2xl bg-[var(--color-brand-navy)] flex items-center justify-center mx-auto">
          <Sun className="h-7 w-7 text-[var(--color-brand-sky)]" />
        </div>
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-brand-sky)]">
            404 Error
          </span>
          <h1 className="text-3xl font-extrabold text-[var(--color-brand-navy)] mt-1">
            Page Not Found
          </h1>
          <p className="text-slate-600 text-sm mt-3 leading-relaxed">
            The page you are looking for may have moved or does not exist. Let&apos;s get you back to clean solar solutions.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-white bg-[var(--color-brand-navy)] hover:bg-sky-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
      </div>
    </div>
  );
}
