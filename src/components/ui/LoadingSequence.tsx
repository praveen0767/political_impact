"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export function LoadingSequence({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Elegant, slow cinematic sequence for Premium Consulting feel
    // 0: Init (Pure White)
    // 1: Teal Brush Stroke paints circle
    // 2: India appears inside
    // 3: AP illuminates & districts connect
    // 4: Text resolves
    // 5: Fade out

    const timings = [800, 1800, 2800, 3800, 5000];
    const timers = timings.map((time, index) => 
      setTimeout(() => setStage(index + 1), time)
    );
    
    const finalTimer = setTimeout(() => {
      onComplete();
    }, 6000);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(finalTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {stage < 5 && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center overflow-hidden"
        >
          <div className="relative z-20 flex flex-col items-center justify-center w-full max-w-2xl aspect-square md:aspect-video">
            
            <div className="relative w-64 h-64 flex items-center justify-center">
              
              {/* Scene 1: Teal Brush Stroke (Simulated with a rough SVG circle for now, real implementation would use the image or complex SVG path) */}
              <AnimatePresence>
                {stage >= 1 && (
                  <motion.svg 
                    viewBox="0 0 100 100" 
                    className="absolute w-full h-full"
                    initial={{ rotate: -90 }}
                  >
                    <motion.circle
                      cx="50" cy="50" r="45"
                      fill="none"
                      stroke="var(--color-primary)" // Teal
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray="283"
                      initial={{ strokeDashoffset: 283 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{ duration: 1.5, ease: "easeInOut" }}
                      // Slightly irregular to simulate brush
                      style={{ filter: "url(#displacementFilter)" }}
                    />
                    <defs>
                      <filter id="displacementFilter">
                        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" result="noise" />
                        <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
                      </filter>
                    </defs>
                  </motion.svg>
                )}
              </AnimatePresence>

              {/* Scene 2 & 3: India & AP Geometry */}
              <AnimatePresence>
                {stage >= 2 && (
                  <motion.svg 
                    viewBox="0 0 100 100" 
                    className="absolute w-24 h-24"
                  >
                    {/* Abstract India Silhouette in Deep Indigo */}
                    <motion.polygon
                      points="50,10 70,30 85,55 70,80 50,90 30,80 15,55 30,30"
                      fill="var(--color-secondary)"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                    
                    {/* Scene 3: AP Highlight & Connections */}
                    {stage >= 3 && (
                      <>
                        <motion.polygon
                          points="50,60 65,70 70,55 60,45"
                          fill="var(--color-primary)"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.8 }}
                        />
                        {/* District connections appearing */}
                        <motion.line x1="50" y1="60" x2="60" y2="45" stroke="#FFFFFF" strokeWidth="0.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.2 }} />
                        <motion.line x1="60" y1="45" x2="70" y2="55" stroke="#FFFFFF" strokeWidth="0.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.4 }} />
                        <motion.line x1="70" y1="55" x2="65" y2="70" stroke="#FFFFFF" strokeWidth="0.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.6 }} />
                      </>
                    )}
                  </motion.svg>
                )}
              </AnimatePresence>

            </div>

            {/* Scene 4: Typography Resolves */}
            <div className="h-20 mt-8 relative flex flex-col items-center justify-center">
              <AnimatePresence>
                {stage >= 4 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="flex flex-col items-center"
                  >
                    <h1 className="font-serif text-3xl font-bold tracking-tight text-[var(--color-secondary)] uppercase">
                      Political_Impact
                    </h1>
                    <p className="font-sans text-xs tracking-[0.2em] text-slate-500 mt-2 uppercase">
                      Democratic India
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
