'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, ShieldCheck, DollarSign, Clock, Calculator, PhoneCall, Compass } from 'lucide-react';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import ProjectCard from '@/components/ProjectCard';
import TrustBadges from '@/components/TrustBadges';
import RoomVisualizer3D from '@/components/RoomVisualizer3D';
import RoomBentoGrid from '@/components/RoomBentoGrid';
import ReviewsSection from '@/components/ReviewsSection';
import { PROJECTS, DESIGN_STYLES } from '@/data/projectsData';

export default function HomePage() {
  const [selectedStyleFilter, setSelectedStyleFilter] = useState('all');

  const filteredProjects = selectedStyleFilter === 'all'
    ? PROJECTS.slice(0, 3)
    : PROJECTS.filter((p) => p.style === selectedStyleFilter).slice(0, 3);

  const handleOpenDetail = (project) => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('openProjectModal', { detail: project }));
    }
  };

  const handleOpenQuiz = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('openQuizModal'));
    }
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-16 bg-studio-bg text-studio-text">
      
      {/* HERO SECTION */}
      <section className="relative pt-28 sm:pt-36 pb-16 md:pb-24 overflow-hidden">
        {/* Soft Ambient Background Gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-studio-terracotta/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Hero Text (7 cols) */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-studio-card text-amber-400 text-xs font-bold uppercase tracking-widest border border-amber-400/30 shadow-md">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                <span>Accessible Luxury Interior Studio</span>
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl text-white leading-[1.08] tracking-tight">
                Evaluate Your Dream Home Before You Spend a Single Dollar.
              </h1>

              <p className="text-base sm:text-xl text-stone-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                TriSpark empowers budget-conscious homeowners, young couples, and families to review completed projects by <strong className="text-amber-300 font-bold">style and exact budget</strong>—with 100% itemized pricing transparency.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  href="/portfolio"
                  className="w-full sm:w-auto px-8 py-4 rounded-full text-sm font-extrabold text-studio-dark bg-amber-400 hover:bg-amber-300 shadow-gold-glow transition-all duration-300 flex items-center justify-center space-x-2 group hover:scale-105"
                >
                  <span>Explore Portfolio & Budgets</span>
                  <ArrowRight className="w-4 h-4 text-studio-dark group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/pricing"
                  className="w-full sm:w-auto px-7 py-4 rounded-full text-sm font-bold text-white bg-studio-card hover:bg-studio-sand border border-studio-cardBorder transition-colors flex items-center justify-center space-x-2 shadow-sm"
                >
                  <Calculator className="w-4 h-4 text-amber-400" />
                  <span>Calculate Renovation Cost</span>
                </Link>
              </div>

              {/* Quick Trust Badges */}
              <div className="pt-6 border-t border-stone-800 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-stone-300 font-semibold">
                <div className="flex items-center space-x-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>100% Fixed Price Guarantee</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <DollarSign className="w-4 h-4 text-amber-400" />
                  <span>Itemized Cost Breakdowns</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Clock className="w-4 h-4 text-studio-terracotta" />
                  <span>3 to 5-Week Handover</span>
                </div>
              </div>

            </div>

            {/* Right Hero Card / Interactive BeforeAfter (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <BeforeAfterSlider
                beforeImage="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
                afterImage="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
                title="The Japandi Haven (2-BHK)"
                budget="$18,500 Total Budget"
                duration="4 Weeks"
              />

              {/* Style Quiz Callout Pill */}
              <div className="bg-studio-card text-white p-4 rounded-2xl shadow-xl flex items-center justify-between border border-studio-cardBorder">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold shrink-0">
                    <Compass className="w-5 h-5 animate-spin-slow" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-white">Which interior style fits your home?</h4>
                    <p className="text-[11px] text-stone-400">Take our 60-second visual quiz</p>
                  </div>
                </div>
                <button
                  onClick={handleOpenQuiz}
                  className="px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-amber-400 text-studio-dark hover:bg-amber-300 transition-colors shrink-0"
                >
                  Start Quiz
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TRUST & STATS SECTION */}
      <TrustBadges />

      {/* ALL-IN-ONE ROOM BENTO GRID SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RoomBentoGrid />
      </section>

      {/* 3D ROOM VISUALIZER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RoomVisualizer3D />
      </section>

      {/* FEATURED PORTFOLIO TEASER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/30">
              Real Portfolio Evidence
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white mt-2 tracking-tight">
              Explore Completed Projects by Style & Budget
            </h2>
            <p className="text-xs sm:text-sm text-stone-400 mt-1 max-w-xl">
              Transparent cost breakdowns, verified homeowner reviews, and floor plans for every room.
            </p>
          </div>

          <Link
            href="/portfolio"
            className="flex items-center space-x-1.5 text-xs font-bold text-amber-400 hover:underline transition-colors"
          >
            <span>View All Projects in Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Style Filter Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-6">
          {DESIGN_STYLES.map((style) => (
            <button
              key={style.id}
              onClick={() => setSelectedStyleFilter(style.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedStyleFilter === style.id
                  ? 'bg-amber-400 text-studio-dark shadow-sm font-bold'
                  : 'bg-studio-card text-stone-300 hover:bg-studio-sand border border-studio-cardBorder'
              }`}
            >
              {style.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenDetail={handleOpenDetail}
            />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/portfolio"
            className="inline-block px-8 py-4 rounded-full text-xs font-bold text-white bg-studio-card hover:bg-studio-sand border border-studio-cardBorder shadow-sm transition-colors"
          >
            See All 15+ Filterable Case Studies & Itemized Cost Sheets
          </Link>
        </div>
      </section>

      {/* VERIFIED CLIENT REVIEWS SECTION */}
      <ReviewsSection />

      {/* DESIGN PROCESS ROADMAP SUMMARY */}
      <section className="bg-studio-dark text-white py-16 border-y border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
              Simple 5-Step Journey
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white mt-3 tracking-tight">
              How We Turn Renovation Anxiety Into Zero-Stress Perfection
            </h2>
            <p className="text-xs sm:text-sm text-stone-400 mt-2">
              From our initial free discovery call to 3D renders and zero-hidden-fee handover.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { step: '01', title: 'Free Discovery Call', desc: 'Discuss style & set strict budget ceiling.' },
              { step: '02', title: '3D Renders & Samples', desc: 'See photorealistic renders & feel tactile swatches.' },
              { step: '03', title: 'Fixed-Price Contract', desc: 'Zero hidden fees. Price frozen down to the dollar.' },
              { step: '04', title: 'Off-site Execution', desc: '70% modular factory built to minimize site mess.' },
              { step: '05', title: 'Handover & Warranty', desc: 'Deep clean, final styling, and 1-year guarantee.' },
            ].map((st, idx) => (
              <div key={idx} className="bg-studio-card p-5 rounded-2xl border border-studio-cardBorder flex flex-col justify-between space-y-4">
                <span className="font-display font-bold text-3xl text-amber-400">{st.step}</span>
                <div>
                  <h4 className="font-bold text-sm text-white">{st.title}</h4>
                  <p className="text-xs text-stone-400 mt-1">{st.desc}</p>
                </div>
                <div className="text-[10px] text-stone-500 font-semibold pt-2 border-t border-stone-800">
                  Step {idx + 1} of 5
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              href="/process"
              className="inline-flex items-center space-x-2 text-xs font-bold text-studio-dark bg-amber-400 hover:bg-amber-300 px-7 py-3.5 rounded-full transition-colors shadow-lg"
            >
              <span>Explore Detailed Deliverables Checklist</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* FINAL CONSULTATION CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-studio-card via-stone-900 to-studio-emerald text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 border border-amber-400/30">
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <span className="bg-white/10 text-amber-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              No Risk • No Obligation
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              Ready to See What Your Home Can Become Within Your Budget?
            </h2>
            <p className="text-xs sm:text-sm text-stone-300">
              Schedule a 30-minute free discovery consultation with our lead interior designer. Get floor plan ideas and a preliminary budget audit.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Link
              href="/book"
              className="px-8 py-4 rounded-full text-xs font-extrabold text-studio-dark bg-amber-400 hover:bg-amber-300 shadow-gold-glow transition-all hover:scale-105 flex items-center justify-center space-x-2"
            >
              <PhoneCall className="w-4 h-4 text-studio-dark" />
              <span>Book Free Consultation</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
