"use client";

import { notFound } from "next/navigation";
import { services } from "@/data/services";
import { ArrowLeft, Cpu, Activity, Database, Crosshair, Network, Shield, Hexagon } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { use, useState, useEffect } from "react";

export default function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const service = services.find((s) => s.slug === resolvedParams.slug);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!service) {
    notFound();
  }

  // Generate a custom Premium Consulting SVG Visualization
  const renderVisualization = () => {
    if (!mounted) return null;

    const type = service.slug.includes('research') ? 'data-lake' 
               : service.slug.includes('reputation') ? 'defense-shield'
               : service.slug.includes('grassroots') ? 'network-graph'
               : 'ai-core';

    if (type === 'data-lake') {
      return (
        <div className="relative w-full h-full flex flex-col items-center justify-center min-h-[400px] bg-slate-50">
          <div className="absolute top-6 left-6 text-xs font-bold text-[var(--color-primary)] uppercase tracking-widest font-sans">Research Methodology</div>
          <svg viewBox="0 0 300 300" className="w-64 h-64">
            {/* Geometric Data Layers */}
            <motion.rect x="50" y="200" width="200" height="40" fill="none" stroke="var(--color-secondary)" strokeWidth="1.5" />
            <motion.rect x="70" y="140" width="160" height="40" fill="none" stroke="var(--color-primary)" strokeWidth="1.5" />
            <motion.rect x="90" y="80" width="120" height="40" fill="var(--color-primary)" opacity="0.1" stroke="var(--color-primary)" strokeWidth="1.5" />
            
            {/* Connecting Lines */}
            <line x1="150" y1="120" x2="150" y2="140" stroke="var(--color-secondary)" strokeWidth="1.5" />
            <line x1="150" y1="180" x2="150" y2="200" stroke="var(--color-secondary)" strokeWidth="1.5" />
            
            {/* Animated Data Points */}
            {[...Array(6)].map((_, i) => (
              <motion.circle 
                key={i} cx={100 + (i * 20)} cy={220} r="3" fill="var(--color-primary)"
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
              />
            ))}
            
            <text x="150" y="105" textAnchor="middle" fontSize="10" fontFamily="sans-serif" fill="var(--color-secondary)" letterSpacing="1" fontWeight="bold">SYNTHESIS</text>
            <text x="150" y="165" textAnchor="middle" fontSize="10" fontFamily="sans-serif" fill="var(--color-secondary)" letterSpacing="1" fontWeight="bold">ANALYSIS</text>
            <text x="150" y="225" textAnchor="middle" fontSize="10" fontFamily="sans-serif" fill="var(--color-secondary)" letterSpacing="1" fontWeight="bold">COLLECTION</text>
          </svg>
        </div>
      );
    }
    
    if (type === 'defense-shield') {
      return (
        <div className="relative w-full h-full flex flex-col items-center justify-center min-h-[400px] bg-slate-50">
          <div className="absolute top-6 left-6 text-xs font-bold text-[var(--color-primary)] uppercase tracking-widest font-sans">Reputation Matrix</div>
          <svg viewBox="0 0 300 300" className="w-64 h-64">
            {/* Muted Teal Circle Base */}
            <circle cx="150" cy="150" r="100" fill="var(--color-primary)" opacity="0.05" />
            
            {/* Shield Framework */}
            <motion.path 
              d="M 150 40 L 230 70 L 230 150 C 230 210 150 250 150 250 C 150 250 70 210 70 150 L 70 70 Z" 
              fill="none" stroke="var(--color-secondary)" strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
            
            {/* Inner Hexagon */}
            <motion.polygon 
              points="150,90 190,110 190,160 150,180 110,160 110,110" 
              fill="var(--color-primary)" opacity="0.1" stroke="var(--color-primary)" strokeWidth="1.5"
              animate={{ rotate: 360 }}
              style={{ transformOrigin: '150px 140px' }}
              transition={{ duration: 40, ease: "linear", repeat: Infinity }}
            />
            
            {/* Center Node */}
            <circle cx="150" cy="135" r="4" fill="var(--color-secondary)" />
          </svg>
        </div>
      );
    }

    if (type === 'network-graph') {
      return (
        <div className="relative w-full h-full flex flex-col items-center justify-center min-h-[400px] bg-slate-50">
          <div className="absolute top-6 left-6 text-xs font-bold text-[var(--color-primary)] uppercase tracking-widest font-sans">Operational Topology</div>
          <svg viewBox="0 0 300 300" className="w-64 h-64">
            {/* Core Node */}
            <circle cx="150" cy="150" r="12" fill="var(--color-secondary)" />
            
            {/* Geometric Network */}
            {[
              {x: 80, y: 80}, {x: 220, y: 80}, {x: 80, y: 220}, {x: 220, y: 220},
              {x: 150, y: 60}, {x: 150, y: 240}, {x: 60, y: 150}, {x: 240, y: 150}
            ].map((node, i) => (
              <g key={i}>
                <motion.line 
                  x1="150" y1="150" x2={node.x} y2={node.y} 
                  stroke="var(--color-primary)" strokeWidth="1" opacity="0.4"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, delay: i * 0.1, ease: "easeOut" }}
                />
                <motion.circle 
                  cx={node.x} cy={node.y} r="6" fill="var(--color-primary)"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: i * 0.1 + 1 }}
                />
              </g>
            ))}
            
            {/* Outer connecting ring */}
            <circle cx="150" cy="150" r="110" fill="none" stroke="var(--color-secondary)" strokeWidth="1" strokeDasharray="4 8" opacity="0.2" className="animate-[spin_40s_linear_infinite]" style={{ transformOrigin: '150px 150px' }} />
          </svg>
        </div>
      );
    }

    // Default Intelligence Core
    return (
      <div className="relative w-full h-full flex flex-col items-center justify-center min-h-[400px] bg-slate-50">
        <div className="absolute top-6 left-6 text-xs font-bold text-[var(--color-primary)] uppercase tracking-widest font-sans">Strategic Intelligence Core</div>
        <svg viewBox="0 0 300 300" className="w-64 h-64">
          <motion.circle cx="150" cy="150" r="100" fill="none" stroke="var(--color-secondary)" strokeWidth="1" strokeDasharray="2 6" animate={{ rotate: 360 }} style={{ transformOrigin: '150px 150px' }} transition={{ duration: 60, ease: "linear", repeat: Infinity }} />
          <motion.circle cx="150" cy="150" r="70" fill="none" stroke="var(--color-primary)" strokeWidth="2" animate={{ rotate: -360 }} style={{ transformOrigin: '150px 150px' }} transition={{ duration: 40, ease: "linear", repeat: Infinity }} />
          <circle cx="150" cy="150" r="40" fill="var(--color-primary)" opacity="0.1" />
          
          <motion.polygon 
            points="150,115 180,170 120,170" 
            fill="none" stroke="var(--color-secondary)" strokeWidth="2"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.5 }}
          />
          <circle cx="150" cy="145" r="4" fill="var(--color-secondary)" />
        </svg>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white pt-24 pb-24 font-sans text-slate-800">
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1400px]">
        
        {/* Navigation / Breadcrumb */}
        <div className="flex items-center gap-3 mb-12 border-b border-slate-200 pb-4">
          <Link href="/services" className="text-slate-500 hover:text-[var(--color-primary)] transition-colors flex items-center gap-2 text-xs font-bold tracking-widest uppercase group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Capabilities Directory
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-[var(--color-secondary)] text-xs font-bold tracking-widest uppercase">{service.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Main Content (Editorial Layout) */}
          <div className="lg:col-span-7 flex flex-col">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}>
              
              <div className="flex items-center gap-4 mb-8">
                <span className="w-8 h-1 bg-[var(--color-primary)]"></span>
                <span className="font-sans text-xs font-bold tracking-[0.2em] text-slate-500 uppercase">
                  Service Protocol
                </span>
              </div>

              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-secondary)] mb-10 tracking-tight leading-[1.1]">
                {service.title}
              </h1>
              
              <div className="mb-12">
                <p className="font-sans text-xl md:text-2xl text-slate-600 leading-relaxed font-light">
                  {service.description}
                </p>
              </div>

              <div className="space-y-8">
                <h3 className="font-serif text-2xl font-bold text-[var(--color-secondary)] border-b border-slate-200 pb-4 mb-6">Strategic Execution</h3>
                <div className="font-sans text-lg text-slate-600 leading-relaxed space-y-6">
                  {service.content.split('\n').map((paragraph, idx) => (
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1, duration: 0.5 }}
                      key={idx} 
                      className="flex gap-6"
                    >
                      <div className="mt-1.5 shrink-0">
                        <div className="w-2 h-2 rounded-full bg-[var(--color-primary)]"></div>
                      </div>
                      <div className="font-light text-slate-700">
                        {paragraph}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

            </motion.div>
          </div>

          {/* Right Sidebar - Custom Graphic & Telemetry */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Dynamic Custom SVG Visualization */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="border border-slate-200 rounded-xl flex flex-col overflow-hidden shadow-sm"
            >
              {renderVisualization()}
            </motion.div>

            {/* Capability Metrics */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="bg-slate-50 border border-slate-200 rounded-xl p-8"
            >
              <h3 className="font-sans text-xs font-bold text-[var(--color-secondary)] uppercase tracking-widest border-b border-slate-200 pb-4 mb-6">
                Delivery Metrics
              </h3>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between font-sans text-sm font-semibold text-slate-600 mb-2">
                    <span>Precision Rate</span>
                    <span className="text-[var(--color-primary)]">98.4%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: '98.4%' }} transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }} className="h-full bg-[var(--color-primary)]"></motion.div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-sans text-sm font-semibold text-slate-600 mb-2">
                    <span>Institutional Coverage</span>
                    <span className="text-[var(--color-secondary)]">100%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1.5, delay: 0.7, ease: "easeOut" }} className="h-full bg-[var(--color-secondary)]"></motion.div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Action Button */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}>
              <Link href="/contact" className="block w-full group">
                <button className="w-full bg-white hover:bg-slate-50 border border-slate-200 text-[var(--color-secondary)] py-5 rounded-xl font-sans text-sm font-bold uppercase tracking-widest transition-all shadow-sm flex items-center justify-center gap-3">
                  Engage Practice
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </motion.div>

          </div>

        </div>
      </div>
    </div>
  );
}
