"use client";

import { motion } from "framer-motion";
import { Activity, Shield, Crosshair, Database, Terminal, Users, TrendingUp, Radio, FileText, PieChart, BarChart2 } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, LineChart, Line, Cell } from 'recharts';
import { useState, useEffect } from "react";
import { APMap } from "@/components/ui/APMap";
import Link from "next/link";

const sentimentTrends = [
  { time: 'Week 1', positive: 42, baseline: 40 },
  { time: 'Week 2', positive: 45, baseline: 40 },
  { time: 'Week 3', positive: 48, baseline: 40 },
  { time: 'Week 4', positive: 52, baseline: 40 },
  { time: 'Week 5', positive: 55, baseline: 40 },
  { time: 'Week 6', positive: 58, baseline: 40 },
  { time: 'Week 7', positive: 62, baseline: 40 },
];

const demographicAcceptance = [
  { name: '18-25', favorable: 65, neutral: 15, unfavorable: 20 },
  { name: '26-40', favorable: 45, neutral: 15, unfavorable: 40 },
  { name: '41-60', favorable: 55, neutral: 15, unfavorable: 30 },
  { name: '60+', favorable: 70, neutral: 15, unfavorable: 15 },
];

const engagementFunnel = [
  { stage: 'Awareness', count: 1500000 },
  { stage: 'Consideration', count: 850000 },
  { stage: 'Preference', count: 420000 },
  { stage: 'Intent', count: 180000 },
  { stage: 'Mobilization', count: 150000 },
];

export default function AnalyticsPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-24 pb-16 font-sans text-slate-800">
      
      {/* Executive Header */}
      <div className="container mx-auto px-4 lg:px-8 max-w-[1600px] mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-200 pb-6 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-1 bg-[var(--color-primary)]"></span>
              <span className="font-sans text-xs font-bold tracking-[0.2em] text-slate-500 uppercase">
                Political Impact Insights
              </span>
            </div>
            <h1 className="font-serif text-3xl md:text-5xl font-bold text-[var(--color-secondary)] tracking-tight">
              Executive Intelligence Report
            </h1>
          </div>
          <div className="flex gap-4">
            <Link href="/contact">
              <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-md text-sm font-semibold hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Request Detailed Assessment
              </button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 max-w-[1600px]">
        
        {/* KPI Executive Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: "Campaign Readiness Overview", value: "Optimal", desc: "Based on 26 district assessments", icon: TrendingUp },
            { label: "Public Sentiment Summary", value: "68.4%", desc: "Positive variance from baseline", icon: PieChart },
            { label: "Field Operations Capacity", value: "142,390", desc: "Active grassroots volunteers", icon: Users },
            { label: "Survey Progress", value: "85.2%", desc: "Constituency sampling complete", icon: BarChart2 },
          ].map((metric, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6, ease: "easeOut" }}
              className="bg-white border border-slate-200 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110">
                <metric.icon className="w-16 h-16 text-[var(--color-primary)]" />
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-slate-50 border border-slate-100 rounded-full text-[var(--color-secondary)]">
                  <metric.icon className="w-4 h-4" />
                </div>
                <h3 className="font-sans text-sm font-bold text-slate-600 uppercase tracking-wider">{metric.label}</h3>
              </div>
              <div className="text-3xl font-serif font-bold text-[var(--color-secondary)] mb-2">{metric.value}</div>
              <div className="text-sm font-sans text-slate-500 font-light">{metric.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Core Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Analytics Area (Map + Timeline) */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            
            {/* GIS Integration */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="font-serif text-2xl font-bold text-[var(--color-secondary)]">Constituency Assessment</h3>
                <span className="text-xs font-sans font-bold text-slate-500 uppercase tracking-widest">
                  Live Geospatial Data
                </span>
              </div>
              <div className="w-full">
                <APMap />
              </div>
            </motion.div>

            {/* Public Opinion Trends */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm h-[300px]"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-serif text-2xl font-bold text-[var(--color-secondary)]">Public Opinion Trends</h3>
                <div className="flex gap-4 text-xs font-sans font-bold uppercase tracking-widest text-slate-500">
                  <span className="flex items-center gap-2"><span className="w-2 h-2 bg-[var(--color-primary)] rounded-full"></span>Favorable Sentiment</span>
                  <span className="flex items-center gap-2"><span className="w-2 h-2 bg-slate-200 rounded-full"></span>Historical Baseline</span>
                </div>
              </div>
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sentimentTrends} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorSentiment" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="time" stroke="#cbd5e1" tick={{fill: '#64748B', fontSize: 11, fontFamily: 'sans-serif', fontWeight: 600}} axisLine={false} tickLine={false} />
                    <YAxis stroke="#cbd5e1" tick={{fill: '#64748B', fontSize: 11, fontFamily: 'sans-serif', fontWeight: 600}} axisLine={false} tickLine={false} />
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', borderColor: '#e2e8f0', color: '#1e293b', fontSize: '12px', fontFamily: 'sans-serif', borderRadius: '4px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      itemStyle={{ color: 'var(--color-secondary)', fontWeight: 700 }}
                    />
                    <Area type="monotone" dataKey="positive" stroke="var(--color-primary)" fill="url(#colorSentiment)" strokeWidth={2.5} />
                    <Line type="monotone" dataKey="baseline" stroke="#cbd5e1" strokeWidth={2} dot={false} strokeDasharray="5 5" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </div>

          {/* Right Sidebar: Funnels & Matrices */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            
            {/* Stakeholder Engagement */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}
              className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm h-[350px]"
            >
              <h3 className="font-serif text-2xl font-bold text-[var(--color-secondary)] mb-2">Stakeholder Engagement</h3>
              <p className="text-sm font-sans text-slate-500 mb-6 font-light">Voter journey from initial consideration to mobilization.</p>
              
              <div className="h-[230px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={engagementFunnel} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="stage" type="category" stroke="#64748B" tick={{fontSize: 11, fontFamily: 'sans-serif', fontWeight: 600}} width={90} axisLine={false} tickLine={false} />
                    <Tooltip 
                      cursor={{fill: '#f8fafc'}}
                      contentStyle={{ backgroundColor: '#fff', borderColor: '#e2e8f0', color: '#1e293b', fontSize: '12px', fontFamily: 'sans-serif', borderRadius: '4px' }}
                      formatter={(value: any) => new Intl.NumberFormat('en-IN').format(Number(value || 0))}
                    />
                    <Bar dataKey="count" fill="var(--color-secondary)" radius={[0, 2, 2, 0]}>
                      {
                        engagementFunnel.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === engagementFunnel.length - 1 ? "var(--color-primary)" : `var(--color-secondary)`} opacity={1 - (index * 0.15)} />
                        ))
                      }
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Demographic Assessment */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}
              className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm h-[350px]"
            >
              <h3 className="font-serif text-2xl font-bold text-[var(--color-secondary)] mb-2">Demographic Analysis</h3>
              <p className="text-sm font-sans text-slate-500 mb-6 font-light">Favorable sentiment distribution across key age cohorts.</p>
              
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={demographicAcceptance} layout="vertical" margin={{ top: 0, right: 0, left: 10, bottom: 0 }}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" stroke="#64748B" tick={{fill: '#64748B', fontSize: 11, fontFamily: 'sans-serif', fontWeight: 600}} width={50} axisLine={false} tickLine={false} />
                    <Tooltip 
                      cursor={{fill: '#f8fafc'}}
                      contentStyle={{ backgroundColor: '#fff', borderColor: '#e2e8f0', color: '#1e293b', fontSize: '12px', fontFamily: 'sans-serif', borderRadius: '4px' }}
                    />
                    <Bar dataKey="favorable" stackId="a" fill="var(--color-primary)" barSize={20} />
                    <Bar dataKey="neutral" stackId="a" fill="#e2e8f0" />
                    <Bar dataKey="unfavorable" stackId="a" fill="var(--color-secondary)" radius={[0, 2, 2, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-between mt-4 text-[10px] font-sans font-bold uppercase tracking-widest text-slate-500 border-t border-slate-100 pt-4">
                <span className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-sm bg-[var(--color-primary)]"></div>Favorable</span>
                <span className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-sm bg-slate-200"></div>Neutral</span>
                <span className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-sm bg-[var(--color-secondary)]"></div>Unfavorable</span>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </div>
  );
}
