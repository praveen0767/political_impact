import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--surface-03)] px-4">
      <div className="text-center max-w-lg">
        <h1 className="font-serif text-8xl font-bold text-[var(--color-primary)] mb-4">404</h1>
        <h2 className="font-serif text-2xl font-bold text-[var(--color-secondary)] mb-4">Page Not Found</h2>
        <p className="text-slate-500 mb-8 leading-relaxed">
          The intelligence brief you are looking for has been moved or does not exist. 
          Please return to the main dashboard to continue your navigation.
        </p>
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 bg-[var(--color-secondary)] hover:bg-[var(--color-primary)] text-white px-6 py-3 rounded-md transition-colors font-medium text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Dashboard
        </Link>
      </div>
    </div>
  )
}
