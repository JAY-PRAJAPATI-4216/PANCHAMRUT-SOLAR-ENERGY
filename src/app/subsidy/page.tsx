import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { CheckCircle2, FileText, ArrowRight, Info } from 'lucide-react';
import PageBanner from '@/components/PageBanner';
import Breadcrumbs from '@/components/Breadcrumbs';
import { subsidyTiers, companyInfo } from '@/data/siteData';
import WhatsAppButton from '@/components/WhatsAppButton';

export const metadata: Metadata = {
  title: 'PM Surya Ghar Solar Subsidy in Anand, Gujarat',
  description:
    'Check residential rooftop solar subsidy tiers up to ₹78,000 under PM Surya Ghar: Muft Bijli Yojana, required documents, and MGVCL net-metering support in Anand, Gujarat.',
  alternates: {
    canonical: '/subsidy',
  },
  openGraph: {
    title: `PM Surya Ghar Solar Subsidy | ${companyInfo.name}`,
    description:
      'Residential rooftop solar subsidy up to ₹78,000 with complete portal registration and MGVCL net-metering in Anand, Gujarat.',
    url: '/subsidy',
  },
};

export default function SubsidyPage() {
  return (
    <div className="bg-slate-50/50">
      <PageBanner
        eyebrow="PM Surya Ghar: Muft Bijli Yojana"
        title="Government Rooftop Solar Subsidy"
        description="Eligible residential homeowners in Anand and across Gujarat can receive direct government financial assistance for installing grid-connected rooftop solar systems."
      />

      {/* Subsidy Tiers */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Government Subsidy' }]} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {subsidyTiers.map((tier, idx) => (
              <div
                key={idx}
                className={`bg-white rounded-2xl p-8 border transition-all ${
                  idx === 1
                    ? 'border-[var(--color-brand-sky)] shadow-lg ring-1 ring-[var(--color-brand-sky)]/30'
                    : 'border-slate-200/80 shadow-xs'
                }`}
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-brand-sky)] mb-2">
                  {tier.capacity}
                </div>
                <div className="text-3xl font-extrabold text-[var(--color-brand-navy)] mb-1">
                  {tier.maxAmount}
                </div>
                <div className="text-sm text-slate-500 mb-6">{tier.subsidy}</div>

                <div className="space-y-3 pt-4 border-t border-slate-100 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Ideal Monthly Bill</span>
                    <span className="font-semibold text-[var(--color-brand-navy)]">{tier.idealBill}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Approx. Roof Area</span>
                    <span className="font-semibold text-[var(--color-brand-navy)]">{tier.roofArea}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-sky-50/80 border border-sky-200/80 rounded-2xl p-6 flex items-start gap-4 mb-16">
            <Info className="h-6 w-6 text-sky-700 shrink-0 mt-0.5" />
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong>Note:</strong> Central Financial Assistance (CFA) / subsidy amounts and eligibility criteria are governed by current MNRE and Gujarat DISCOM (MGVCL) guidelines. Our team verifies your exact eligibility before installation.
            </p>
          </div>

          {/* Documents & How We Help */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="flex items-center gap-3 mb-6">
                <FileText className="h-6 w-6 text-[var(--color-brand-navy)]" />
                <h2 className="text-2xl font-bold text-[var(--color-brand-navy)]">Documents Required</h2>
              </div>
              <ul className="space-y-3.5 text-slate-700">
                {[
                  'Latest Electricity Bill (with consumer number)',
                  'Aadhaar Card & PAN Card of the property owner',
                  'Property Ownership Proof (Index-2 / Municipal Tax Bill)',
                  'Cancelled Cheque / Bank Passbook copy for DBT subsidy',
                  'Passport-size photograph & active mobile number',
                ].map((doc, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[var(--color-brand-sky)] shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[var(--color-brand-navy)] text-white p-8 rounded-2xl flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-4 text-[var(--color-brand-sky)]">
                  Hassle-Free End-to-End Filing
                </h2>
                <p className="text-slate-300 leading-relaxed mb-6">
                  You don&apos;t have to navigate government portals or DISCOM paperwork alone. Panchamrut Solar Energy handles:
                </p>
                <ul className="space-y-3 text-sm text-slate-200 mb-8">
                  <li>&bull; National Portal registration &amp; feasibility approval</li>
                  <li>&bull; MGVCL bidirectional net-meter application &amp; testing</li>
                  <li>&bull; Commissioning report upload &amp; subsidy release tracking</li>
                </ul>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-[var(--color-brand-sky)] hover:brightness-95 transition-all"
                >
                  Check My Eligibility <ArrowRight className="h-4 w-4" />
                </Link>
                <WhatsAppButton
                  variant="outline"
                  className="!text-white !border-slate-600 hover:!bg-slate-800"
                  message="Hello Panchamrut Solar Energy, I would like to check my eligibility for the Government Solar Subsidy."
                >
                  WhatsApp Us
                </WhatsAppButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
