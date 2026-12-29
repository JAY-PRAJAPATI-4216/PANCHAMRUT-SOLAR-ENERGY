import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, MapPin, Calendar, Zap, Leaf } from 'lucide-react';
import { projectsData, companyInfo } from '@/data/siteData';
import WhatsAppButton from '@/components/WhatsAppButton';
import Breadcrumbs from '@/components/Breadcrumbs';

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: `${project.title} (${project.location})`,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | ${companyInfo.name}`,
      description: project.summary,
      url: `/projects/${project.slug}`,
      images: [{ url: project.image, alt: project.title }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = projectsData.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <div className="bg-slate-50/50 py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Projects', href: '/projects' },
            { label: project.title },
          ]}
        />
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[var(--color-brand-navy)] mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to All Projects
        </Link>

        {/* Header & Hero Image */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden mb-12">
          <div className="relative h-[320px] sm:h-[440px] lg:h-[500px] w-full bg-slate-200">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex items-end p-6 sm:p-10">
              <div className="max-w-3xl">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[var(--color-brand-sky)] text-white mb-3">
                  {project.category} &bull; {project.capacity}
                </span>
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                  {project.title}
                </h1>
                <div className="flex flex-wrap items-center gap-5 text-slate-200 text-sm mt-4">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[var(--color-brand-sky)]" /> {project.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-[var(--color-brand-sky)]" /> Completed {project.year}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Key Metrics Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200/80 bg-white">
            <div className="p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                <Zap className="h-4 w-4 text-[var(--color-brand-sky)]" /> Installed Capacity
              </div>
              <div className="text-xl font-bold text-[var(--color-brand-navy)]">{project.capacity}</div>
            </div>
            <div className="p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Annual Generation
              </div>
              <div className="text-xl font-bold text-[var(--color-brand-navy)]">{project.annualGeneration}</div>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                <Leaf className="h-4 w-4 text-[var(--color-brand-sky)]" /> CO2 Offset
              </div>
              <div className="text-xl font-bold text-[var(--color-brand-sky)]">{project.co2Offset}</div>
            </div>
            <div className="p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Location
              </div>
              <div className="text-base font-bold text-[var(--color-brand-navy)]">{project.location}</div>
            </div>
          </div>
        </div>

        {/* Case Study Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-xs">
              <h2 className="text-2xl font-bold text-[var(--color-brand-navy)] mb-4">Project Overview</h2>
              <p className="text-slate-600 leading-relaxed text-lg">{project.summary}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-xs">
                <h3 className="text-lg font-bold text-[var(--color-brand-navy)] mb-3">Site Challenge</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{project.challenge}</p>
              </div>
              <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-xs">
                <h3 className="text-lg font-bold text-[var(--color-brand-navy)] mb-3">Our Engineering Solution</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{project.solution}</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-xs">
              <h3 className="text-lg font-bold text-[var(--color-brand-navy)] mb-5">Technical Specifications</h3>
              <dl className="space-y-4">
                {project.specs.map((spec, idx) => (
                  <div key={idx} className="flex justify-between items-start gap-4 pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                    <dt className="text-sm text-slate-500">{spec.label}</dt>
                    <dd className="text-sm font-semibold text-[var(--color-brand-navy)] text-right">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bg-[var(--color-brand-navy)] text-white p-7 rounded-2xl">
              <h3 className="text-xl font-bold mb-2">Want a Similar System?</h3>
              <p className="text-slate-300 text-sm mb-6">
                Get a free site assessment and custom solar proposal for your property in Gujarat.
              </p>
              <div className="space-y-3">
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-white bg-[var(--color-brand-sky)] hover:brightness-95 transition-all"
                >
                  Request Free Quote <ArrowRight className="h-4 w-4" />
                </Link>
                <WhatsAppButton
                  variant="outline"
                  className="w-full justify-center !text-white !border-slate-600 hover:!bg-slate-800"
                  message={`Hello Panchamrut Solar Energy, I saw your "${project.title}" project and would like a quote for a similar solar system.`}
                >
                  WhatsApp Us
                </WhatsAppButton>
              </div>
            </div>
          </div>
        </div>

        {/* Related Projects */}
        <div>
          <h2 className="text-2xl font-bold text-[var(--color-brand-navy)] mb-6">More Featured Installations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.slug}
                href={`/projects/${rel.slug}`}
                className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:shadow-lg transition-all"
              >
                <div className="relative h-48 w-full bg-slate-200">
                  <Image
                    src={rel.image}
                    alt={rel.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-brand-sky)]">
                    {rel.category} &bull; {rel.capacity}
                  </span>
                  <h3 className="text-lg font-bold text-[var(--color-brand-navy)] mt-1 mb-1 group-hover:text-sky-700 transition-colors">
                    {rel.title}
                  </h3>
                  <p className="text-xs text-slate-500">{rel.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
