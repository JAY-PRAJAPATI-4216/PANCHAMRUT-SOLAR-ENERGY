"use client";

import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, Clock, CheckCircle2, ExternalLink } from 'lucide-react';
import PageBanner from '@/components/PageBanner';
import { companyInfo } from '@/data/siteData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    propertyType: 'Residential',
    monthlyBill: '',
    location: '',
    message: ''
  });
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message = `Hello Panchamrut Solar Energy,

I would like to get a solar quotation.

Name: ${formData.name}
Mobile: ${formData.mobile}
Property Type: ${formData.propertyType}
Monthly Electricity Bill: ${formData.monthlyBill}
Location: ${formData.location}
Message: ${formData.message}`;

    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${companyInfo.whatsappNumber}?text=${encodedMessage}`;
    setSubmittedUrl(url);
    window.open(url, '_blank');
  };

  return (
    <div className="bg-slate-50/50">
      <PageBanner
        eyebrow="Free Solar Consultation"
        title="Contact & Get a Free Quote"
        description="Share your monthly electricity bill and location to receive a custom solar sizing and savings estimate."
      />
      <div className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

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
                    href="https://maps.google.com/?q=Gangotri+Complex+100+Feet+Road+Anand+Gujarat+388001"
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

          {/* Quote Form */}
          <div className="lg:col-span-3 bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-slate-200/80">
            <h2 className="text-2xl font-bold text-[var(--color-brand-navy)] mb-2">
              Request a Free Quote
            </h2>
            <p className="text-sm text-slate-500 mb-6">
              Submitting this form opens WhatsApp directly with your details pre-filled for instant response.
            </p>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name</label>
                  <input
                    required
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[var(--color-brand-sky)] focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Mobile Number</label>
                  <input
                    required
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[var(--color-brand-sky)] focus:border-transparent outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Property Type</label>
                  <select
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[var(--color-brand-sky)] focus:border-transparent outline-none bg-white"
                  >
                    <option>Residential</option>
                    <option>Commercial</option>
                    <option>Industrial</option>
                    <option>Institutional</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Monthly Electricity Bill (₹)</label>
                  <input
                    type="text"
                    name="monthlyBill"
                    value={formData.monthlyBill}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[var(--color-brand-sky)] focus:border-transparent outline-none"
                    placeholder="e.g. 5000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Location / Area</label>
                <input
                  required
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[var(--color-brand-sky)] focus:border-transparent outline-none"
                  placeholder="e.g. Vidyanagar, Anand"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Message (Optional)</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Tell us about your roof type or power requirements..."
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[var(--color-brand-sky)] focus:border-transparent outline-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[var(--color-brand-navy)] hover:bg-sky-900 text-white font-semibold py-3.5 px-6 rounded-xl transition-colors cursor-pointer shadow-md"
              >
                GET FREE QUOTE ON WHATSAPP <Send size={18} />
              </button>

              {submittedUrl && (
                <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 text-sm text-[var(--color-brand-navy)]">
                  Your quote request is ready! If WhatsApp didn&apos;t open automatically,{' '}
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[var(--color-brand-sky)] underline"
                  >
                    click here to send on WhatsApp
                  </a>
                  .
                </div>
              )}
            </form>
          </div>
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
