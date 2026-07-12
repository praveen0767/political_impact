"use client";

import { coreObjectives } from "@/data/content";
import { ArrowRight, Target, ShieldCheck, BarChart3, Users, Network, TrendingUp, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function AboutPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="bg-[var(--surface-01)] font-sans min-h-screen">
      
      {/* 1. HERO */}
      <section className="relative pt-32 pb-16 bg-[var(--surface-01)] overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1440px] relative z-10">
          <div className="max-w-[800px]">
            <span className="text-[9px] font-bold tracking-[0.2em] text-[var(--color-primary)] uppercase mb-4 block">
              Institutional Framework
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-secondary)] tracking-tight leading-[1.1] mb-6">
              Our Core Objectives
            </h1>
            <p className="text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed font-light mb-8">
              At Political Impact, our core objectives define our commitment to delivering professional, ethical, and results-oriented political consulting services across Andhra Pradesh.
            </p>
          </div>
        </div>
      </section>

      {/* Transition */}
      <div className="h-[120px] bg-gradient-to-b from-[var(--surface-01)] to-[var(--surface-02)]"></div>

      {/* 2. OBJECTIVES GRID (Teal Mist) */}
      <section className="texture-network py-12 pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1440px]">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[1280px] mx-auto">
            {coreObjectives.map((obj, idx) => (
              <div 
                key={idx} 
                className="bg-[var(--surface-01)] border border-[var(--color-border)] p-8 hover:shadow-lg hover:border-[var(--color-primary)] transition-all duration-300 relative group flex gap-6"
                style={{ borderRadius: 'var(--radius-card)' }}
              >
                <div className="font-serif text-3xl font-bold text-[var(--color-primary)]/20 group-hover:text-[var(--color-primary)] transition-colors">
                  {(idx + 1).toString().padStart(2, '0')}
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[var(--color-secondary)] mb-3">{obj.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed font-light">{obj.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-[1280px] mx-auto mt-20 p-8 border-l-4 border-[var(--color-primary)] bg-[var(--surface-01)] shadow-sm">
            <span className="text-[9px] font-bold tracking-[0.2em] text-[var(--color-text-secondary)] uppercase mb-3 block">
              Our Guiding Objective
            </span>
            <p className="font-serif text-2xl md:text-3xl font-bold text-[var(--color-secondary)] leading-tight max-w-4xl">
              "To transform political ambitions into measurable electoral success by combining research, innovation, strategic communication, and grassroots engagement while strengthening democratic participation and public trust."
            </p>
          </div>
          
        </div>
      </section>

    </div>
  );
}
