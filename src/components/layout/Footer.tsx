"use client";

import { useState, FormEvent } from "react";
import { Mail, Phone, MapPin, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { ContactForm } from "../ui/ContactForm";

export function Footer() {

  return (
    <footer id="contact-section" className="bg-[var(--surface-06)] text-[var(--surface-01)] pt-8 font-sans relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[var(--color-primary)]/10 blur-[120px] rounded-full pointer-events-none transform translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1400px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          
          {/* Left: Company Info & Quick Links */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            
            {/* Branding */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-transparent group-hover:border-[var(--color-primary)] transition-all duration-500 bg-white">
                  <img src="/main_logo.jpeg" alt="Political Impact Logo" className="w-full h-full object-cover mix-blend-multiply" />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-2xl font-bold tracking-tight text-[var(--surface-01)] leading-none">
                    Political Impact
                  </span>
                  <span className="font-sans text-[9px] tracking-[0.1em] text-[var(--color-primary)] uppercase mt-0.5 leading-none font-medium">
                    Intellectual Consulting
                  </span>
                </div>
              </div>
              <p className="font-sans text-slate-300 text-xs leading-relaxed max-w-sm font-light">
                India's premier electoral intelligence and strategic advisory firm based in Visakhapatnam. We architect strategies that define democratic outcomes through rigorous research and absolute confidentiality.
              </p>
            </div>

            {/* Direct Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a href="mailto:sampathmula912@gmail.com" className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center border border-[var(--color-primary)]/30 group-hover:bg-[var(--color-primary)]/20 transition-colors">
                  <Mail className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] font-bold tracking-wider text-[var(--color-primary)] uppercase">Direct Email</span>
                  <span className="text-xs font-semibold text-slate-200">sampathmula912@gmail.com</span>
                </div>
              </a>
              <a href="tel:+919059755856" className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center border border-[var(--color-primary)]/30 group-hover:bg-[var(--color-primary)]/20 transition-colors">
                  <Phone className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] font-bold tracking-wider text-[var(--color-primary)] uppercase">Partner Desk</span>
                  <span className="text-xs font-semibold text-slate-200">+91 9059755856</span>
                </div>
              </a>
              <div className="flex items-center gap-3 group sm:col-span-2">
                <div className="w-8 h-8 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center border border-[var(--color-primary)]/30 group-hover:bg-[var(--color-primary)]/20 transition-colors shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] font-bold tracking-wider text-[var(--color-primary)] uppercase">Headquarters</span>
                  <span className="text-xs font-semibold text-slate-200">9-1-44/6 UMA arcade, new resapuvanipalem, Vishakapatnam, Andhra Pradesh</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-4 border-t border-[var(--color-primary)]/20 w-fit">
              <a href="https://www.linkedin.com/in/sampath-mula-26b49b23a?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center border border-[var(--color-primary)]/30 hover:bg-[var(--color-primary)]/20 transition-all group">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-[var(--color-primary)] group-hover:scale-110 transition-transform"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="https://www.instagram.com/sampath_mula?igsh=NnNvMm0yeDQwbTJh" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center border border-[var(--color-primary)]/30 hover:bg-[var(--color-primary)]/20 transition-all group">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-[var(--color-primary)] group-hover:scale-110 transition-transform"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-6 flex justify-end">
            <div className="bg-[var(--surface-01)]/5 border border-[var(--color-primary)]/20 p-8 backdrop-blur-sm w-full max-w-xl relative min-h-[380px] flex flex-col justify-center" style={{ borderRadius: 'var(--radius-card)' }}>
              <div className="mb-8">
                <h3 className="font-serif text-2xl font-bold text-[var(--surface-01)] mb-1">Confidential Consultation</h3>
                <p className="text-sm text-slate-400 font-light">Secure transmission directly to managing partners.</p>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[var(--color-primary)]/20 pt-6 pb-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] text-slate-500 font-light tracking-wide text-center md:text-left">
            © {new Date().getFullYear()} Political Impact. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-semibold text-slate-500 hover:text-[var(--color-primary)] transition-colors cursor-pointer">Privacy Policy</span>
            <span className="text-[10px] font-semibold text-slate-500 hover:text-[var(--color-primary)] transition-colors cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
