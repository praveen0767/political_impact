"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-white pt-24 pb-16 overflow-hidden">
      
      {/* Background Subtle Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="heroGrid" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 100 0 L 0 0 0 100" fill="none" stroke="#000000" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#heroGrid)"/>
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1400px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left: Editorial Typography */}
          <div className="lg:col-span-7 flex flex-col items-start pt-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="flex items-center gap-4 mb-8">
                <span className="w-12 h-px bg-[var(--color-primary)]"></span>
                <span className="font-sans text-xs font-bold tracking-[0.2em] text-slate-500 uppercase">
                  Strategic Advisory & Electoral Intelligence
                </span>
              </div>
              
              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold text-[var(--color-secondary)] tracking-tight leading-[1.05] mb-8">
                The Science of <br />
                <span className="text-[var(--color-primary)] italic font-light">Democratic</span> <br />
                Victory.
              </h1>
              
              <p className="font-sans text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mb-12 border-l-4 border-[var(--color-primary)] pl-6">
                Political Impact operates as the premier intelligence and advisory firm in India, 
                transitioning political campaigning from intuitive guesswork into a precise, 
                algorithmic, and highly measurable discipline.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <Link href="/services">
                  <button className="bg-[var(--color-secondary)] hover:bg-[var(--color-primary)] text-white px-8 py-4 rounded-full font-sans text-sm font-semibold transition-all duration-500 shadow-lg hover:shadow-xl flex items-center gap-3 group">
                    Explore Our Capabilities
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
                <Link href="/methodology" className="font-sans text-sm font-semibold text-slate-600 hover:text-[var(--color-primary)] transition-colors group flex items-center gap-2">
                  View Methodology
                  <span className="w-0 h-px bg-[var(--color-primary)] group-hover:w-8 transition-all duration-300"></span>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right: Bespoke Geometric SVG Visualization (The "Political Decision Framework") */}
          <div className="lg:col-span-5 relative h-full min-h-[500px] flex items-center justify-center">
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
              className="relative w-full aspect-square max-w-[500px]"
            >
              {/* Premium Geometric Art Piece */}
              <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
                
                {/* Background Muted Teal Circle */}
                <circle cx="200" cy="200" r="160" fill="var(--color-primary)" opacity="0.05" />
                
                {/* Rotating Outer Ring */}
                <motion.circle 
                  cx="200" cy="200" r="180" 
                  fill="none" stroke="var(--color-secondary)" strokeWidth="1" strokeDasharray="4 8" opacity="0.2"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                  style={{ transformOrigin: "200px 200px" }}
                />

                {/* The "Teal Brush" inspired arc (clean version) */}
                <motion.path 
                  d="M 200 40 A 160 160 0 0 1 360 200"
                  fill="none" stroke="var(--color-primary)" strokeWidth="4" strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
                />

                {/* Framework Polygons */}
                <motion.polygon 
                  points="200,80 304,140 304,260 200,320 96,260 96,140"
                  fill="none" stroke="var(--color-secondary)" strokeWidth="1.5"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                  style={{ transformOrigin: "200px 200px" }}
                />

                {/* Inner Data Nodes */}
                {[
                  {x: 200, y: 120}, {x: 270, y: 160}, {x: 270, y: 240}, 
                  {x: 200, y: 280}, {x: 130, y: 240}, {x: 130, y: 160}
                ].map((node, i) => (
                  <g key={i}>
                    <motion.line 
                      x1="200" y1="200" x2={node.x} y2={node.y}
                      stroke="var(--color-primary)" strokeWidth="1" opacity="0.4"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1, delay: 1 + (i * 0.1) }}
                    />
                    <motion.circle 
                      cx={node.x} cy={node.y} r="6" fill="var(--color-secondary)"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 1.5 + (i * 0.1), type: "spring" }}
                    />
                    {/* Animated data pulses */}
                    <motion.circle 
                      cx="200" cy="200" r="3" fill="var(--color-primary)"
                      animate={{ cx: node.x, cy: node.y, opacity: [1, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                    />
                  </g>
                ))}

                {/* Central Core */}
                <motion.circle 
                  cx="200" cy="200" r="20" fill="var(--color-primary)"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1, delay: 1.2, type: "spring" }}
                />
                
                {/* Text Labels */}
                <text x="215" y="115" fontSize="10" fontFamily="sans-serif" fill="#64748b" letterSpacing="1">RESEARCH</text>
                <text x="285" y="155" fontSize="10" fontFamily="sans-serif" fill="#64748b" letterSpacing="1">ANALYTICS</text>
                <text x="80" y="245" fontSize="10" fontFamily="sans-serif" fill="#64748b" letterSpacing="1">STRATEGY</text>

              </svg>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
