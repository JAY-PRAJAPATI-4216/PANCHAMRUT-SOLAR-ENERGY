import React from 'react';
import Image from 'next/image';

export const brands = [
  { name: "Adani", category: "Solar Panels", logo: "/images/logos/adani.jpg" },
  { name: "Waaree", category: "Solar Panels", logo: "/images/logos/waree.png" },
  { name: "Rayzon Solar", category: "Solar Panels", logo: "/images/logos/rayzon.jpg" },
  { name: "Vikram Solar", category: "Solar Panels", logo: "/images/logos/vikramsolar.png" },
  { name: "Havells", category: "Inverters", logo: "/images/logos/havells.png" },
  { name: "KSolare", category: "Inverters", logo: "/images/logos/ksolar.jpg" },
  { name: "VSOLE", category: "Inverters", logo: "/images/logos/vsole.svg" },
  { name: "V-RAJ", category: "Wires", logo: "/images/logos/vraj.svg" },
  { name: "Polycab", category: "Wires", logo: "/images/logos/polycab.png" }
];

function BrandCard({ brand }: { brand: (typeof brands)[number] }) {
  return (
    <div className="flex flex-col items-center justify-center min-w-[200px] h-32 bg-white rounded-2xl shadow-xs border border-slate-200/80 px-6 py-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-slate-300 relative">
      {brand.logo ? (
        <div className="relative w-36 h-14 mb-2 flex items-center justify-center">
          <Image
            src={brand.logo}
            alt={`${brand.name} Logo`}
            fill
            sizes="144px"
            className="object-contain p-1"
          />
        </div>
      ) : (
        <span className="font-heading font-bold text-2xl text-[var(--color-brand-dark)] tracking-tight my-auto">
          {brand.name}
        </span>
      )}
      <span className="text-[10px] text-[var(--color-brand-sky)] mt-auto uppercase tracking-widest font-bold">
        {brand.category}
      </span>
    </div>
  );
}

export default function BrandMarquee() {
  return (
    <section className="py-16 bg-slate-50/80 border-y border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-10 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-brand-sky)] block mb-2">
          Tier-1 Partners
        </span>
        <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-brand-navy)] mb-3">
          Quality Components From Trusted Brands
        </h2>
        <p className="text-slate-600 font-medium tracking-wide">
          Solar Panels &bull; Inverters &bull; Electrical Components
        </p>
      </div>

      <div className="logo-marquee [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="logo-marquee-track gap-8 px-4" aria-hidden="true">
          {brands.map((brand, index) => (
            <BrandCard key={`set1-${index}`} brand={brand} />
          ))}
          {brands.map((brand, index) => (
            <BrandCard key={`set2-${index}`} brand={brand} />
          ))}
        </div>
      </div>
    </section>
  );
}
