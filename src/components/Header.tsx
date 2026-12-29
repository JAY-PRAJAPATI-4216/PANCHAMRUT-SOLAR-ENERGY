"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import WhatsAppButton from './WhatsAppButton';
import { usePathname } from 'next/navigation';

const serviceLinks = [
  { name: 'Residential Solar', href: '/services/residential', desc: 'Homes, bungalows & PM Surya Ghar subsidy' },
  { name: 'Commercial Solar', href: '/services/commercial', desc: 'Offices, showrooms & retail complexes' },
  { name: 'Industrial Solar', href: '/services/industrial', desc: 'Factories, cold storages & GIDC plants' },
  { name: 'Institutional Solar', href: '/services/institutional', desc: 'Hospitals, schools & campuses' },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services', hasDropdown: true },
    { name: 'Projects', href: '/projects' },
    { name: 'Subsidy', href: '/subsidy' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  const headerClasses = isHome
    ? `fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B1E33]/92 backdrop-blur-md border-b border-white/10 shadow-lg'
          : 'bg-transparent border-b border-transparent'
      }`
    : 'sticky top-0 z-40 w-full bg-[#0B1E33]/95 backdrop-blur-md border-b border-white/10 shadow-md';

  return (
    <header className={headerClasses}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-11 h-11 rounded-xl bg-white p-1 shadow-sm flex items-center justify-center overflow-hidden transition-transform group-hover:scale-105">
              <Image
                src="/images/brand-logo.webp"
                alt="Panchamrut Solar Energy Logo"
                width={40}
                height={40}
                className="object-contain scale-125"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-xl leading-tight text-white tracking-tight">
                PANCHAMRUT
              </span>
              <span className="text-[10px] font-semibold text-sky-300 tracking-[0.22em]">
                SOLAR ENERGY
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onMouseLeave={() => setIsServicesOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={`inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors hover:text-sky-300 ${
                      isActive(link.href) ? 'text-white font-semibold' : 'text-slate-200'
                    }`}
                  >
                    {link.name}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isServicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </Link>

                  {isServicesOpen && (
                    <div className="absolute left-0 top-full pt-2 w-72">
                      <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-2 space-y-1">
                        {serviceLinks.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setIsServicesOpen(false)}
                            className={`block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-slate-50 ${
                              pathname === sub.href ? 'bg-slate-50' : ''
                            }`}
                          >
                            <div className="text-sm font-semibold text-[var(--color-brand-navy)]">{sub.name}</div>
                            <div className="text-xs text-slate-500 mt-0.5">{sub.desc}</div>
                          </Link>
                        ))}
                        <div className="border-t border-slate-100 mt-1 pt-1">
                          <Link
                            href="/services"
                            onClick={() => setIsServicesOpen(false)}
                            className="flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-semibold text-[var(--color-brand-sky)] hover:bg-sky-50/60"
                          >
                            View All Solar Services <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative py-2 text-sm font-medium transition-colors hover:text-sky-300 ${
                    isActive(link.href) ? 'text-white font-semibold' : 'text-slate-200'
                  }`}
                >
                  {link.name}
                  {isActive(link.href) && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-sky-400" />
                  )}
                </Link>
              )
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[var(--color-brand-sky)] hover:bg-sky-600 transition-all shadow-sm"
            >
              Get Free Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-sky-300 focus:outline-none p-2 rounded-lg hover:bg-white/10"
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#0B1E33]/98 backdrop-blur-md border-t border-white/10 absolute w-full shadow-2xl max-h-[85vh] overflow-y-auto">
          <div className="px-4 pt-3 pb-6 space-y-1">
            {navLinks.map((link) => (
              <div key={link.name}>
                <Link
                  href={link.href}
                  className={`block px-3 py-3 rounded-xl text-base font-medium ${
                    isActive(link.href)
                      ? 'text-white bg-white/10 font-semibold'
                      : 'text-slate-200 hover:text-white hover:bg-white/5'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
                {link.hasDropdown && (
                  <div className="pl-4 mt-1 mb-2 space-y-1 border-l-2 border-white/15 ml-3">
                    {serviceLinks.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-white/5"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 px-2 space-y-2.5">
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl text-sm font-semibold text-white bg-[var(--color-brand-sky)]"
              >
                Get Free Solar Quote
              </Link>
              <WhatsAppButton className="w-full justify-center">WhatsApp Us</WhatsAppButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
