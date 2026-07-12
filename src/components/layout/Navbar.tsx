"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight, Building, BookOpen, Users, LineChart, Globe, Target } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  
  // Only transparent on the homepage before scrolling
  const isHomepage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { title: "Home", href: "/" },
    { title: "About Us", href: "/about" },
    { title: "Leadership", href: "/#leadership" },
    { title: "Case Studies", href: "/case-studies" },
  ];

  const consultingCapabilities = [
    { title: "Electoral Strategy", desc: "Data-driven campaign management and voter mobilization.", icon: Target, link: "/services/electoral-strategy" },
    { title: "Constituency Intelligence", desc: "Geospatial mapping and demographic analysis.", icon: Globe, link: "/services/constituency-intelligence" },
    { title: "Public Affairs", desc: "Reputation management and narrative control.", icon: Building, link: "/services/public-affairs" },
    { title: "Research & Insights", desc: "Comprehensive political and policy research.", icon: BookOpen, link: "/services/research-insights" },
    { title: "Field Operations", desc: "Grassroots organization and volunteer deployment.", icon: Users, link: "/services/field-operations" },
    { title: "Political Analytics", desc: "Predictive modeling and sentiment tracking.", icon: LineChart, link: "/services/political-analytics" },
  ];

  const navBackgroundClass = isScrolled || !isHomepage 
    ? "bg-[var(--surface-01)]/95 backdrop-blur-md border-b border-[var(--color-border)] py-2 shadow-sm" 
    : "bg-transparent py-4 border-b border-transparent";

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 font-sans ${navBackgroundClass}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1440px]">
          <div className="max-w-[1280px] mx-auto flex items-center justify-between">
            
            {/* Logo */}
            <Link href="/" className="relative z-50 flex items-center gap-3 group shrink-0">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-transparent group-hover:border-[var(--color-primary)] transition-all duration-500 bg-white">
                <img src="/main_logo.jpeg" alt="Political Impact Logo" className="w-full h-full object-cover mix-blend-multiply" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-tight text-[var(--color-secondary)] leading-none">
                  Political Impact
                </span>
                <span className="font-sans text-[8px] tracking-[0.2em] text-[var(--color-text-secondary)] uppercase mt-1 leading-none font-bold">
                  Intellectual Consulting
                </span>
              </div>
            </Link>

            {/* Desktop Navigation (Centered) */}
            <div className="hidden lg:flex flex-1 items-center justify-center gap-6 relative z-50">
              {navLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  className="font-sans text-[13px] font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-primary)] transition-colors relative group"
                >
                  {link.title}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[var(--color-primary)] transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}

              {/* Mega Dropdown Trigger */}
              <div 
                className="relative group h-full flex items-center"
                onMouseEnter={() => setActiveDropdown('services')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center gap-2 font-sans text-[13px] font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-primary)] transition-colors h-10 relative">
                  Capabilities & Advisory
                  <span className={`absolute -bottom-1 left-0 h-[2px] bg-[var(--color-primary)] transition-all duration-300 ${activeDropdown === 'services' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                </button>
              </div>
            </div>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center justify-end shrink-0 relative z-50">
              <button 
                onClick={() => {
                  document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
                  setTimeout(() => document.getElementById('name-input')?.focus(), 800);
                }}
                className="bg-[var(--color-secondary)] hover:bg-[var(--color-primary)] text-[var(--surface-01)] px-5 py-2 font-sans text-xs font-semibold transition-all duration-300 flex items-center gap-2 group cursor-pointer"
                style={{ borderRadius: 'var(--radius-button)' }}
              >
                Schedule Consultation
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden text-[var(--color-secondary)] relative z-50 p-2 shrink-0"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Enterprise Mega Dropdown (Capabilities) */}
      <AnimatePresence>
        {activeDropdown === 'services' && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="fixed top-0 left-0 w-full pt-[88px] z-40"
            onMouseEnter={() => setActiveDropdown('services')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <div className="bg-[var(--surface-01)] border-b border-[var(--color-border)] shadow-xl pb-12 pt-10">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1440px]">
                <div className="max-w-[1280px] mx-auto grid grid-cols-12 gap-12">
                  
                  {/* Strategic Overview */}
                  <div className="col-span-3 border-r border-[var(--color-border)] pr-8">
                    <h3 className="font-serif text-2xl font-bold text-[var(--color-secondary)] mb-4">Strategic Advisory</h3>
                    <p className="font-sans text-sm text-[var(--color-text-secondary)] leading-relaxed mb-8 font-light">
                      We provide comprehensive electoral intelligence and strategic consulting to political leaders, combining rigorous research with institutional credibility.
                    </p>
                    <Link href="/services" onClick={() => setActiveDropdown(null)}>
                      <button className="text-[var(--color-primary)] font-sans text-xs font-bold flex items-center gap-2 group uppercase tracking-[0.1em]">
                        Explore Full Practice
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </Link>
                  </div>

                  {/* Core Capabilities Grid */}
                  <div className="col-span-9 grid grid-cols-3 gap-x-10 gap-y-12">
                    {consultingCapabilities.map((service, idx) => (
                      <Link 
                        key={idx} 
                        href={service.link}
                        onClick={() => setActiveDropdown(null)}
                        className="group flex flex-col items-start"
                      >
                        <div className="flex items-center gap-4 mb-3">
                          <div className="w-8 h-8 rounded border border-[var(--color-border)] flex items-center justify-center text-[var(--color-secondary)] group-hover:bg-[var(--color-primary)] group-hover:text-white group-hover:border-[var(--color-primary)] transition-all duration-300">
                            <service.icon className="w-4 h-4" />
                          </div>
                          <h4 className="font-sans text-[15px] font-bold text-[var(--color-secondary)] group-hover:text-[var(--color-primary)] transition-colors">
                            {service.title}
                          </h4>
                        </div>
                        <p className="font-sans text-sm text-[var(--color-text-secondary)] leading-relaxed font-light pl-12">
                          {service.desc}
                        </p>
                      </Link>
                    ))}
                  </div>

                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[var(--surface-01)] pt-28 pb-6 px-4 flex flex-col h-screen"
          >
            <div className="flex flex-col gap-6 overflow-y-auto custom-scrollbar flex-grow px-4">
              {navLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  className="font-serif text-3xl font-bold text-[var(--color-secondary)] border-b border-[var(--color-border)] pb-4"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.title}
                </Link>
              ))}
              <Link
                href="/services"
                className="font-serif text-3xl font-bold text-[var(--color-secondary)] border-b border-[var(--color-border)] pb-4"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Capabilities & Advisory
              </Link>
            </div>
            
            <div className="mt-auto pt-6 px-4">
              <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                <button 
                  className="w-full bg-[var(--color-secondary)] text-[var(--surface-01)] py-4 font-sans font-semibold text-base shadow-sm"
                  style={{ borderRadius: 'var(--radius-button)' }}
                >
                  Schedule a Consultation
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
