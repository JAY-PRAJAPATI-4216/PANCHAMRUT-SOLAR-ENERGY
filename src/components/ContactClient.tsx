"use client";

import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { companyInfo } from '@/data/siteData';

export default function ContactClient() {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    propertyType: 'Residential',
    monthlyBill: '',
    location: '',
    message: '',
  });
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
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
            <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name</label>
            <input
              id="contact-name"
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
            <label htmlFor="contact-mobile" className="block text-sm font-semibold text-slate-700 mb-1.5">Mobile Number</label>
            <input
              id="contact-mobile"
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
            <label htmlFor="contact-property" className="block text-sm font-semibold text-slate-700 mb-1.5">Property Type</label>
            <select
              id="contact-property"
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
            <label htmlFor="contact-bill" className="block text-sm font-semibold text-slate-700 mb-1.5">Monthly Electricity Bill (₹)</label>
            <input
              id="contact-bill"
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
          <label htmlFor="contact-location" className="block text-sm font-semibold text-slate-700 mb-1.5">Location / Area</label>
          <input
            id="contact-location"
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
          <label htmlFor="contact-message" className="block text-sm font-semibold text-slate-700 mb-1.5">Message (Optional)</label>
          <textarea
            id="contact-message"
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
  );
}
