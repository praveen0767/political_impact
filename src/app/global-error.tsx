'use client'

import { Inter, Playfair_Display } from "next/font/google"
import { AlertTriangle, RefreshCcw } from 'lucide-react'
import "../app/globals.css" // Import globals directly for fallback rendering

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-white text-slate-900 min-h-screen flex flex-col items-center justify-center p-4">
        <div className="text-center max-w-lg bg-slate-50 p-10 rounded-2xl border border-slate-200 shadow-sm">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <AlertTriangle className="w-10 h-10 text-red-600" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-slate-900 mb-4">Critical System Error</h1>
          <p className="text-slate-600 mb-8 text-sm leading-relaxed">
            A fatal error prevented the application layout from rendering. 
            This issue has been logged securely.
          </p>
          <button
            onClick={() => reset()}
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 rounded-lg transition-colors font-medium text-sm shadow-sm"
          >
            <RefreshCcw className="w-4 h-4" />
            Restart Application
          </button>
        </div>
      </body>
    </html>
  )
}
