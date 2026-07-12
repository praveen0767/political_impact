"use client";

import { fullServicesList } from "@/data/content";
import { ArrowRight, ChevronRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function ServicesPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="bg-[var(--surface-01)] font-sans min-h-screen">
      
      {/* 1. HERO */}
      <section className="relative pt-32 pb-16 bg-[var(--surface-01)] overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1440px] relative z-10">
          <div className="max-w-[800px]">
            <span className="text-[9px] font-bold tracking-[0.2em] text-[var(--color-primary)] uppercase mb-4 block">
              Practice Areas
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-secondary)] tracking-tight leading-[1.1] mb-6">
              Comprehensive Political Consulting Solutions
            </h1>
            <p className="text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed font-light mb-8">
              From booth-level planning to statewide election strategy, Political Impact delivers integrated political consulting services that combine research, technology, grassroots organization, strategic communication, and campaign execution.
            </p>
          </div>
        </div>
      </section>

      {/* Transition */}
      <div className="h-[120px] bg-gradient-to-b from-[var(--surface-01)] to-[var(--surface-04)]"></div>

      {/* 2. SERVICES LIST (Indigo Mist) */}
      <section className="texture-contour py-12 pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1440px]">
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 max-w-[1280px] mx-auto">
            {fullServicesList.map((service, idx) => (
              <div 
                key={idx} 
                className="bg-[var(--surface-05)] border border-[var(--color-border)] p-8 hover:bg-[var(--surface-01)] hover:shadow-xl hover:border-[var(--color-primary)] transition-all duration-300 relative group flex flex-col h-full"
                style={{ borderRadius: 'var(--radius-card)' }}
              >
                <div className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-4">
                  {(idx + 1).toString().padStart(2, '0')}
                </div>
                <h3 className="font-serif text-xl font-bold text-[var(--color-secondary)] mb-6 pb-4 border-b border-[var(--color-border)]">
                  {service.title}
                </h3>
                <ul className="space-y-3 flex-grow">
                  {service.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-3 text-sm text-[var(--color-text-secondary)] font-light leading-snug">
                      <CheckCircle2 className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-0.5 opacity-70" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="max-w-[1280px] mx-auto mt-20 text-center">
            <p className="text-[10px] font-bold tracking-[0.2em] text-[var(--color-text-secondary)] uppercase mb-4">
              End-to-End Execution
            </p>
            <p className="font-serif text-2xl text-[var(--color-secondary)] leading-tight max-w-3xl mx-auto mb-8">
              Research • Strategy • Campaigns • Technology • Governance • Communications • Public Affairs
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 bg-[var(--color-secondary)] hover:bg-[var(--color-primary)] text-[var(--surface-01)] px-8 py-3 text-sm font-semibold transition-all duration-300 rounded shadow-sm group">
              Schedule Confidential Discussion
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
        </div>
      </section>

    </div>
  );
}
