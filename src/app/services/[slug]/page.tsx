import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck, Clock, Zap } from 'lucide-react';
import { servicesData, companyInfo } from '@/data/siteData';
import WhatsAppButton from '@/components/WhatsAppButton';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';

export function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) return { title: 'Service Not Found' };
  return {
    title: `${service.title} in Anand, Gujarat`,
    description: service.description,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | ${companyInfo.name}`,
      description: service.description,
      url: `/services/${service.slug}`,
      images: [{ url: service.image, alt: service.title }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = servicesData.filter((s) => s.slug !== slug);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.description,
    provider: {
      '@type': 'LocalBusiness',
      name: companyInfo.name,
      url: 'https://panchamrutsolarenergy.com',
    },
    areaServed: companyInfo.serviceAreas.map((area) => `${area}, Gujarat`),
    serviceType: service.shortTitle,
  };

  return (
    <div className="bg-slate-50/50">
      <JsonLd data={serviceSchema} />
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-slate-50 via-white to-sky-50/50 border-b border-slate-200/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' },
              { label: service.shortTitle },
            ]}
          />
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[var(--color-brand-navy)] mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to All Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-50 text-[var(--color-brand-sky)] border border-sky-200/80">
                {service.shortTitle}
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold text-[var(--color-brand-navy)] leading-tight">
                {service.title}
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                {service.overview}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs">
                  <Zap className="h-5 w-5 text-[var(--color-brand-sky)] mb-1.5" />
                  <div className="text-xs text-slate-500">Capacity</div>
                  <div className="text-sm font-bold text-[var(--color-brand-navy)]">{service.capacityRange}</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs">
                  <Clock className="h-5 w-5 text-[var(--color-brand-sky)] mb-1.5" />
                  <div className="text-xs text-slate-500">Payback</div>
                  <div className="text-sm font-bold text-[var(--color-brand-navy)]">{service.paybackPeriod}</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs">
                  <ShieldCheck className="h-5 w-5 text-sky-600 mb-1.5" />
                  <div className="text-xs text-slate-500">Warranty</div>
                  <div className="text-sm font-bold text-[var(--color-brand-navy)]">{service.warranty}</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white bg-[var(--color-brand-sky)] hover:brightness-95 shadow-md transition-all"
                >
                  Request Free Site Survey <ArrowRight className="h-4 w-4" />
                </Link>
                <WhatsAppButton
                  variant="outline"
                  className="bg-white"
                  message={`Hello Panchamrut Solar Energy, I am interested in ${service.title}. Please share more details.`}
                >
                  Chat on WhatsApp
                </WhatsAppButton>
              </div>
            </div>

            <div className="relative h-[360px] lg:h-[440px] rounded-2xl overflow-hidden shadow-xl border border-slate-200/80 bg-slate-200">
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights & Ideal For */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-xs">
              <h2 className="text-2xl font-bold text-[var(--color-brand-navy)] mb-6">
                Key Features &amp; Benefits
              </h2>
              <ul className="space-y-4">
                {service.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[var(--color-brand-sky)] shrink-0 mt-0.5" />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-xs">
              <h2 className="text-2xl font-bold text-[var(--color-brand-navy)] mb-6">
                Ideal Applications
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.idealFor.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 text-sm font-medium text-[var(--color-brand-navy)]"
                  >
                    {item}
                  </div>
                ))}
              </div>
              {service.slug === 'residential' && (
                <div className="mt-6 p-4 rounded-xl bg-sky-50/70 border border-sky-200 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-bold text-[var(--color-brand-navy)]">
                      Eligible for PM Surya Ghar Subsidy?
                    </div>
                    <div className="text-xs text-slate-600">
                      Get up to ₹78,000 direct bank subsidy for residential systems.
                    </div>
                  </div>
                  <Link
                    href="/subsidy"
                    className="shrink-0 text-xs font-bold px-3.5 py-2 rounded-lg bg-[var(--color-brand-navy)] text-white hover:bg-slate-800"
                  >
                    View Tiers
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-[var(--color-brand-navy)] mb-3">
              Our Execution Process
            </h2>
            <p className="text-slate-600">
              A structured, transparent 4-step workflow from site inspection to grid synchronization.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.processSteps.map((step, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 relative"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[var(--color-brand-navy)] text-[var(--color-brand-sky)] font-bold text-sm mb-4">
                  0{i + 1}
                </span>
                <h3 className="text-lg font-bold text-[var(--color-brand-navy)] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[var(--color-brand-navy)] mb-8">
            Explore Other Solar Solutions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="group bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-slate-300 hover:shadow-md transition-all"
              >
                <h3 className="text-lg font-bold text-[var(--color-brand-navy)] group-hover:text-[var(--color-brand-sky)] transition-colors mb-2">
                  {other.shortTitle}
                </h3>
                <p className="text-sm text-slate-600 mb-4 line-clamp-2">{other.description}</p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-brand-navy)]">
                  Learn More <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
