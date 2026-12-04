'use client';

import dynamic from 'next/dynamic';

export const LazySymptomNavigator = dynamic(
  () => import('./SymptomNavigator').then((mod) => mod.SymptomNavigator),
  {
    ssr: false,
    loading: () => (
      <section className="py-12 md:py-16 bg-white border-b border-[#EAE4D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="min-h-[780px] md:min-h-[760px] rounded-3xl bg-[#FAF8F4] border border-[#E2DBD0] animate-pulse flex items-center justify-center text-sm text-[#566474]">
            Loading Interactive Orthopaedic Anatomy Explorer...
          </div>
        </div>
      </section>
    ),
  }
);
