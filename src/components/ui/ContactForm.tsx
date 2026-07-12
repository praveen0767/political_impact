"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, ContactFormSchema } from "@/lib/validation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export function ContactForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormSchema>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      subject: "",
      message: "",
      _honeypot: "",
    },
  });

  const onSubmit = async (data: ContactFormSchema) => {
    setSubmitError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit request.");
      }

      setIsSuccess(true);
      reset();
    } catch (err: any) {
      setSubmitError(err.message || "An unexpected error occurred.");
    }
  };

  return (
    <div className="relative w-full">
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Honeypot field - Hidden from users, catches bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="_honeypot">Leave this field empty if you are human</label>
                <input id="_honeypot" type="text" tabIndex={-1} autoComplete="off" {...register("_honeypot")} />
              </div>

              {submitError && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 flex items-start gap-2" style={{ borderRadius: 'var(--radius-button)' }}>
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <p className="text-xs font-medium">{submitError}</p>
                </div>
              )}

              <div className="grid grid-cols-1 gap-5">
                {/* Name */}
                <div>
                  <input
                    type="text"
                    placeholder="Full Name (Optional)"
                    className="w-full bg-[#1A2235] border border-white/10 px-4 py-3.5 text-sm text-[var(--surface-01)] placeholder-white/40 focus:outline-none focus:border-[var(--color-primary)] focus:bg-[#151B2B] transition-all rounded-md"
                    {...register("name")}
                  />
                  {errors.name && <p className="text-red-400 text-[10px] mt-1.5 uppercase tracking-wider">{errors.name.message}</p>}
                </div>

                {/* Phone & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      className="w-full bg-[#1A2235] border border-white/10 px-4 py-3.5 text-sm text-[var(--surface-01)] placeholder-white/40 focus:outline-none focus:border-[var(--color-primary)] focus:bg-[#151B2B] transition-all rounded-md"
                      {...register("phone")}
                    />
                    {errors.phone && <p className="text-red-400 text-[10px] mt-1.5 uppercase tracking-wider">{errors.phone.message}</p>}
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email Address"
                      className="w-full bg-[#1A2235] border border-white/10 px-4 py-3.5 text-sm text-[var(--surface-01)] placeholder-white/40 focus:outline-none focus:border-[var(--color-primary)] focus:bg-[#151B2B] transition-all rounded-md"
                      {...register("email")}
                    />
                    {errors.email && <p className="text-red-400 text-[10px] mt-1.5 uppercase tracking-wider">{errors.email.message}</p>}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <input
                    type="text"
                    placeholder="Subject (Optional)"
                    className="w-full bg-[#1A2235] border border-white/10 px-4 py-3.5 text-sm text-[var(--surface-01)] placeholder-white/40 focus:outline-none focus:border-[var(--color-primary)] focus:bg-[#151B2B] transition-all rounded-md"
                    {...register("subject")}
                  />
                </div>

                {/* Message */}
                <div>
                  <textarea
                    placeholder="How can we assist you? (Optional)"
                    rows={4}
                    className="w-full bg-[#1A2235] border border-white/10 px-4 py-3.5 text-sm text-[var(--surface-01)] placeholder-white/40 focus:outline-none focus:border-[var(--color-primary)] focus:bg-[#151B2B] transition-all resize-none rounded-md"
                    {...register("message")}
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group w-full sm:w-auto bg-[var(--color-primary)] hover:bg-[#1A4B58] text-[var(--surface-01)] px-8 py-3 text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                style={{ borderRadius: 'var(--radius-button)' }}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    Request Consultation
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[var(--surface-01)] p-8 shadow-xl flex flex-col items-center justify-center text-center border-t-4 border-[var(--color-primary)] h-[450px]"
            style={{ borderRadius: 'var(--radius-card)' }}
          >
            <div className="w-16 h-16 bg-[var(--color-primary)]/10 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-8 h-8 text-[var(--color-primary)]" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[var(--color-secondary)] mb-2">Thank you.</h3>
            <p className="text-slate-500 text-sm mb-8 leading-relaxed max-w-sm">
              Your consultation request has been successfully received. One of our consultants will contact you shortly.
            </p>
            
            <div className="flex gap-4">
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="bg-slate-100 hover:bg-slate-200 text-[var(--color-secondary)] px-6 py-2.5 text-xs font-semibold transition-colors"
                style={{ borderRadius: 'var(--radius-button)' }}
              >
                Return Home
              </button>
              <button
                onClick={() => setIsSuccess(false)}
                className="bg-[var(--color-primary)] hover:bg-[#1A4B58] text-white px-6 py-2.5 text-xs font-semibold transition-colors"
                style={{ borderRadius: 'var(--radius-button)' }}
              >
                Submit Another Request
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
