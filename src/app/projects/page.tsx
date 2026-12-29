import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import PageBanner from '@/components/PageBanner';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProjectsClient from '@/components/ProjectsClient';
import { companyInfo } from '@/data/siteData';

export const metadata: Metadata = {
  title: 'Solar Installation Projects in Anand & Gujarat',
  description:
    'Explore commissioned residential, commercial, industrial, and hospital rooftop solar installations by Panchamrut Solar Energy across Anand, Vidyanagar, Karamsad, and GIDC.',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: `Solar Installation Projects | ${companyInfo.name}`,
    description:
      'Commissioned rooftop solar case studies across residential, commercial, industrial, and institutional sectors in Anand, Gujarat.',
    url: '/projects',
  },
};

export default function ProjectsPage() {
  return (
    <div className="bg-slate-50/50 min-h-[75vh]">
      <PageBanner
        eyebrow="Installation Portfolio"
        title="Our Solar Projects"
        description="Explore our commissioned rooftop solar installations across residential, commercial, industrial, and institutional sectors in Anand and Gujarat."
      />
      <div className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Projects' }]} />
          <ProjectsClient />

          {/* Bottom CTA */}
          <div className="bg-[var(--color-brand-navy)] text-white rounded-3xl p-8 sm:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              Planning a Solar Installation for Your Property?
            </h2>
            <p className="text-slate-300 max-w-2xl mx-auto mb-7">
              Schedule a free roof assessment and receive a custom system design with generation and ROI projections.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white bg-[var(--color-brand-sky)] hover:brightness-95 transition-all"
            >
              Request Free Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
