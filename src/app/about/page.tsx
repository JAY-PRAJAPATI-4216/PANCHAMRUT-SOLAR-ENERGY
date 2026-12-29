import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { CheckCircle2, ArrowRight, MapPin, Award, Users } from 'lucide-react';
import PageBanner from '@/components/PageBanner';
import Breadcrumbs from '@/components/Breadcrumbs';
import { companyInfo } from '@/data/siteData';

export const metadata: Metadata = {
  title: 'About Us | GEDA Registered Solar EPC in Anand',
  description:
    'Learn about Panchamrut Solar Energy — a GEDA registered rooftop solar EPC company in Anand, Gujarat serving residential, commercial, industrial, and institutional clients since 2019.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: `About Us | ${companyInfo.name}`,
    description:
      'GEDA registered rooftop solar EPC in Anand, Gujarat serving homes, businesses, factories, and hospitals since 2019.',
    url: '/about',
  },
};

export default function About() {
  return (
    <div className="bg-slate-50/50">
      <PageBanner
        eyebrow={`${companyInfo.registration} • Est. ${companyInfo.established}`}
        title="About Panchamrut Solar Energy"
        description="Powering Anand and Central Gujarat with precision-engineered rooftop solar solutions for homes, businesses, industries, and hospitals."
      />

      {/* Intro */}
      <section className="py-12 lg:py-16 px-4 max-w-7xl mx-auto">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About Us' }]} />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--color-brand-navy)] leading-tight">
              Engineering Reliability From Site Survey to Commissioning
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Based in Anand, Gujarat, Panchamrut Solar Energy is a dedicated rooftop solar solutions provider delivering end-to-end engineering, procurement, and commissioning for homes, commercial buildings, GIDC factories, and hospitals.
            </p>
            <p className="text-slate-600 leading-relaxed">
              From initial electricity bill evaluation and 3D shadow-free structural design to MGVCL net-metering, CEIG approvals, and PM Surya Ghar subsidy assistance, we manage every detail with complete transparency.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                <Award className="h-6 w-6 text-[var(--color-brand-sky)] mb-2" />
                <div className="font-bold text-[var(--color-brand-navy)]">Tier-1 Components</div>
                <div className="text-xs text-slate-500 mt-1">Adani, Waaree, Vikram, Havells &amp; Polycab</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                <Users className="h-6 w-6 text-[var(--color-brand-sky)] mb-2" />
                <div className="font-bold text-[var(--color-brand-navy)]">Local Support Team</div>
                <div className="text-xs text-slate-500 mt-1">Dedicated engineers based in Anand</div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-[var(--color-brand-navy)] hover:bg-sky-900 transition-all"
              >
                Explore Our Projects <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-[var(--color-brand-navy)] bg-white border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                Contact Our Team
              </Link>
            </div>
          </div>

          <div className="relative h-[420px] lg:h-[560px] rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 bg-slate-200">
            <Image
              src="/images/projects/institutional-solar.jpg"
              alt="About Panchamrut Solar Energy"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Service Areas & Standards */}
      <section className="py-16 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200/80">
              <h2 className="text-2xl font-bold text-[var(--color-brand-navy)] mb-4">
                What Sets Our Installations Apart
              </h2>
              <ul className="space-y-3.5 text-slate-700">
                {[
                  'Hot-dip galvanized & wind-tested mounting structures',
                  'Dedicated ACDB/DCDB surge protection and chemical earthing',
                  'Complete MGVCL net-metering & subsidy portal handling',
                  'Up to 5 years of responsive local service support',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[var(--color-brand-sky)] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200/80">
              <div className="flex items-center gap-2.5 mb-4">
                <MapPin className="h-6 w-6 text-[var(--color-brand-sky)]" />
                <h2 className="text-2xl font-bold text-[var(--color-brand-navy)]">
                  Areas We Serve
                </h2>
              </div>
              <p className="text-slate-600 mb-5">
                Our engineering and installation teams actively serve residential, commercial, and industrial clients across:
              </p>
              <div className="flex flex-wrap gap-2.5">
                {companyInfo.serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="px-3.5 py-1.5 rounded-full text-sm font-medium bg-white text-[var(--color-brand-navy)] border border-slate-200"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
