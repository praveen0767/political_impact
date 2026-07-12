"use client";

import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { BackgroundSystem } from "../ui/BackgroundSystem";

export function ClientWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex-grow flex flex-col min-h-screen relative">
      <BackgroundSystem />
      <Navbar />
      <main className="flex-grow relative z-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}
