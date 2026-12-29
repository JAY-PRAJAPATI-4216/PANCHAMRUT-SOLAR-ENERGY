import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import {
  ArrowRight,
  Home as HomeIcon,
  Building2,
  Factory,
  Landmark,
} from 'lucide-react';
import BrandMarquee from '@/components/BrandMarquee';
import SolarCalculator from '@/components/SolarCalculator';
import TestimonialsSection from '@/components/TestimonialsSection';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { projectsData } from '@/data/siteData';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

const homeFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How long does a residential or commercial solar installation take?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Physical installation for a typical residential rooftop (3 kW – 10 kW) takes 2 to 3 days. Complete MGVCL net-metering and inspection usually completes within 2 to 4 weeks depending on DISCOM scheduling.',
      },
    },
    {
      '@type': 'Question',
      name: 'Will drilling into my terrace cause water leakage during monsoon?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. For RCC terraces we use chemical anchoring with waterproof epoxy sealing, or elevated hot-dip galvanized structures. For industrial metal sheds, we use non-penetrating standing-seam clamps with zero roof drilling.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does the PM Surya Ghar subsidy work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Residential consumers receive ₹30,000/kW up to 2 kW and ₹18,000 for the 3rd kW (capped at ₹78,000 for 3 kW and above). Once net-metering is commissioned, the subsidy is credited directly to your bank account via DBT.',
      },
    },
    {
      '@type': 'Question',
      name: 'What maintenance is required after installation?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Solar systems have no moving parts and require minimal upkeep—primarily periodic water cleaning of panels to remove dust and checking inverter generation on the mobile app. We also provide up to 5 years of local service support.',
      },
    },
  ],
};

const serviceCards = [
  {
    title: 'Residential',
    subtitle: 'Homes & Bungalows',
    href: '/services/residential',
    icon: HomeIcon,
  },
  {
    title: 'Commercial',
    subtitle: 'Offices & Showrooms',
    href: '/services/commercial',
    icon: Building2,
  },
  {
    title: 'Industrial',
    subtitle: 'Factories & GIDC',
    href: '/services/industrial',
    icon: Factory,
  },
  {
    title: 'Institutional',
    subtitle: 'Hospitals & Campuses',
    href: '/services/institutional',
    icon: Landmark,
  },
];

const pillars = [
  {
    num: '01',
    title: '25-Year Output Warranty',
    desc: 'Tier-1 MNRE-approved Mono-PERC and Bifacial TOPCon solar modules engineered for peak Gujarat summers.',
  },
  {
    num: '02',
    title: '10-Year Inverter Protection',
    desc: 'High-efficiency smart string inverters with real-time mobile app monitoring and surge safety.',
  },
  {
    num: '03',
    title: '5-Year Local Service',
    desc: 'Dedicated Anand-based engineering team handling MGVCL net-metering, subsidy filing, and maintenance.',
  },
];

const turnkeySteps = [
  {
    step: '01',
    title: 'Site & Load Audit',
    desc: 'Free roof inspection, 3D shadow study, and electricity bill analysis.',
  },
  {
    step: '02',
    title: 'Custom EPC Design',
    desc: 'Wind-rated structural design and transparent ROI proposal.',
  },
  {
    step: '03',
    title: 'Clean Commissioning',
    desc: 'Precision installation with ACDB/DCDB protection and earthing.',
  },
  {
    step: '04',
    title: 'Net-Meter & Subsidy',
    desc: 'MGVCL bidirectional metering and PM Surya Ghar subsidy release.',
  },
];

export default function Home() {
  const featuredProjects = projectsData.slice(0, 4);

  return (
    <>
      <JsonLd data={homeFaqSchema} />
      {/* Full-Bleed Minimal Hero */}
      <section className="relative min-h-[92vh] flex flex-col justify-between pt-28 pb-10 overflow-hidden bg-[var(--color-brand-navy)]">
        <Image
          src="/images/projects/commercial-solar.jpg"
          alt="Panchamrut Solar Engineering Installation"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06121E]/90 via-[#0B1E33]/65 to-[#0B1E33]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06121E]/85 via-transparent to-[#06121E]/40" />

        {/* Main Hero Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full my-auto py-12">
          <div className="max-w-2xl space-y-6 animate-fade-up">
            <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-sky-300">
              GEDA Registered EPC &bull; Anand, Gujarat
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-extrabold text-white leading-[1.05] tracking-tight">
              Clean Solar Power. <br />
              <span className="text-sky-400">Built to Last.</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-200 max-w-lg leading-relaxed font-normal">
              Turnkey rooftop solar systems for homes, businesses, and industries across Central Gujarat.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full font-semibold text-white bg-[var(--color-brand-sky)] hover:bg-sky-600 shadow-lg transition-all hover:-translate-y-0.5 gap-2"
              >
                Get Free Solar Quote <ArrowRight size={18} />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full font-semibold text-white border border-white/30 bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all"
              >
                View Installations
              </Link>
            </div>
          </div>
        </div>

        {/* Minimal Bottom Trust Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-6 border-t border-white/15">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white">
            <div>
              <div className="text-xl sm:text-2xl font-bold">25 Years</div>
              <div className="text-xs text-slate-300">Panel Output Warranty</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold">10 Years</div>
              <div className="text-xs text-slate-300">Inverter Protection</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-sky-300">Up to ₹78,000</div>
              <div className="text-xs text-slate-300">PM Surya Ghar Subsidy</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold">Since 2019</div>
              <div className="text-xs text-slate-300">Serving Anand &amp; Gujarat</div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean 4-Sector Strip */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
            {serviceCards.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.title}
                  href={service.href}
                  className="group flex items-center gap-4 px-5 py-8 hover:bg-slate-50 transition-colors"
                >
                  <Icon className="h-6 w-6 text-[var(--color-brand-sky)] shrink-0 group-hover:scale-110 transition-transform" />
                  <div>
                    <span className="block font-bold text-[var(--color-brand-navy)] text-base group-hover:text-[var(--color-brand-sky)] transition-colors">
                      {service.title}
                    </span>
                    <span className="text-xs text-slate-500">{service.subtitle}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Installations */}
      <section className="py-24 bg-[#F4F8FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-brand-sky)] block mb-2">
                Commissioned Work
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-brand-navy)]">
                Featured Solar Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-brand-sky)] hover:text-[var(--color-brand-navy)] transition-colors"
            >
              Explore All Projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative h-52 w-full bg-slate-200 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 text-[var(--color-brand-navy)]">
                    {project.category}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-bold text-[var(--color-brand-sky)] mb-1">
                      {project.capacity} &bull; {project.location}
                    </div>
                    <h3 className="text-base font-bold text-[var(--color-brand-navy)] group-hover:text-[var(--color-brand-sky)] transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 group-hover:text-[var(--color-brand-navy)] mt-4">
                    View Case Study <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Panchamrut — Clean Editorial Pillars */}
      <section className="py-24 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-brand-sky)] block mb-2">
              Engineering Standards
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-brand-navy)]">
              Built for Maximum Yield &amp; Zero Worry
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {pillars.map((pillar) => (
              <div key={pillar.num} className="border-t-2 border-[var(--color-brand-sky)] pt-6">
                <div className="text-xs font-bold tracking-widest text-[var(--color-brand-sky)] mb-3">
                  {pillar.num}
                </div>
                <h3 className="text-xl font-bold text-[var(--color-brand-navy)] mb-3">
                  {pillar.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Turnkey Process */}
      <section className="py-24 bg-[#F4F8FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-brand-sky)] block mb-2">
              Simple Process
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-brand-navy)]">
              From Survey to Solar in 4 Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {turnkeySteps.map((item) => (
              <div key={item.step} className="bg-white p-7 rounded-2xl border border-slate-200/80">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[var(--color-brand-navy)] text-white font-bold text-xs mb-5">
                  {item.step}
                </span>
                <h3 className="text-lg font-bold text-[var(--color-brand-navy)] mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Solar Calculator */}
      <Reveal>
        <SolarCalculator />
      </Reveal>

      {/* Client Testimonials */}
      <Reveal>
        <TestimonialsSection />
      </Reveal>

      {/* Trusted Component Brands Marquee */}
      <BrandMarquee />

      {/* Frequently Asked Questions */}
      <FaqAccordion />

      {/* Minimal Subsidy CTA */}
      <section className="py-24 bg-[var(--color-brand-navy)] text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300 block mb-3">
            PM Surya Ghar: Muft Bijli Yojana
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-5 text-white">
            Save Up to ₹78,000 With Government Solar Subsidy
          </h2>
          <p className="text-lg text-slate-300 mb-9 leading-relaxed">
            Eligible homeowners receive direct bank subsidy under MNRE guidelines. We handle your portal registration and MGVCL net-metering end-to-end.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/subsidy"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-semibold text-white bg-[var(--color-brand-sky)] hover:bg-sky-600 transition-all"
            >
              View Subsidy Tiers <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full font-semibold text-white border border-white/25 hover:bg-white/10 transition-colors"
            >
              Check Eligibility
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
