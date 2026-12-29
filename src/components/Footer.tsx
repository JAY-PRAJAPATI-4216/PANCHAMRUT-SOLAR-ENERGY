import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail } from 'lucide-react';
import WhatsAppButton from './WhatsAppButton';
import { companyInfo } from '@/data/siteData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-brand-navy)] text-white pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand & Description */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-11 h-11 rounded-xl bg-white p-1 shadow-sm flex items-center justify-center overflow-hidden">
                <Image
                  src="/images/brand-logo.webp"
                  alt="Panchamrut Solar Energy Logo"
                  width={40}
                  height={40}
                  className="object-contain scale-125"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl leading-tight text-white tracking-tight">
                  PANCHAMRUT
                </span>
                <span className="text-[10px] font-semibold text-[var(--color-brand-sky)] tracking-[0.22em]">
                  SOLAR ENERGY
                </span>
              </div>
            </Link>
            <p className="text-slate-300 text-sm leading-relaxed max-w-xs mt-4">
              {companyInfo.registration}. Engineering reliable rooftop solar systems for homes, businesses, factories, and hospitals across Anand &amp; Central Gujarat since {companyInfo.established}.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {['Anand', 'Vidyanagar', 'Karamsad', 'GIDC'].map((area) => (
                <span
                  key={area}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-slate-800/90 text-slate-300 border border-slate-700/80"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4 text-white">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-slate-300 hover:text-[var(--color-brand-sky)] transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-300 hover:text-[var(--color-brand-sky)] transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-slate-300 hover:text-[var(--color-brand-sky)] transition-colors text-sm">
                  Our Projects
                </Link>
              </li>
              <li>
                <Link href="/subsidy" className="text-slate-300 hover:text-[var(--color-brand-sky)] transition-colors text-sm">
                  Government Subsidy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 hover:text-[var(--color-brand-sky)] transition-colors text-sm">
                  Get a Free Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4 text-white">Our Services</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services/residential" className="text-slate-300 hover:text-[var(--color-brand-sky)] transition-colors text-sm">
                  Residential Solar
                </Link>
              </li>
              <li>
                <Link href="/services/commercial" className="text-slate-300 hover:text-[var(--color-brand-sky)] transition-colors text-sm">
                  Commercial Solar
                </Link>
              </li>
              <li>
                <Link href="/services/industrial" className="text-slate-300 hover:text-[var(--color-brand-sky)] transition-colors text-sm">
                  Industrial Solar
                </Link>
              </li>
              <li>
                <Link href="/services/institutional" className="text-slate-300 hover:text-[var(--color-brand-sky)] transition-colors text-sm">
                  Hospital / Institutional
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-slate-300 hover:text-[var(--color-brand-sky)] transition-colors text-sm">
                  All Services Overview
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4 text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-[var(--color-brand-sky)] h-5 w-5 shrink-0 mt-0.5" />
                <span className="text-slate-300 text-sm leading-relaxed">
                  {companyInfo.location}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="text-[var(--color-brand-sky)] h-5 w-5 shrink-0 mt-0.5" />
                <div className="flex flex-col space-y-1">
                  <a href="tel:+917016103662" className="text-slate-300 hover:text-white transition-colors text-sm">
                    {companyInfo.phonePrimary}
                  </a>
                  <a href="tel:+919033705023" className="text-slate-300 hover:text-white transition-colors text-sm">
                    {companyInfo.phoneSecondary}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="text-[var(--color-brand-sky)] h-5 w-5 shrink-0 mt-0.5" />
                <a href={`mailto:${companyInfo.email}`} className="text-slate-300 hover:text-white transition-colors text-sm break-all">
                  {companyInfo.email}
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <WhatsAppButton
                variant="outline"
                className="w-full justify-center !text-sky-300 !border-sky-400 hover:!bg-[var(--color-brand-sky)] hover:!text-white"
              />
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm text-center md:text-left">
            &copy; {currentYear} {companyInfo.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-slate-400">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
