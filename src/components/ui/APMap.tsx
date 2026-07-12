"use client";

import React, { useState, useEffect, useRef } from "react";
import { ComposableMap, Geographies, Geography, ZoomableGroup, Marker } from "react-simple-maps";
import { motion, AnimatePresence } from "framer-motion";
import { geoCentroid } from "d3-geo";
import { 
  Layers, Search, Download, Maximize2, Compass, Minus, Plus, 
  RotateCcw, Map as MapIcon, Database, BarChart3, Radio, FileText, 
  Users, CheckCircle2, ChevronRight, Briefcase
} from "lucide-react";

const geoUrl = "/ap-districts.geojson";

// Master data set for all layers (Simulated at district level per implementation plan)
const districtMasterData: Record<string, any> = {
  // Region 1: North Andhra
  "Srikakulam": { political: { sentiment: 65, swing: 2.1, dominantParty: "TDP" }, research: { completedSurveys: 12500, marginOfError: 2.1 }, development: { indexScore: 68, activeProjects: 14 }, population: { density: 450, total: "2.7M", youth: "42%" }, survey: { coverage: 85, lastUpdated: "2 days ago" }, campaign: { activeVolunteers: 1200, eventsPlanned: 5 } },
  "Parvathipuram Manyam": { political: { sentiment: 42, swing: -1.5, dominantParty: "YSRCP" }, research: { completedSurveys: 5200, marginOfError: 3.8 }, development: { indexScore: 45, activeProjects: 6 }, population: { density: 150, total: "0.9M", youth: "38%" }, survey: { coverage: 60, lastUpdated: "5 days ago" }, campaign: { activeVolunteers: 400, eventsPlanned: 1 } },
  "Vizianagaram": { political: { sentiment: 45, swing: -1.2, dominantParty: "YSRCP" }, research: { completedSurveys: 9800, marginOfError: 3.2 }, development: { indexScore: 55, activeProjects: 8 }, population: { density: 380, total: "2.3M", youth: "39%" }, survey: { coverage: 65, lastUpdated: "5 days ago" }, campaign: { activeVolunteers: 850, eventsPlanned: 2 } },
  "Visakhapatnam": { political: { sentiment: 82, swing: 4.5, dominantParty: "TDP" }, research: { completedSurveys: 35000, marginOfError: 1.1 }, development: { indexScore: 92, activeProjects: 45 }, population: { density: 1200, total: "4.5M", youth: "48%" }, survey: { coverage: 98, lastUpdated: "1 hr ago" }, campaign: { activeVolunteers: 4500, eventsPlanned: 12 } },
  "Alluri Sitharama Raju": { political: { sentiment: 55, swing: 1.2, dominantParty: "TDP" }, research: { completedSurveys: 4100, marginOfError: 4.1 }, development: { indexScore: 40, activeProjects: 5 }, population: { density: 110, total: "0.9M", youth: "40%" }, survey: { coverage: 55, lastUpdated: "1 week ago" }, campaign: { activeVolunteers: 350, eventsPlanned: 1 } },
  "Anakapalli": { political: { sentiment: 60, swing: 2.5, dominantParty: "TDP" }, research: { completedSurveys: 11000, marginOfError: 2.4 }, development: { indexScore: 70, activeProjects: 15 }, population: { density: 500, total: "1.8M", youth: "41%" }, survey: { coverage: 78, lastUpdated: "2 days ago" }, campaign: { activeVolunteers: 1100, eventsPlanned: 4 } },

  // Region 2: Godavari
  "Kakinada": { political: { sentiment: 75, swing: 3.5, dominantParty: "JSP" }, research: { completedSurveys: 18000, marginOfError: 1.5 }, development: { indexScore: 82, activeProjects: 22 }, population: { density: 600, total: "2.1M", youth: "43%" }, survey: { coverage: 88, lastUpdated: "1 day ago" }, campaign: { activeVolunteers: 2100, eventsPlanned: 8 } },
  "East Godavari": { political: { sentiment: 68, swing: 2.8, dominantParty: "TDP" }, research: { completedSurveys: 16500, marginOfError: 1.8 }, development: { indexScore: 78, activeProjects: 18 }, population: { density: 550, total: "1.9M", youth: "42%" }, survey: { coverage: 85, lastUpdated: "3 days ago" }, campaign: { activeVolunteers: 1800, eventsPlanned: 6 } },
  "Dr. B.R. Ambedkar Konaseema": { political: { sentiment: 72, swing: 3.0, dominantParty: "JSP" }, research: { completedSurveys: 14000, marginOfError: 2.0 }, development: { indexScore: 75, activeProjects: 12 }, population: { density: 700, total: "1.7M", youth: "41%" }, survey: { coverage: 82, lastUpdated: "2 days ago" }, campaign: { activeVolunteers: 1500, eventsPlanned: 5 } },
  "Eluru": { political: { sentiment: 62, swing: 1.8, dominantParty: "TDP" }, research: { completedSurveys: 15000, marginOfError: 1.9 }, development: { indexScore: 72, activeProjects: 16 }, population: { density: 480, total: "2.0M", youth: "40%" }, survey: { coverage: 80, lastUpdated: "4 days ago" }, campaign: { activeVolunteers: 1400, eventsPlanned: 4 } },
  "West Godavari": { political: { sentiment: 66, swing: 2.2, dominantParty: "TDP" }, research: { completedSurveys: 15500, marginOfError: 1.8 }, development: { indexScore: 76, activeProjects: 19 }, population: { density: 510, total: "1.8M", youth: "41%" }, survey: { coverage: 84, lastUpdated: "2 days ago" }, campaign: { activeVolunteers: 1600, eventsPlanned: 5 } },

  // Region 3: Krishna & Guntur
  "NTR": { political: { sentiment: 80, swing: 4.0, dominantParty: "TDP" }, research: { completedSurveys: 25000, marginOfError: 1.2 }, development: { indexScore: 88, activeProjects: 32 }, population: { density: 850, total: "2.2M", youth: "45%" }, survey: { coverage: 95, lastUpdated: "12 hrs ago" }, campaign: { activeVolunteers: 3200, eventsPlanned: 10 } },
  "Krishna": { political: { sentiment: 70, swing: 2.5, dominantParty: "TDP" }, research: { completedSurveys: 17000, marginOfError: 1.7 }, development: { indexScore: 78, activeProjects: 20 }, population: { density: 600, total: "1.7M", youth: "42%" }, survey: { coverage: 86, lastUpdated: "1 day ago" }, campaign: { activeVolunteers: 1900, eventsPlanned: 6 } },
  "Palnadu": { political: { sentiment: 58, swing: 1.5, dominantParty: "YSRCP" }, research: { completedSurveys: 12000, marginOfError: 2.3 }, development: { indexScore: 65, activeProjects: 14 }, population: { density: 420, total: "2.0M", youth: "40%" }, survey: { coverage: 75, lastUpdated: "3 days ago" }, campaign: { activeVolunteers: 1100, eventsPlanned: 3 } },
  "Guntur": { political: { sentiment: 78, swing: 3.8, dominantParty: "TDP" }, research: { completedSurveys: 28000, marginOfError: 1.3 }, development: { indexScore: 86, activeProjects: 28 }, population: { density: 900, total: "2.1M", youth: "44%" }, survey: { coverage: 92, lastUpdated: "1 day ago" }, campaign: { activeVolunteers: 2800, eventsPlanned: 9 } },
  "Bapatla": { political: { sentiment: 60, swing: 1.7, dominantParty: "TDP" }, research: { completedSurveys: 11500, marginOfError: 2.5 }, development: { indexScore: 68, activeProjects: 12 }, population: { density: 450, total: "1.6M", youth: "39%" }, survey: { coverage: 78, lastUpdated: "4 days ago" }, campaign: { activeVolunteers: 1050, eventsPlanned: 3 } },
  "Prakasam": { political: { sentiment: 64, swing: 2.0, dominantParty: "TDP" }, research: { completedSurveys: 14500, marginOfError: 2.1 }, development: { indexScore: 70, activeProjects: 18 }, population: { density: 350, total: "2.3M", youth: "40%" }, survey: { coverage: 82, lastUpdated: "2 days ago" }, campaign: { activeVolunteers: 1500, eventsPlanned: 5 } },
  "SPSR Nellore": { political: { sentiment: 66, swing: 2.4, dominantParty: "TDP" }, research: { completedSurveys: 16000, marginOfError: 1.9 }, development: { indexScore: 74, activeProjects: 21 }, population: { density: 400, total: "2.5M", youth: "41%" }, survey: { coverage: 85, lastUpdated: "1 day ago" }, campaign: { activeVolunteers: 1700, eventsPlanned: 6 } },

  // Region 4: Rayalaseema
  "Kurnool": { political: { sentiment: 52, swing: 0.5, dominantParty: "YSRCP" }, research: { completedSurveys: 13500, marginOfError: 2.2 }, development: { indexScore: 62, activeProjects: 15 }, population: { density: 380, total: "2.3M", youth: "40%" }, survey: { coverage: 74, lastUpdated: "3 days ago" }, campaign: { activeVolunteers: 1250, eventsPlanned: 4 } },
  "Nandyal": { political: { sentiment: 50, swing: -0.5, dominantParty: "YSRCP" }, research: { completedSurveys: 11000, marginOfError: 2.6 }, development: { indexScore: 58, activeProjects: 12 }, population: { density: 320, total: "1.8M", youth: "39%" }, survey: { coverage: 70, lastUpdated: "5 days ago" }, campaign: { activeVolunteers: 950, eventsPlanned: 3 } },
  "Anantapur": { political: { sentiment: 68, swing: 2.8, dominantParty: "TDP" }, research: { completedSurveys: 18000, marginOfError: 1.7 }, development: { indexScore: 75, activeProjects: 22 }, population: { density: 420, total: "2.2M", youth: "42%" }, survey: { coverage: 86, lastUpdated: "1 day ago" }, campaign: { activeVolunteers: 1850, eventsPlanned: 7 } },
  "Sri Sathya Sai": { political: { sentiment: 62, swing: 1.5, dominantParty: "TDP" }, research: { completedSurveys: 12500, marginOfError: 2.3 }, development: { indexScore: 66, activeProjects: 14 }, population: { density: 350, total: "1.8M", youth: "40%" }, survey: { coverage: 76, lastUpdated: "2 days ago" }, campaign: { activeVolunteers: 1150, eventsPlanned: 4 } },
  "YSR Kadapa": { political: { sentiment: 40, swing: -2.5, dominantParty: "YSRCP" }, research: { completedSurveys: 14000, marginOfError: 2.1 }, development: { indexScore: 60, activeProjects: 16 }, population: { density: 380, total: "2.1M", youth: "39%" }, survey: { coverage: 78, lastUpdated: "3 days ago" }, campaign: { activeVolunteers: 1300, eventsPlanned: 5 } },
  "Annamayya": { political: { sentiment: 48, swing: -1.0, dominantParty: "YSRCP" }, research: { completedSurveys: 10500, marginOfError: 2.5 }, development: { indexScore: 58, activeProjects: 11 }, population: { density: 340, total: "1.7M", youth: "39%" }, survey: { coverage: 72, lastUpdated: "4 days ago" }, campaign: { activeVolunteers: 900, eventsPlanned: 2 } },
  "Tirupati": { political: { sentiment: 72, swing: 3.2, dominantParty: "TDP" }, research: { completedSurveys: 22000, marginOfError: 1.4 }, development: { indexScore: 84, activeProjects: 26 }, population: { density: 550, total: "2.2M", youth: "43%" }, survey: { coverage: 90, lastUpdated: "12 hrs ago" }, campaign: { activeVolunteers: 2400, eventsPlanned: 8 } },
  "Chittoor": { political: { sentiment: 65, swing: 2.0, dominantParty: "TDP" }, research: { completedSurveys: 15500, marginOfError: 1.9 }, development: { indexScore: 72, activeProjects: 18 }, population: { density: 460, total: "1.9M", youth: "41%" }, survey: { coverage: 82, lastUpdated: "2 days ago" }, campaign: { activeVolunteers: 1600, eventsPlanned: 6 } },

  // Default fallback for any unmatched geojson properties
  "DEFAULT": {
    political: { sentiment: 50, swing: 0, dominantParty: "Mixed" },
    research: { completedSurveys: 10000, marginOfError: 2.5 },
    development: { indexScore: 60, activeProjects: 10 },
    population: { density: 400, total: "2.0M", youth: "40%" },
    survey: { coverage: 70, lastUpdated: "3 days ago" },
    campaign: { activeVolunteers: 1000, eventsPlanned: 3 }
  }
};

const mapLayers = [
  { id: 'political', name: 'Political Landscape', icon: BarChart3 },
  { id: 'survey', name: 'Survey Operations', icon: Radio },
  { id: 'population', name: 'Demographics', icon: Users },
  { id: 'campaign', name: 'Field Campaign', icon: Briefcase },
  { id: 'research', name: 'Research Intel', icon: FileText },
  { id: 'development', name: 'Dev Index', icon: Database },
];

export function APMap() {
  const [activeLayer, setActiveLayer] = useState('political');
  const [tooltipData, setTooltipData] = useState<{name: string, pos: {x: number, y: number}, data: any} | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [center, setCenter] = useState<[number, number]>([80.5, 16.5]);
  const [isMounted, setIsMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => setIsMounted(true), []);

  if (!isMounted) return null;

  // Zoom controls
  const handleZoomIn = () => setZoomLevel(prev => Math.min(prev * 1.5, 8));
  const handleZoomOut = () => setZoomLevel(prev => Math.max(prev / 1.5, 1));
  const handleReset = () => {
    setZoomLevel(1);
    setCenter([80.5, 16.5]);
    setSelectedDistrict(null);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement && containerRef.current) {
      containerRef.current.requestFullscreen().catch(err => console.log(err));
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  };

  return (
    <div ref={containerRef} className="relative w-full h-[800px] bg-[#F1F5F9] rounded-[20px] overflow-hidden border border-[var(--color-border)] shadow-sm flex font-sans">
      
      {/* LEFT PANEL: Advanced Layer Switcher & Search (The 40% in 60/40 rule, technically ~30%) */}
      <div className="w-[320px] bg-[var(--color-surface)] border-r border-[var(--color-border)] flex flex-col z-20 shadow-[10px_0_15px_-3px_rgba(0,0,0,0.02)]">
        
        {/* Header */}
        <div className="p-6 border-b border-[var(--color-border)]">
          <h3 className="font-serif text-2xl font-bold text-[var(--color-secondary)] mb-1">GIS Terminal</h3>
          <p className="text-[11px] font-bold tracking-[0.15em] text-[var(--color-primary)] uppercase">Political Impact System</p>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-[var(--color-border)]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search constituency..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-sm outline-none focus:border-[var(--color-primary)] transition-colors"
            />
          </div>
        </div>

        {/* Layer Switcher */}
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          <div className="text-[10px] font-bold tracking-[0.1em] text-slate-400 uppercase mb-4 ml-2 flex items-center gap-2">
            <Layers className="w-3 h-3" /> Master Data Layers
          </div>
          
          <div className="space-y-2">
            {mapLayers.map((layer) => (
              <button
                key={layer.id}
                onClick={() => setActiveLayer(layer.id)}
                className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all duration-200 ${
                  activeLayer === layer.id
                    ? "bg-[#E0F2FE] border-[var(--color-primary)] shadow-sm" // Very Light Teal
                    : "bg-white border-slate-100 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-md ${activeLayer === layer.id ? "bg-[var(--color-primary)] text-white" : "bg-slate-100 text-slate-500"}`}>
                    <layer.icon className="w-4 h-4" />
                  </div>
                  <span className={`text-sm font-semibold ${activeLayer === layer.id ? "text-[var(--color-secondary)]" : "text-slate-600"}`}>
                    {layer.name}
                  </span>
                </div>
                {activeLayer === layer.id && <CheckCircle2 className="w-4 h-4 text-[var(--color-primary)]" />}
              </button>
            ))}
          </div>

          {/* If a district is selected, show deep dive stats */}
          {selectedDistrict && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-8 border-t border-[var(--color-border)] pt-6"
            >
              <h4 className="font-serif text-lg font-bold text-[var(--color-secondary)] mb-4">{selectedDistrict} Overview</h4>
              
              <div className="space-y-4">
                {Object.entries((districtMasterData[selectedDistrict] || districtMasterData["DEFAULT"])[activeLayer]).map(([key, val]) => (
                  <div key={key} className="bg-slate-50 p-3 rounded-md border border-slate-100">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-1">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <span className="font-serif text-xl font-bold text-[var(--color-secondary)]">{String(val)}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

        </div>
      </div>

      {/* RIGHT PANEL: The Actual Map (The 60% area) */}
      <div className="flex-1 relative bg-[#F1F5F9]"> {/* Very soft grey background (water representation) */}
        
        {/* Map Controls overlaid on map */}
        <div className="absolute top-6 right-6 z-10 flex flex-col gap-2">
          <button onClick={toggleFullscreen} className="w-10 h-10 bg-white border border-slate-200 rounded-md shadow-sm flex items-center justify-center text-slate-600 hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-all">
            <Maximize2 className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 bg-white border border-slate-200 rounded-md shadow-sm flex items-center justify-center text-slate-600 hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-all">
            <Download className="w-5 h-5" />
          </button>
          <div className="w-10 h-px bg-slate-200 my-1"></div>
          <button onClick={handleZoomIn} className="w-10 h-10 bg-white border border-slate-200 rounded-md shadow-sm flex items-center justify-center text-slate-600 hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-all">
            <Plus className="w-5 h-5" />
          </button>
          <button onClick={handleReset} className="w-10 h-10 bg-white border border-slate-200 rounded-md shadow-sm flex items-center justify-center text-slate-600 hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-all">
            <RotateCcw className="w-4 h-4" />
          </button>
          <button onClick={handleZoomOut} className="w-10 h-10 bg-white border border-slate-200 rounded-md shadow-sm flex items-center justify-center text-slate-600 hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-all">
            <Minus className="w-5 h-5" />
          </button>
        </div>

        {/* Mini Map & Compass */}
        <div className="absolute bottom-6 right-6 z-10 flex flex-col items-end gap-4">
          <div className="bg-white p-2 rounded-full shadow-sm border border-slate-200">
            <Compass className="w-6 h-6 text-slate-400" />
          </div>
          <div className="w-32 h-32 bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden p-2 opacity-80 hover:opacity-100 transition-opacity">
             <ComposableMap projection="geoMercator" projectionConfig={{ scale: 800, center: [80.5, 16.5] }} className="w-full h-full">
                <Geographies geography={geoUrl}>
                  {({ geographies }) => geographies.map((geo) => (
                    <Geography key={geo.rsmKey} geography={geo} fill="#E2E8F0" stroke="#FFFFFF" strokeWidth={0.5} />
                  ))}
                </Geographies>
             </ComposableMap>
          </div>
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-white/80 px-2 py-1 rounded backdrop-blur-sm">
            Scale 1:{Math.round(4800 * zoomLevel)}
          </div>
        </div>

        {/* The Main Map */}
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{ scale: 5000, center: center }}
          className="w-full h-full outline-none"
        >
          <ZoomableGroup 
            zoom={zoomLevel} 
            center={center}
            onMoveEnd={({ coordinates, zoom }) => {
              setCenter(coordinates as [number, number]);
              setZoomLevel(zoom);
            }}
            minZoom={1} 
            maxZoom={12}
          >
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const districtName = geo.properties.district_name || geo.properties.NEW_DIST || geo.properties.dtname || geo.properties.DISTRICT || geo.properties.name || "Unknown";
                  const data = districtMasterData[districtName] || districtMasterData["DEFAULT"];
                  const isSelected = selectedDistrict === districtName;
                  const isSearched = searchQuery && districtName.toLowerCase().includes(searchQuery.toLowerCase());

                  // Visual Design Rules as per prompt:
                  // Fill: Very Light Teal (#E0F2FE or similar)
                  // Border: Royal Indigo (var(--color-secondary))
                  // Hover: Political Teal (var(--color-primary))
                  // Selected: Deep Indigo
                  
                  return (
                    <g key={geo.rsmKey}>
                      <Geography
                        geography={geo}
                        onClick={() => setSelectedDistrict(isSelected ? null : districtName)}
                        onMouseEnter={(e) => {
                          setTooltipData({
                            name: districtName,
                            pos: { x: e.clientX, y: e.clientY },
                            data: data[activeLayer]
                          });
                        }}
                        onMouseMove={(e) => {
                          setTooltipData(prev => prev ? { ...prev, pos: { x: e.clientX, y: e.clientY } } : null);
                        }}
                        onMouseLeave={() => setTooltipData(null)}
                        style={{
                          default: {
                            fill: isSelected ? "var(--color-secondary)" : (isSearched ? "var(--surface-04)" : "var(--surface-02)"),
                            stroke: "var(--color-secondary)",
                            strokeWidth: isSelected ? 1 : 0.8,
                            strokeOpacity: 0.8,
                            outline: "none",
                            transition: "all 300ms ease"
                          },
                          hover: {
                            fill: "var(--color-primary)",
                            stroke: "var(--color-secondary)",
                            strokeWidth: 1,
                            outline: "none",
                            cursor: "pointer",
                            transition: "all 300ms ease"
                          },
                          pressed: {
                            fill: "var(--color-secondary)",
                            outline: "none"
                          }
                        }}
                      />
                      {/* Permanent District Labels */}
                      {geoCentroid(geo) && (
                        <Marker coordinates={geoCentroid(geo)}>
                          <text
                            textAnchor="middle"
                            y={0}
                            fill={isSelected ? "#FFFFFF" : "var(--color-secondary)"}
                            fontSize={16 / zoomLevel} 
                            fontWeight="bold"
                            className="font-sans pointer-events-none"
                            style={{ textShadow: "0px 0px 6px rgba(255,255,255,1), 0px 0px 3px rgba(255,255,255,0.8)" }}
                          >
                            {districtName}
                          </text>
                        </Marker>
                      )}
                    </g>
                  );
                })
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>

        {/* Floating Tooltip */}
        <AnimatePresence>
          {tooltipData && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="fixed z-50 pointer-events-none bg-[var(--color-surface)] border-2 border-[var(--color-secondary)] shadow-2xl rounded-lg p-5 min-w-[280px]"
              style={{ left: tooltipData.pos.x + 20, top: tooltipData.pos.y + 20 }}
            >
              <div className="font-serif font-bold text-[var(--color-secondary)] text-xl mb-1">
                {tooltipData.name}
              </div>
              <div className="text-[10px] font-bold text-[var(--color-primary)] uppercase tracking-widest mb-4 pb-3 border-b border-slate-100">
                {mapLayers.find(l => l.id === activeLayer)?.name}
              </div>
              
              <div className="space-y-3 font-sans text-sm">
                {Object.entries(tooltipData.data).map(([key, val]) => (
                  <div key={key} className="flex justify-between items-center">
                    <span className="font-semibold text-slate-500 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                    <span className="font-bold text-[var(--color-secondary)]">{String(val)}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
