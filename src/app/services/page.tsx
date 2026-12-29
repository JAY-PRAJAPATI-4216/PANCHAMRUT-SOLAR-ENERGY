import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import PageBanner from '@/components/PageBanner';
import Breadcrumbs from '@/components/Breadcrumbs';
import { servicesData, companyInfo } from '@/data/siteData';

export const metadata: Metadata = {
  title: 'Rooftop Solar Services in Anand, Gujarat',
  description:
    'Explore residential, commercial, industrial, and institutional rooftop solar EPC services by Panchamrut Solar Energy in Anand, Gujarat.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: `Rooftop Solar Services | ${companyInfo.name}`,
    description:
      'Residential, commercial, industrial, and hospital rooftop solar solutions in Anand and Central Gujarat.',
    url: '/services',
  },
};

export default function Services() {
  return (
    <div className="bg-slate-50/50">
      <PageBanner
        eyebrow="End-to-End Solar EPC"
        title="Our Solar Services"
        description="Tailored rooftop solar engineering for every sector—backed by Tier-1 components, clean execution, and full regulatory support."
      />
      <div className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesData.map((service) => (
            <div
              key={service.slug}
              id={service.slug}
              className="group bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative h-56 w-full bg-slate-200 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-[var(--color-brand-navy)] shadow-xs">
                    {service.capacityRange}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[var(--color-brand-navy)]/90 text-[var(--color-brand-sky)]">
                    Payback: {service.paybackPeriod}
                  </span>
                </div>
              </div>

              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-[var(--color-brand-navy)] mb-2">
                    {service.title}
                  </h2>
                  <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2.5 mb-8">
                    {service.highlights.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-[var(--color-brand-sky)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-xl font-semibold text-[var(--color-brand-navy)] bg-slate-100 hover:bg-[var(--color-brand-sky)] hover:text-white transition-colors"
                >
                  Explore {service.shortTitle} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}
