import React from 'react';
import type { Metadata } from 'next';
import { companyInfo } from '@/data/siteData';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `Terms of Service for ${companyInfo.name}, Anand, Gujarat.`,
  alternates: {
    canonical: '/terms',
  },
};

export default function TermsPage() {
  return (
    <div className="py-16 px-4 max-w-4xl mx-auto">
      <h1 className="text-3xl md:text-4xl font-extrabold text-[var(--color-brand-navy)] mb-6">
        Terms of Service
      </h1>
      <div className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-xs space-y-6 text-slate-600 leading-relaxed">
        <p>
          Welcome to <strong>{companyInfo.name}</strong>. By accessing this website, you agree to the following general terms regarding our solar consultation and engineering services.
        </p>
        <div>
          <h2 className="text-xl font-bold text-[var(--color-brand-navy)] mb-2">Quotations &amp; Site Surveys</h2>
          <p>
            All solar capacity recommendations, generation estimates, and payback figures provided online are indicative. Final system pricing and specifications are issued in writing after a physical site survey and electrical load audit.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-bold text-[var(--color-brand-navy)] mb-2">Government Subsidies &amp; Approvals</h2>
          <p>
            Subsidy eligibility and disbursement timelines under PM Surya Ghar: Muft Bijli Yojana or state policies are subject to prevailing MNRE and DISCOM (MGVCL) rules at the time of application.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-bold text-[var(--color-brand-navy)] mb-2">Warranties</h2>
          <p>
            Component warranties (solar panels and inverters) are provided directly by the respective Tier-1 manufacturers as specified in your final project contract, alongside our workmanship and service support.
          </p>
        </div>
      </div>
    </div>
  );
}
