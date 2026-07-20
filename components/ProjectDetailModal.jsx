'use client';

import React from 'react';
import { X, CheckCircle2, Clock, DollarSign, Maximize2, MapPin, ArrowRight, ShieldCheck, Sparkles, User, FileText } from 'lucide-react';

export default function ProjectDetailModal({
  project,
  onClose,
  onBookConsultation,
  onOpenCalculator
}) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      
      <div className="bg-studio-card rounded-3xl max-w-4xl w-full border border-studio-cardBorder shadow-2xl overflow-hidden relative space-y-6 my-8 text-studio-text">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-studio-dark/80 text-stone-300 hover:text-white flex items-center justify-center border border-stone-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Hero Image */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-black">
          <img
            src={project.afterImage}
            alt={project.title}
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-studio-card via-studio-card/30 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 space-y-2 z-10">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="bg-amber-400 text-studio-dark font-extrabold px-3 py-1 rounded-full shadow-md">
                {project.style}
              </span>
              <span className="bg-studio-dark/80 text-white font-bold px-3 py-1 rounded-full border border-stone-700">
                {project.homeType} ({project.areaSqFt} sq ft)
              </span>
              <span className="bg-emerald-950 text-emerald-300 font-bold px-3 py-1 rounded-full border border-emerald-500/40">
                Handover in {project.durationWeeks} Weeks
              </span>
            </div>

            <h2 className="font-display font-bold text-2xl sm:text-4xl text-white tracking-tight">
              {project.title}
            </h2>
            <p className="text-xs sm:text-sm text-stone-300">
              {project.subtitle}
            </p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8 pt-0">
          
          {/* Total Investment & Location Row */}
          <div className="bg-studio-bg p-5 rounded-2xl border border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs text-stone-400 font-bold uppercase tracking-wider block">Total Turn-key Investment:</span>
              <span className="font-display font-extrabold text-3xl text-amber-300">{project.budgetFormatted}</span>
              <p className="text-[11px] text-stone-400">Fixed contract cost • 100% price freeze guarantee applied</p>
            </div>

            <div className="space-y-1 text-xs text-stone-300">
              <div className="flex items-center space-x-1.5 font-bold">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>{project.location}</span>
              </div>
              <div className="flex items-center space-x-1.5 text-stone-400">
                <User className="w-4 h-4 text-amber-400" />
                <span>{project.clientName} ({project.clientRole})</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Project Story & Design Execution:</h4>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Key Design Highlights */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Key Space & Storage Highlights:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {project.keyHighlights.map((hl, idx) => (
                <div key={idx} className="flex items-center space-x-2 bg-studio-bg p-3 rounded-xl border border-stone-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-stone-300">{hl}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ITEMIZED COST SHEET BREAKDOWN */}
          <div className="space-y-3 bg-studio-dark p-5 rounded-2xl border border-stone-800">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <div className="flex items-center space-x-1.5 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <FileText className="w-4 h-4" />
                <span>Itemized Cost Sheet (Down to the Dollar)</span>
              </div>
              <span className="text-[11px] text-emerald-400 font-bold bg-emerald-950 px-2.5 py-0.5 rounded-full border border-emerald-500/40">
                Zero Hidden Charges
              </span>
            </div>

            <div className="space-y-2 pt-1 text-xs">
              {project.itemizedBreakdown.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-stone-300 border-b border-stone-800/60 pb-2">
                  <span>{item.category} ({item.percentage}):</span>
                  <span className="font-bold text-white">${item.amount.toLocaleString()}</span>
                </div>
              ))}
              <div className="flex items-center justify-between text-amber-300 font-extrabold text-sm pt-2">
                <span>Final Contract Amount:</span>
                <span>{project.budgetFormatted}</span>
              </div>
            </div>
          </div>

          {/* Client Testimonial */}
          <div className="bg-studio-bg p-5 rounded-2xl border border-stone-800 space-y-2 italic text-xs text-stone-300">
            <p>"{project.clientQuote}"</p>
            <p className="not-italic text-[11px] font-bold text-amber-400">— Verified Homeowner Feedback</p>
          </div>

          {/* Bottom Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <button
              onClick={onOpenCalculator}
              className="w-full sm:w-auto px-6 py-3 rounded-full text-xs font-bold text-white bg-studio-bg hover:bg-stone-800 border border-stone-800 transition-colors"
            >
              Calculate Similar Project Cost
            </button>

            <button
              onClick={() => onBookConsultation(project.style)}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full text-xs font-extrabold text-studio-dark bg-amber-400 hover:bg-amber-300 transition-colors shadow-lg flex items-center justify-center space-x-2"
            >
              <span>Book Free Consultation for This Style</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
