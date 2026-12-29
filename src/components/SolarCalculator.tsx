"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Calculator, ArrowRight, MessageCircle } from 'lucide-react';
import { companyInfo } from '@/data/siteData';

type Sector = 'Residential' | 'Commercial' | 'Industrial';

export default function SolarCalculator() {
  const [monthlyBill, setMonthlyBill] = useState<number>(4500);
  const [sector, setSector] = useState<Sector>('Residential');

  // Realistic Gujarat tariff & generation estimates (~125 units/kW/month avg)
  const tariffPerUnit = sector === 'Residential' ? 7.5 : sector === 'Commercial' ? 9.5 : 8.5;
  const unitsPerMonth = monthlyBill / tariffPerUnit;
  const rawKw = Math.max(1, Math.round(unitsPerMonth / 120));
  const recommendedKw = sector === 'Residential' ? Math.min(rawKw, 25) : rawKw;

  const roofAreaSqFt = recommendedKw * 90;
  const estimatedAnnualSavings = Math.round(recommendedKw * 1440 * tariffPerUnit);

  const subsidyAmount =
    sector !== 'Residential'
      ? 0
      : recommendedKw <= 2
      ? recommendedKw * 30000
      : 78000;

  const paybackText =
    sector === 'Residential' ? '3.0 – 3.8 Years' : sector === 'Commercial' ? '2.5 – 3.2 Years' : '2.3 – 3.0 Years';

  const whatsappText = encodeURIComponent(
    `Hello ${companyInfo.name}, I used your Solar Calculator:\n- Property Type: ${sector}\n- Monthly Bill: ₹${monthlyBill.toLocaleString('en-IN')}\n- Recommended System: ${recommendedKw} kW\nPlease share a detailed quotation.`
  );

  return (
    <section className="py-24 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Intro & Controls */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-brand-sky)]">
              <Calculator className="h-4 w-4" /> Savings Estimator
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-brand-navy)]">
              Calculate Your Solar System Size &amp; Savings
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Adjust your average monthly electricity bill and property type to estimate your ideal solar capacity, roof space, and annual savings in Gujarat.
            </p>

            {/* Sector Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                Property Sector
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {(['Residential', 'Commercial', 'Industrial'] as Sector[]).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSector(item)}
                    className={`py-2.5 px-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      sector === item
                        ? 'bg-[var(--color-brand-navy)] text-white shadow-sm'
                        : 'bg-[#F4F8FB] text-slate-600 border border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Bill Slider */}
            <div className="bg-[#F4F8FB] p-6 rounded-2xl border border-slate-200/80">
              <div className="flex items-center justify-between mb-3">
                <label htmlFor="bill-range" className="text-sm font-semibold text-[var(--color-brand-navy)]">
                  Average Monthly Electricity Bill
                </label>
                <span className="text-2xl font-extrabold text-[var(--color-brand-sky)]">
                  ₹{monthlyBill.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                id="bill-range"
                type="range"
                min={1500}
                max={sector === 'Residential' ? 25000 : 150000}
                step={sector === 'Residential' ? 500 : 2500}
                value={Math.min(monthlyBill, sector === 'Residential' ? 25000 : 150000)}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="w-full accent-[var(--color-brand-sky)] cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-2">
                <span>₹1,500</span>
                <span>{sector === 'Residential' ? '₹25,000+' : '₹1,50,000+'}</span>
              </div>
            </div>
          </div>

          {/* Right Live Output Card */}
          <div className="lg:col-span-6 bg-[var(--color-brand-navy)] text-white rounded-3xl p-8 sm:p-10 shadow-xl">
            <div className="flex items-center justify-between pb-6 border-b border-white/15">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-sky-300">
                  Recommended System
                </div>
                <div className="text-4xl sm:text-5xl font-extrabold mt-1">
                  {recommendedKw} <span className="text-sky-400 text-2xl">kW</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-300">Required Shadow-Free Area</div>
                <div className="text-lg font-bold text-white mt-0.5">~{roofAreaSqFt.toLocaleString('en-IN')} sq. ft.</div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-7 border-b border-white/15">
              <div>
                <div className="text-xs text-slate-300">Est. Annual Savings</div>
                <div className="text-xl font-bold text-sky-300 mt-1">
                  ₹{estimatedAnnualSavings.toLocaleString('en-IN')}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-300">Est. Payback</div>
                <div className="text-xl font-bold text-white mt-1">{paybackText}</div>
              </div>
              <div>
                <div className="text-xs text-slate-300">Govt. Subsidy</div>
                <div className="text-xl font-bold text-white mt-1">
                  {subsidyAmount > 0 ? `₹${subsidyAmount.toLocaleString('en-IN')}` : 'AD Tax Benefit'}
                </div>
              </div>
            </div>

            {/* Visual Annual Cost Comparison */}
            <div className="py-5 border-b border-white/15 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Annual Electricity Spend Comparison
              </div>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">Without Solar (Current Yearly Bill)</span>
                    <span className="font-semibold text-white">₹{(monthlyBill * 12).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                    <div className="h-full bg-slate-300 rounded-full w-full" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-sky-300">With {recommendedKw} kW Solar (Est. Net Bill)</span>
                    <span className="font-semibold text-sky-300">
                      ₹{Math.max(0, monthlyBill * 12 - estimatedAnnualSavings).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                    <div
                      className="h-full bg-[var(--color-brand-sky)] rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.max(
                          6,
                          Math.min(100, Math.round((Math.max(0, monthlyBill * 12 - estimatedAnnualSavings) / (monthlyBill * 12)) * 100))
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-300 mt-5 mb-7 leading-relaxed">
              *Indicative estimates based on average Gujarat solar irradiance and MGVCL tariff slabs. Exact sizing is finalized after a free roof survey.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/${companyInfo.whatsappNumber}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-white bg-[var(--color-brand-sky)] hover:bg-sky-600 transition-all"
              >
                <MessageCircle className="h-4 w-4" /> Send Estimate on WhatsApp
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-white border border-white/25 hover:bg-white/10 transition-colors"
              >
                Book Survey <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
