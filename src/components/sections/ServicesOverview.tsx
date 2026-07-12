"use client";

import { motion } from "framer-motion";
import { Activity, Globe, Map, LayoutDashboard, FileText, Users, Megaphone, MonitorSmartphone } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const mainServices = [
  {
    title: "Election Campaign Management",
    description: "End-to-end campaign planning, war room operations, and polling day management.",
    icon: Activity,
    href: "/services/election-campaign-management",
  },
  {
    title: "Political Strategy & Advisory",
    description: "Landscape assessment, coalition strategy, and crisis management planning.",
    icon: Globe,
    href: "/services/political-strategy-advisory",
  },
  {
    title: "GIS & Electoral Mapping",
    description: "Geospatial layers, booth-level analysis, and swing voter identification.",
    icon: Map,
    href: "/services/gis-electoral-mapping",
  },
  {
    title: "Data Analytics & Technology",
    description: "AI-assisted voter insights, predictive modelling, and digital dashboards.",
    icon: LayoutDashboard,
    href: "/services/data-analytics-technology",
  },
  {
    title: "Public Policy & Governance",
    description: "Policy research, impact assessments, and government programme evaluation.",
    icon: FileText,
    href: "/services/public-policy-governance",
  },
  {
    title: "Grassroots Operations",
    description: "Booth management, cadre training, and community engagement programmes.",
    icon: Users,
    href: "/services/grassroots-field-operations",
  },
  {
    title: "Political Communication",
    description: "Campaign messaging, narrative development, and media relations.",
    icon: Megaphone,
    href: "/services/political-communication",
  },
  {
    title: "Digital Campaigning",
    description: "Social media strategy, WhatsApp management, and online reputation.",
    icon: MonitorSmartphone,
    href: "/services/digital-campaigning",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function ServicesOverview() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1440px]">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-manrope text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive Political Consulting Solutions
            </h2>
            <p className="font-inter text-muted-foreground text-lg">
              From booth-level planning to statewide election strategy, we deliver integrated services combining research, technology, and grassroots organisation.
            </p>
          </div>
          <Link href="/services">
            <Button variant="outline" className="rounded-full border-border text-foreground hover:bg-muted font-inter px-6">
              View All 20 Services
            </Button>
          </Link>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {mainServices.map((service, index) => (
            <motion.div key={index} variants={item}>
              <Link href={service.href} className="block h-full group">
                <Card className="h-full border-border bg-card hover:border-primary/50 hover:shadow-lg transition-all duration-300 rounded-[16px] overflow-hidden relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-transparent group-hover:bg-primary transition-colors duration-300" />
                  <CardContent className="p-8 flex flex-col h-full">
                    <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary/10 transition-transform duration-300">
                      <service.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-manrope text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="font-inter text-muted-foreground text-sm leading-relaxed flex-grow">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
}
