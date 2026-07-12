'use client'

import { useEffect } from 'react'
import { AlertCircle, RefreshCcw } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Optionally log the error to an error reporting service
    console.error("Application Error:", error)
  }, [error])

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[var(--surface-03)] px-4">
      <div className="text-center max-w-lg bg-white p-8 rounded-xl shadow-sm border border-slate-100">
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="w-8 h-8 text-red-500" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-[var(--color-secondary)] mb-4">Service Interruption</h2>
        <p className="text-slate-500 mb-8 leading-relaxed">
          We encountered an unexpected error while processing your request. 
          Our engineering team has been notified.
        </p>
        <button
          onClick={() => reset()}
          className="inline-flex items-center gap-2 bg-[var(--color-primary)] hover:bg-[#1A4B58] text-white px-6 py-3 rounded-md transition-colors font-medium text-sm"
        >
          <RefreshCcw className="w-4 h-4" />
          Attempt Recovery
        </button>
      </div>
    </div>
  )
}
