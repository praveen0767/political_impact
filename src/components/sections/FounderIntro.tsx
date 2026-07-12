"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

const expertise = [
  "Election Campaign Strategy",
  "Constituency & Electoral Research",
  "Political Data Analysis",
  "Grassroots Organization",
  "Digital & Social Media Strategy",
  "Public Opinion Research",
];

export function FounderIntro() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 -mr-[20%] -mt-[10%] w-[60%] h-[120%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-60 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1440px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-[24px] overflow-hidden shadow-2xl">
              {/* Note: This should ideally be a real portrait of the founder, using a placeholder colored box for now */}
              <div className="absolute inset-0 bg-gradient-to-tr from-dark to-secondary"></div>
              <Image 
                src="/WhatsApp Image 2026-06-22 at 09.24.08.jpeg" 
                alt="Mula Sai Sampath - Founder & Chief Political Strategist" 
                fill 
                className="object-cover object-top mix-blend-luminosity opacity-80 hover:mix-blend-normal hover:opacity-100 transition-all duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-8">
                <div className="inline-block px-4 py-2 bg-primary/90 backdrop-blur-md rounded-full text-white font-inter text-xs uppercase tracking-widest font-bold mb-3">
                  Founder & Chief Strategist
                </div>
                <h3 className="font-manrope text-3xl font-bold text-white mb-1">Mula Sai Sampath</h3>
                <p className="font-inter text-gray-300">MBA, Andhra University</p>
              </div>
            </div>
            
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary rounded-full blur-[80px] opacity-20 -z-10"></div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-manrope text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Driven by a vision to <span className="text-primary">professionalize</span> political consulting.
            </h2>
            
            <div className="prose prose-lg text-muted-foreground font-inter mb-8">
              <p>
                With deep expertise in the political consulting industry since 2019, Mula Sai Sampath has partnered with leading political figures, candidates, and campaign teams across diverse electoral environments in India.
              </p>
              <p>
                Founded in Visakhapatnam, Political Impact was built to bring modern campaign techniques, cutting-edge technology, and evidence-based decision-making to the democratic process.
              </p>
            </div>

            <div className="mb-10">
              <h4 className="font-manrope font-bold text-lg text-foreground mb-4">Areas of Expertise</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {expertise.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
                    <span className="font-inter text-foreground font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <blockquote className="border-l-4 border-primary pl-6 py-2 mb-10">
              <p className="font-manrope text-xl md:text-2xl italic text-foreground leading-snug">
                "Politics is not just about winning elections—it is about understanding people, earning their trust, and creating meaningful public impact through informed leadership."
              </p>
            </blockquote>

            <Link href="/about">
              <Button className="bg-dark hover:bg-secondary text-white font-inter h-12 px-8 rounded-full">
                Read Full Biography
              </Button>
            </Link>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
