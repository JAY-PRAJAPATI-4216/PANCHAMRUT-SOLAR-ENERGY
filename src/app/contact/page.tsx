import React from 'react';
import type { Metadata } from 'next';
import { MapPin, Phone, Mail, Clock, CheckCircle2, ExternalLink } from 'lucide-react';
import PageBanner from '@/components/PageBanner';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContactClient from '@/components/ContactClient';
import { companyInfo } from '@/data/siteData';

export const metadata: Metadata = {
  title: 'Contact & Free Solar Quote in Anand, Gujarat',
  description:
    'Contact Panchamrut Solar Energy at 100 Feet Road, Anand, Gujarat for a free rooftop solar site survey, MGVCL net-metering, and PM Surya Ghar subsidy quote.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: `Contact & Free Solar Quote | ${companyInfo.name}`,
    description:
      'Request a free rooftop solar site assessment and quotation in Anand, Vidyanagar, Karamsad, and Central Gujarat.',
    url: '/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="bg-slate-50/50">
      <PageBanner
        eyebrow="Free Solar Consultation"
        title="Contact & Get a Free Quote"
        description="Share your monthly electricity bill and location to receive a custom solar sizing and savings estimate."
      />
      <div className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
                <h2 className="text-2xl font-bold text-[var(--color-brand-navy)]">
                  {companyInfo.name}
                </h2>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center shrink-0">
                    <Phone className="text-[var(--color-brand-sky)] h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--color-brand-navy)] mb-1">Phone / WhatsApp</p>
                    <a href="tel:+917016103662" className="block text-slate-600 hover:text-[var(--color-brand-sky)] text-sm">
                      {companyInfo.phonePrimary} (Primary)
                    </a>
                    <a href="tel:+919033705023" className="block text-slate-600 hover:text-[var(--color-brand-sky)] text-sm mt-0.5">
                      {companyInfo.phoneSecondary} (Secondary)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center shrink-0">
                    <Mail className="text-[var(--color-brand-sky)] h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--color-brand-navy)] mb-1">Email</p>
                    <a href={`mailto:${companyInfo.email}`} className="text-slate-600 hover:text-[var(--color-brand-sky)] text-sm break-all">
                      {companyInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center shrink-0">
                    <MapPin className="text-[var(--color-brand-sky)] h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--color-brand-navy)] mb-1">Office Location</p>
                    <p className="text-slate-600 text-sm leading-relaxed">{companyInfo.location}</p>
                    <a
                      href="https://maps.google.com/?q=Mangoni+Complex+100+Feet+Road+Anand+Gujarat+388001"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-brand-sky)] hover:underline mt-1.5"
                    >
                      Open in Google Maps <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center shrink-0">
                    <Clock className="text-[var(--color-brand-sky)] h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--color-brand-navy)] mb-1">Working Hours</p>
                    <p className="text-slate-600 text-sm">Monday – Saturday: 9:30 AM – 6:30 PM</p>
                  </div>
                </div>
              </div>

              <div className="bg-[var(--color-brand-navy)] text-white p-7 rounded-3xl">
                <h3 className="font-bold text-lg mb-3 text-[var(--color-brand-sky)]">
                  What Happens Next?
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[var(--color-brand-sky)] shrink-0" />
                    Free roof &amp; shadow inspection in Anand region
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[var(--color-brand-sky)] shrink-0" />
                    Custom kW sizing &amp; subsidy calculation
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[var(--color-brand-sky)] shrink-0" />
                    Transparent written proposal with zero hidden costs
                  </li>
                </ul>
              </div>
            </div>

            {/* Interactive Quote Form */}
            <ContactClient />
          </div>

          {/* Embedded Google Map */}
          <div className="mt-12 bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs">
            <iframe
              title="Panchamrut Solar Energy Anand Office Map"
              src="https://www.google.com/maps?q=100+Feet+Road+Anand+Gujarat+388001&output=embed"
              className="w-full h-72 sm:h-80 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
