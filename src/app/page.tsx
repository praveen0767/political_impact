"use client";

import dynamic from "next/dynamic";
const APMap = dynamic(() => import("@/components/ui/APMap").then(mod => mod.APMap), { 
  ssr: false,
  loading: () => <div className="w-full h-full bg-slate-100 animate-pulse rounded-xl"></div>
});

import { ArrowRight, Target, Globe, Building, BookOpen, Users, LineChart, ShieldCheck, BarChart3, ChevronRight, Award, Quote, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('name-input')?.focus(), 800);
  };

  const consultingCapabilities = [
    { title: "Election Campaign Management", desc: "End-to-end campaign planning, war room setup, and GOTV operations.", icon: Target, stat: "98%", statLabel: "Accuracy", link: "/services" },
    { title: "Electoral Research & Intelligence", desc: "Opinion polls, demographic profiling, and constituency mapping.", icon: Globe, stat: "175", statLabel: "Assembly Seats", link: "/services" },
    { title: "Data Analytics & Technology", desc: "GIS-based mapping, predictive modeling, and digital war room analytics.", icon: LineChart, stat: "Real-time", statLabel: "Intelligence", link: "/services" },
    { title: "Political Communication", desc: "Strategic messaging, narrative development, and crisis communication.", icon: Building, stat: "24/7", statLabel: "Monitoring", link: "/services" },
    { title: "Branding & Creative Services", desc: "Political brand development and visual identity design.", icon: BookOpen, stat: "100%", statLabel: "Brand Focus", link: "/services" },
    { title: "Grassroots & Field Operations", desc: "Booth management, cadre training, and door-to-door planning.", icon: Users, stat: "50k+", statLabel: "Cadre Mapped", link: "/services" },
  ];

  return (
    <div className="bg-[var(--surface-01)] font-sans">
      
      {/* 1. HERO (Surface 01 - Pure White) */}
      <section className="relative pt-28 pb-8 bg-[var(--surface-01)] overflow-hidden">
        <div className="absolute top-20 -right-20 w-[400px] h-[400px] border-[1px] border-[var(--color-secondary)]/5 rounded-full pointer-events-none"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1440px] relative z-10">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--color-border)] bg-[var(--surface-03)] mb-6 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]"></span>
                <span className="text-[9px] font-bold tracking-[0.15em] text-[var(--color-text-secondary)] uppercase">
                  Intellectual Political Consulting
                </span>
              </div>
              
              <h1 className="font-serif text-4xl md:text-5xl lg:text-[64px] font-bold text-[var(--color-secondary)] tracking-tight leading-[1.1] mb-6 max-w-4xl">
                Transforming Political Vision into <span className="text-[var(--color-primary)] italic font-light">Electoral Victory</span>.
              </h1>
              
              <p className="text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-2xl mb-8 font-light">
                Political Impact is India's premier electoral intelligence and strategic advisory firm based in Visakhapatnam, dedicated to helping political leaders build winning campaigns through data-driven strategies and grassroots engagement.
              </p>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <button 
                  onClick={scrollToContact}
                  className="bg-[var(--color-secondary)] hover:bg-[var(--color-primary)] active:bg-[#1A4B58] text-[var(--surface-01)] px-6 py-3 text-sm font-semibold transition-all duration-300 shadow-sm flex items-center gap-2 group cursor-pointer"
                  style={{ borderRadius: 'var(--radius-button)' }}
                >
                  Schedule Consultation
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <Link href="/about" className="text-xs font-semibold text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors group flex items-center gap-2 py-3 px-4">
                  Discover Core Objectives
                  <span className="w-0 h-[1px] bg-[var(--color-primary)] group-hover:w-4 transition-all duration-300"></span>
                </Link>
              </div>
            </div>

            <div className="hidden lg:flex lg:col-span-5 justify-center items-center">
              <div className="relative w-full max-w-[400px] aspect-square">
                <Image 
                  src="/main_logo.jpeg" 
                  alt="Political Impact Brand" 
                  fill
                  className="object-contain mix-blend-multiply opacity-90 hover:opacity-100 transition-opacity duration-500"
                  priority
                />
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Transition: Hero -> About */}
      <div className="h-[120px] bg-gradient-to-b from-[var(--surface-01)] to-[var(--surface-06)]"></div>

      {/* 2. ABOUT & METHODOLOGY (Surface 06 - Deep Indigo) */}
      <section className="bg-[var(--surface-06)] text-[var(--surface-01)] py-16 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[var(--color-primary)]/5 rounded-l-full blur-3xl pointer-events-none transform translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[var(--color-primary)]/30 to-transparent"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1440px] relative z-10">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6">
              <span className="text-[9px] font-bold tracking-[0.2em] text-[var(--color-primary)] uppercase mb-4 block flex items-center gap-2">
                <span className="w-4 h-px bg-[var(--color-primary)]"></span> Institutional Overview
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[var(--surface-01)] leading-[1.15] mb-6">
                Winning Strategies. Stronger Leadership. Lasting Public Trust.
              </h2>
              
              <div className="space-y-4 text-sm text-slate-300 leading-relaxed font-light mb-8">
                <p>
                  Political Impact is a political consulting firm based in Visakhapatnam, dedicated to helping political leaders, parties, and public representatives build winning campaigns through data-driven strategies, grassroots engagement, and innovative communication.
                </p>
                <p>
                  We believe that every successful campaign begins with understanding people. By combining electoral research, voter insights, digital campaigning, constituency intelligence, and strategic planning, we deliver customized solutions designed to maximize political impact and strengthen public trust.
                </p>
                <p>
                  Our fundamental value is simple: to provide every client with accurate, ethical, and result-oriented campaign strategies that increase their chances of electoral success. From election management and war-room operations to social media strategy, political branding, survey research, and public policy support, we work as trusted partners throughout every stage of the political journey.
                </p>
                <p>
                  At Political Impact, we don't just manage campaigns—we build narratives, create meaningful voter connections, and help shape leaders who inspire confidence.
                </p>
              </div>

              <Link href="/about" className="inline-flex items-center gap-2 text-xs font-bold text-[var(--surface-01)] hover:text-[var(--color-primary)] transition-colors group">
                View Our 10 Core Objectives
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            
            {/* Analytics Preview Infographic */}
            <div className="lg:col-span-6 bg-[var(--surface-01)] border border-[var(--color-border)] p-8 shadow-sm relative z-10" style={{ borderRadius: 'var(--radius-card)' }}>
              <div className="flex justify-between items-end border-b border-[var(--color-border)] pb-4 mb-4">
                <div>
                  <h4 className="font-serif text-xl font-bold text-[var(--color-secondary)]">Sentiment Trajectory</h4>
                  <p className="text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)] font-bold mt-1">Aggregated State Data</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-serif font-bold text-[var(--color-primary)]">100k+</span>
                  <p className="text-[9px] uppercase tracking-widest text-[var(--color-text-secondary)] font-bold mt-1">Voters Surveyed</p>
                </div>
              </div>
              
              <div className="h-40 flex items-end gap-2 mt-8">
                {[40, 55, 45, 60, 50, 75, 65, 85, 80, 95].map((height, i) => (
                  <div key={i} className="flex-1 bg-[var(--color-primary)]/20 rounded-t-sm relative group cursor-pointer transition-all hover:bg-[var(--color-primary)]" style={{ height: `${height}%` }}>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[var(--color-secondary)] text-[var(--surface-01)] text-[9px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      {height}%
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Transition: About -> Founder */}
      <div className="h-[120px] bg-gradient-to-b from-[var(--surface-06)] to-[var(--surface-01)]"></div>

      {/* 3. FOUNDER (Rich Executive Profile) */}
      <section className="bg-[var(--surface-01)] py-16" id="leadership">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1440px]">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left: Designed Accent Card */}
            <div className="lg:col-span-5 relative group" style={{ borderRadius: 'var(--radius-card)' }}>
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-secondary)] to-[#0f1429] rounded-2xl shadow-xl transform transition-transform duration-500"></div>
              
              <div className="relative p-10 h-full flex flex-col justify-between z-10 text-[var(--surface-01)]">
                <div>
                  <Quote className="w-10 h-10 text-[var(--color-primary)] opacity-50 mb-6" />
                  <h3 className="font-serif text-2xl font-bold text-white leading-[1.3] mb-8">
                    "Politics is not just about winning elections—it is about understanding people, earning their trust, and creating meaningful public impact through informed leadership."
                  </h3>
                </div>
                
                <div>
                  <h4 className="font-serif text-3xl font-bold text-white mb-1">Mula Sai Sampath</h4>
                  <p className="text-[10px] font-bold text-[var(--color-primary)] uppercase tracking-[0.15em] block mb-8">
                    Founder & Managing Partner
                  </p>
                  
                  <div className="flex gap-8 pt-6 border-t border-[var(--surface-01)]/20">
                    {[
                      { metric: "15+", label: "Strategic Campaigns" },
                      { metric: "175", label: "Constituencies" }
                    ].map((stat, idx) => (
                      <div key={idx}>
                        <div className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-1">{stat.metric}</div>
                        <div className="text-[9px] font-bold text-slate-300 uppercase tracking-[0.15em]">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Detailed Biography & Meta */}
            <div className="lg:col-span-7 lg:pl-8 flex flex-col justify-center py-6">
              <span className="text-[9px] font-bold tracking-[0.2em] text-[var(--color-primary)] uppercase mb-4 block flex items-center gap-2">
                <span className="w-4 h-px bg-[var(--color-primary)]"></span> Executive Profile
              </span>
              
              <div className="space-y-6 text-sm text-[var(--color-text-secondary)] leading-relaxed font-light mb-10 border-l-2 border-[var(--color-primary)]/20 pl-6">
                <p>
                  Mula Sai Sampath is the Founder of Political Impact, a Visakhapatnam-based political consulting and public affairs firm dedicated to delivering research-driven campaign strategies, electoral insights, and innovative political solutions. With experience in the political consulting industry since 2019, Sampath has worked with political leaders, candidates, and campaign teams across different political parties and regions of India.
                </p>
                <p>
                  His exposure to diverse electoral environments has enabled him to develop a practical understanding of campaign strategy, grassroots organization, voter behaviour, political communication, and constituency management.
                </p>
                <p>
                  Sampath completed his Master of Business Administration (MBA) from Andhra University, where he strengthened his knowledge of management, leadership, organizational strategy, and data-driven decision-making. He combines this academic foundation with hands-on campaign experience to help political leaders build effective, people-centric campaigns.
                </p>
              </div>
              
              {/* Meta & Socials Block */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-[var(--color-border)]">
                <div>
                  <span className="text-[9px] font-bold tracking-wider text-slate-400 uppercase block mb-1">Base</span>
                  <span className="text-xs font-semibold text-[var(--color-secondary)]">Visakhapatnam</span>
                </div>
                <div>
                  <span className="text-[9px] font-bold tracking-wider text-slate-400 uppercase block mb-1">Experience</span>
                  <span className="text-xs font-semibold text-[var(--color-secondary)]">Since 2019</span>
                </div>
                <div>
                  <span className="text-[9px] font-bold tracking-wider text-slate-400 uppercase block mb-1">Education</span>
                  <span className="text-xs font-semibold text-[var(--color-secondary)]">MBA, AU</span>
                </div>
                
                <div className="flex items-center gap-3 md:justify-end">
                  <a href="mailto:sampathmula912@gmail.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-[var(--surface-03)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] hover:bg-[var(--color-primary)] hover:text-white transition-all">
                    <Mail className="w-3.5 h-3.5" />
                  </a>
                  <a href="https://www.linkedin.com/in/sampath-mula-26b49b23a?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-[var(--surface-03)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] hover:bg-[var(--color-primary)] hover:text-white transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                  </a>
                  <a href="https://www.instagram.com/sampath_mula?igsh=NnNvMm0yeDQwbTJh" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-[var(--surface-03)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] hover:bg-[var(--color-primary)] hover:text-white transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Transition: Founder -> Services */}
      <div className="h-[120px] bg-gradient-to-b from-[var(--surface-01)] to-[var(--surface-04)]"></div>

      {/* 4. SERVICES (Surface 04 - Indigo Mist) */}
      <section className="texture-contour py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1440px] relative z-10">
          <div className="max-w-[1280px] mx-auto">
            
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="max-w-2xl">
                <span className="text-[9px] font-bold tracking-[0.2em] text-[var(--color-primary)] uppercase mb-4 block">
                  Practice Areas
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-[var(--color-secondary)]">
                  Comprehensive Political Consulting Solutions
                </h2>
              </div>
              <Link href="/services" className="hidden md:inline-flex items-center gap-2 text-xs font-bold text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors group">
                View All 20 Practice Areas
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {consultingCapabilities.map((module, i) => (
                <Link href={module.link} key={i} className="group block h-full">
                  <div 
                    className="bg-[var(--surface-05)] border border-[var(--color-border)] p-6 h-full flex flex-col hover:bg-[var(--surface-01)] hover:shadow-lg hover:border-[var(--color-primary)] transition-all duration-300 relative z-10"
                    style={{ borderRadius: 'var(--radius-card)' }}
                  >
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-10 h-10 rounded border border-[var(--color-border)] bg-[var(--surface-01)] flex items-center justify-center text-[var(--color-secondary)] group-hover:bg-[var(--color-primary)] group-hover:border-[var(--color-primary)] group-hover:text-[var(--surface-01)] transition-colors duration-300">
                        <module.icon className="w-4 h-4" />
                      </div>
                      <div className="text-right">
                        <div className="font-serif text-xl font-bold text-[var(--color-primary)]">{module.stat}</div>
                        <div className="text-[8px] uppercase tracking-widest text-[var(--color-text-secondary)] font-bold">{module.statLabel}</div>
                      </div>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[var(--color-secondary)] mb-3">
                      {module.title}
                    </h3>
                    <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed mb-6 font-light flex-grow">
                      {module.desc}
                    </p>
                    <span className="text-[9px] font-bold text-[var(--color-primary)] uppercase tracking-[0.15em] flex items-center gap-2 mt-auto border-t border-[var(--color-border)] pt-4">
                      Explore Methodology <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
            
            <div className="mt-8 flex justify-center md:hidden">
              <Link href="/services" className="inline-flex items-center gap-2 text-xs font-bold text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors group">
                View All 20 Practice Areas
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Transition: Services -> Map */}
      <div className="h-[120px] bg-gradient-to-b from-[var(--surface-04)] to-[var(--surface-06)]"></div>

      {/* 5. GIS INTELLIGENCE (Surface 06 - Deep Indigo) */}
      <section className="texture-grid py-8 text-[var(--surface-01)] relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1440px] relative z-10">
          <div className="max-w-[1280px] mx-auto">
            
            <div className="max-w-2xl mb-10">
              <span className="text-[9px] font-bold tracking-[0.2em] text-[var(--color-primary)] uppercase mb-4 block">
                Proprietary Technology
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[var(--surface-01)] leading-[1.1] mb-4">
                Geospatial Intelligence Platform
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed font-light">
                Our terminal provides real-time, multi-layered analytics across 26 districts and 175 assembly constituencies in Andhra Pradesh.
              </p>
            </div>

            <div className="w-full shadow-2xl border border-[var(--color-primary)]/30 rounded-xl overflow-hidden bg-[var(--surface-06)] relative z-10">
              <APMap />
            </div>

          </div>
        </div>
      </section>

      {/* Transition: Map -> CTA (Strong Gradient) */}
      <div className="h-[150px] bg-gradient-to-b from-[var(--surface-06)] to-[var(--surface-01)]"></div>

      {/* 6. CONSULTATION CTA (Surface 01 - Pure White) */}
      <section className="bg-[var(--surface-01)] py-8 relative">
        <div className="container mx-auto px-4 max-w-[1440px] relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            
            {/* Minimal SVG Brush Stroke Divider from Logo styling */}
            <div className="w-full flex justify-center mb-10">
               <div className="w-24 h-1 bg-[var(--color-primary)] rounded-full opacity-20"></div>
            </div>

            <div className="w-12 h-12 rounded-full border border-[var(--color-primary)] flex items-center justify-center mx-auto mb-6 bg-[var(--color-primary)]/10">
              <Award className="w-5 h-5 text-[var(--color-primary)]" />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[var(--color-secondary)] mb-4">
              Architect Your Victory
            </h2>
            <p className="text-sm text-[var(--color-text-secondary)] font-light mb-8">
              Engage with our senior partners for a confidential discussion regarding your political strategy.
            </p>
            <button 
              onClick={scrollToContact}
              className="bg-[var(--color-secondary)] hover:bg-[var(--color-primary)] active:bg-[#1A4B58] text-[var(--surface-01)] px-8 py-3 text-sm font-semibold transition-all duration-300 flex items-center gap-2 mx-auto shadow-sm group cursor-pointer"
              style={{ borderRadius: 'var(--radius-button)' }}
            >
              Book Confidential Discussion
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>
      
    </div>
  );
}
