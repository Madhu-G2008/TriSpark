'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DollarSign, ShieldCheck, Check, Sparkles, Clock, ArrowRight, Layers } from 'lucide-react';
import RenovationCalculator from '@/components/RenovationCalculator';
import { PRICING_PACKAGES, ZERO_HIDDEN_FEE_PLEDGE } from '@/data/pricingPackages';

export default function PricingPage() {
  const router = useRouter();

  const handleBookWithEstimate = (calcData) => {
    router.push(`/book?estimate=${calcData.total}`);
  };

  return (
    <div className="pt-24 sm:pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 bg-studio-bg text-studio-text">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/30">
          <DollarSign className="w-3.5 h-3.5" />
          <span>100% Transparent Financials</span>
        </div>
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
          Transparent Interior Pricing for Real Homeowners
        </h1>
        <p className="text-xs sm:text-sm text-stone-300">
          No inflated designer markup, no surprise mid-project bills. Choose a package or generate your custom estimate instantly below.
        </p>
      </div>

      {/* EMBEDDED LIVE CALCULATOR */}
      <RenovationCalculator onBookWithEstimate={handleBookWithEstimate} />

      {/* FIXED TRANSPARENT PACKAGES */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
            Our Popular Turn-Key Packages
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 mt-1">
            Pre-engineered design themes optimized for speed, durability, and cost efficiency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRICING_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`bg-studio-card rounded-3xl p-6 sm:p-8 border flex flex-col justify-between space-y-6 transition-all duration-300 relative ${
                pkg.popular
                  ? 'border-amber-400 ring-2 ring-amber-400/30 shadow-gold-glow scale-105 z-10'
                  : 'border-studio-cardBorder shadow-warm hover:border-amber-400/40'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 to-amber-600 text-studio-dark text-[11px] font-extrabold px-4 py-1 rounded-full shadow-md uppercase tracking-wider">
                  ⭐ {pkg.badge}
                </div>
              )}

              <div className="space-y-4 pt-2">
                <div>
                  <h3 className="font-display font-bold text-white text-xl">{pkg.name}</h3>
                  <p className="text-xs text-stone-400 mt-1 leading-relaxed">{pkg.tagline}</p>
                </div>

                <div className="py-2 border-y border-stone-800">
                  <div className="flex items-baseline space-x-1">
                    <span className="text-xs text-stone-400 font-bold">Starting at</span>
                    <span className="font-display font-extrabold text-3xl text-amber-300">{pkg.startingPrice}</span>
                  </div>
                  <p className="text-[11px] text-stone-400 mt-0.5">{pkg.priceNote}</p>
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block">What's Included:</span>
                  {pkg.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs text-stone-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href={`/book?package=${pkg.id}`}
                className={`w-full py-3 rounded-full text-xs font-extrabold text-center block transition-all ${
                  pkg.popular
                    ? 'bg-amber-400 text-studio-dark hover:bg-amber-300 shadow-md'
                    : 'bg-studio-bg text-white hover:bg-amber-400 hover:text-studio-dark border border-stone-800'
                }`}
              >
                {pkg.ctaText}
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* ZERO HIDDEN FEES PLEDGE */}
      <div className="bg-studio-card rounded-3xl p-8 border border-studio-cardBorder space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center space-x-1 text-xs font-bold text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-500/40">
            <ShieldCheck className="w-4 h-4" />
            <span>Our Unconditional Promise</span>
          </div>
          <h2 className="font-display font-bold text-2xl text-white">
            The TriSpark Zero-Hidden-Fee Pledge
          </h2>
          <p className="text-xs text-stone-300">
            We know bad interior experiences ruin homebuying joy. Here is how we protect your wallet.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ZERO_HIDDEN_FEE_PLEDGE.map((p, idx) => (
            <div key={idx} className="bg-studio-bg p-4 rounded-2xl border border-stone-800 shadow-xs space-y-2">
              <h4 className="font-bold text-xs text-white">{p.title}</h4>
              <p className="text-[11px] text-stone-400 leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* PAYMENT MILESTONES */}
      <div className="bg-studio-card rounded-3xl p-8 border border-studio-cardBorder space-y-4 max-w-4xl mx-auto">
        <h3 className="font-display font-bold text-xl text-white text-center">Transparent Payment Schedule</h3>
        <p className="text-xs text-stone-400 text-center">You only pay as real work is verified on site.</p>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center pt-2">
          <div className="p-3 rounded-xl bg-studio-bg border border-stone-800">
            <span className="font-display font-bold text-lg text-amber-300">30%</span>
            <p className="text-xs font-bold text-white mt-1">Design & Booking</p>
            <p className="text-[10px] text-stone-500">Upon 3D render sign-off</p>
          </div>
          <div className="p-3 rounded-xl bg-studio-bg border border-stone-800">
            <span className="font-display font-bold text-lg text-amber-300">40%</span>
            <p className="text-xs font-bold text-white mt-1">Factory Procurement</p>
            <p className="text-[10px] text-stone-500">Modular joinery dispatch</p>
          </div>
          <div className="p-3 rounded-xl bg-studio-bg border border-stone-800">
            <span className="font-display font-bold text-lg text-amber-300">20%</span>
            <p className="text-xs font-bold text-white mt-1">On-Site Assembly</p>
            <p className="text-[10px] text-stone-500">Civil & electrical complete</p>
          </div>
          <div className="p-3 rounded-xl bg-studio-bg border border-stone-800">
            <span className="font-display font-bold text-lg text-amber-300">10%</span>
            <p className="text-xs font-bold text-white mt-1">Final Handover</p>
            <p className="text-[10px] text-stone-500">After deep clean inspection</p>
          </div>
        </div>
      </div>

    </div>
  );
}
