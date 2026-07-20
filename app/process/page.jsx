'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Layers, CheckCircle2, ChevronDown, ChevronUp, Sparkles, ShieldCheck, PhoneCall, Clock, FileText, Hammer, MessageSquare } from 'lucide-react';
import { DESIGN_PROCESS_STEPS, FREQUENTLY_ASKED_QUESTIONS } from '@/data/processData';

export default function ProcessPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <div className="pt-24 sm:pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 bg-studio-bg text-studio-text">
      
      {/* Header Banner */}
      <div className="bg-studio-card rounded-3xl p-6 sm:p-10 shadow-warm border border-studio-cardBorder text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/30">
          <Layers className="w-3.5 h-3.5" />
          <span>Transparent 5-Step Process Roadmap</span>
        </div>
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
          How We Deliver Your Dream Home On Time & On Budget
        </h1>
        <p className="text-xs sm:text-sm text-stone-300">
          We take the stress out of home renovation with an organized, 5-step roadmap engineered specifically for budget-conscious homeowners.
        </p>
      </div>

      {/* PROCESS TIMELINE ROADMAP */}
      <div className="space-y-8">
        {DESIGN_PROCESS_STEPS.map((stepItem, idx) => {
          return (
            <div
              key={stepItem.step}
              className="bg-studio-card rounded-3xl p-6 sm:p-8 shadow-warm border border-studio-cardBorder transition-all hover:border-amber-400/40 flex flex-col md:flex-row items-start gap-6 relative"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-studio-dark font-display font-extrabold text-2xl flex items-center justify-center shadow-md shrink-0">
                {stepItem.step}
              </div>

              <div className="space-y-4 flex-1">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="font-bold text-amber-400 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/30">
                      {stepItem.duration}
                    </span>
                    <span className="text-stone-400 font-semibold">
                      Client Effort: <strong className="text-white font-bold">{stepItem.clientEffort}</strong>
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-white mt-1">
                    {stepItem.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-300 mt-1">
                    {stepItem.summary}
                  </p>
                </div>

                <div className="bg-studio-bg p-4 rounded-2xl border border-stone-800 space-y-2">
                  <h4 className="font-bold text-xs text-amber-400 uppercase tracking-wider">What You Receive in Step {idx + 1}:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-300">
                    {stepItem.deliverables.map((deliv, dIdx) => (
                      <div key={dIdx} className="flex items-center space-x-2 bg-studio-card p-2 rounded-lg border border-stone-800">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* FREQUENTLY ASKED QUESTIONS SECTION */}
      <section className="bg-studio-card rounded-3xl p-6 sm:p-10 shadow-warm border border-studio-cardBorder max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/30">
            Got Questions?
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
            Frequently Asked Questions by Budget Renovators
          </h2>
        </div>

        <div className="space-y-3">
          {FREQUENTLY_ASKED_QUESTIONS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="border border-stone-800 rounded-2xl overflow-hidden transition-colors bg-studio-bg"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                  className="w-full p-4 sm:p-5 text-left font-bold text-white text-sm sm:text-base flex items-center justify-between hover:bg-studio-sand transition-colors"
                >
                  <span className="pr-4">{faq.question}</span>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-amber-400 shrink-0" /> : <ChevronDown className="w-5 h-5 text-stone-500 shrink-0" />}
                </button>

                {isOpen && (
                  <div className="p-4 sm:p-5 bg-studio-card text-xs sm:text-sm text-stone-300 leading-relaxed border-t border-stone-800 animate-fadeIn">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA BANNER */}
      <div className="bg-studio-card text-white rounded-3xl p-8 text-center space-y-4 max-w-3xl mx-auto border border-amber-400/30">
        <h3 className="font-display font-bold text-2xl text-white">Ready to Start Step 01?</h3>
        <p className="text-xs text-stone-300">
          Book your 30-minute free discovery call. Zero pressure, zero hidden costs.
        </p>
        <Link
          href="/book"
          className="inline-block px-7 py-3.5 rounded-full text-xs font-extrabold text-studio-dark bg-amber-400 hover:bg-amber-300 transition-colors shadow-lg"
        >
          Schedule Free Step 1 Consultation
        </Link>
      </div>

    </div>
  );
}
