"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MapPin, Zap } from 'lucide-react';
import PageBanner from '@/components/PageBanner';
import { projectsData } from '@/data/siteData';

const categories = ['All', 'Residential', 'Commercial', 'Industrial', 'Institutional'] as const;

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-slate-50/50 min-h-[75vh]">
      <PageBanner
        eyebrow="Installation Portfolio"
        title="Our Solar Projects"
        description="Explore our commissioned rooftop solar installations across residential, commercial, industrial, and institutional sectors in Anand and Gujarat."
      />
      <div className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[var(--color-brand-navy)] text-white shadow-md'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-[var(--color-brand-navy)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative h-60 w-full bg-slate-200 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-[var(--color-brand-navy)] shadow-xs">
                    {project.category}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[var(--color-brand-navy)]/90 text-[var(--color-brand-sky)]">
                    <Zap className="h-3.5 w-3.5" /> {project.capacity}
                  </span>
                </div>
              </div>

              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-2">
                    <MapPin className="h-3.5 w-3.5 text-[var(--color-brand-sky)]" />
                    {project.location}
                  </div>
                  <h2 className="text-xl font-bold text-[var(--color-brand-navy)] group-hover:text-sky-700 transition-colors mb-3">
                    {project.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-5">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-[var(--color-brand-navy)]">
                  <span>{project.annualGeneration}</span>
                  <span className="inline-flex items-center gap-1 text-[var(--color-brand-sky)]">
                    Case Study <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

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
