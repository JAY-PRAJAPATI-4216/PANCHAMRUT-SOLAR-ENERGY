import React from 'react';
import type { Metadata } from 'next';
import { companyInfo } from '@/data/siteData';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy Policy for ${companyInfo.name}, Anand, Gujarat.`,
  alternates: {
    canonical: '/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-16 px-4 max-w-4xl mx-auto">
      <h1 className="text-3xl md:text-4xl font-extrabold text-[var(--color-brand-navy)] mb-6">
        Privacy Policy
      </h1>
      <div className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-xs space-y-6 text-slate-600 leading-relaxed">
        <p>
          <strong>{companyInfo.name}</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) respects your privacy and is committed to protecting the personal information you share with us when requesting solar quotations or site assessments.
        </p>
        <div>
          <h2 className="text-xl font-bold text-[var(--color-brand-navy)] mb-2">Information We Collect</h2>
          <p>
            When you submit our quote form or contact us via WhatsApp, phone, or email, we may collect your name, mobile number, property type, electricity bill estimate, and location in order to prepare an accurate solar proposal.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-bold text-[var(--color-brand-navy)] mb-2">How We Use Your Information</h2>
          <p>
            Your details are used strictly to communicate with you regarding solar engineering proposals, site surveys, DISCOM net-metering, and government subsidy assistance. We never sell or rent your personal contact details to third parties.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-bold text-[var(--color-brand-navy)] mb-2">Contact Us</h2>
          <p>
            For any privacy-related questions, reach us at{' '}
            <a href={`mailto:${companyInfo.email}`} className="text-[var(--color-brand-navy)] font-semibold underline">
              {companyInfo.email}
            </a>{' '}
            or call {companyInfo.phonePrimary}.
          </p>
        </div>
      </div>
    </div>
  );
}
