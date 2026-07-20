'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, Heart, Award, ShieldCheck, Star } from 'lucide-react';

export default function AboutPage() {
  const team = [
    {
      name: 'Maya Lin-Vance',
      role: 'Lead Interior Architect & Co-Founder',
      bio: '12+ years experience in Scandinavian & Japandi space optimization. Passionate about bringing high design to real budgets.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Julian Sterling',
      role: 'Head of Modular Engineering & Procurement',
      bio: 'Former modular factory director. Created TriSpark’s direct-to-factory supply chain to save clients 20%+ on carpentry.',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Anika Sharma',
      role: 'Senior Color & Soft Furnishings Stylist',
      bio: 'Specialist in warm bohemian textiles, low-VOC eco paints, and tactile material board curation.',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const reviews = [
    {
      name: 'Elena & Marcus Vance',
      home: '2-BHK Apartment in Oakridge',
      budget: '$18,500 Total',
      text: 'TriSpark transformed our dark flat into a serene Japandi haven. The zero hidden costs pledge was 100% real—they delivered 3 days early!',
      rating: 5
    },
    {
      name: 'Sophia Lin',
      home: '1-BHK Loft in Maplewood',
      budget: '$11,200 Total',
      text: 'I was afraid high-end interior design was out of my reach. TriSpark gave me a 3D preview and stuck strictly to my $12,000 savings cap.',
      rating: 5
    },
    {
      name: 'David & Aris Sterling',
      home: '3-BHK Condo in City Heights',
      budget: '$22,400 Total',
      text: 'TriSpark managed the entire renovation while we were working full-time. The 3D render match was incredible!',
      rating: 5
    }
  ];

  return (
    <div className="pt-24 sm:pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 bg-studio-bg text-studio-text">
      
      {/* Hero Header */}
      <div className="bg-studio-card rounded-3xl p-6 sm:p-10 shadow-warm border border-studio-cardBorder text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/30">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Our Studio Story & Mission</span>
        </div>
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
          Redefining Interior Design for Budget-Conscious Homeowners
        </h1>
        <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
          TriSpark was founded on a single conviction: Homeowners deserve beautiful, high-functioning interior design without financial anxiety, vague quotes, or hidden contractor fees.
        </p>
      </div>

      {/* CORE PHILOSOPHY */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-studio-card p-6 rounded-3xl border border-studio-cardBorder shadow-warm space-y-3">
          <div className="w-12 h-12 rounded-xl bg-amber-400/10 text-amber-400 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="font-display font-bold text-white text-lg">Radical Financial Evidence</h3>
          <p className="text-xs text-stone-300 leading-relaxed">
            We publish completed project budgets, itemized material lists, and floor plans so prospective clients can evaluate us before committing.
          </p>
        </div>

        <div className="bg-studio-card p-6 rounded-3xl border border-studio-cardBorder shadow-warm space-y-3">
          <div className="w-12 h-12 rounded-xl bg-studio-terracotta/20 text-studio-terracotta flex items-center justify-center">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="font-display font-bold text-white text-lg">Warm, Human Sourcing</h3>
          <p className="text-xs text-stone-300 leading-relaxed">
            We prioritize warm natural woods, non-toxic organic paints, soft ambient lighting, and multi-functional storage designed for daily living.
          </p>
        </div>

        <div className="bg-studio-card p-6 rounded-3xl border border-studio-cardBorder shadow-warm space-y-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-950 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="font-display font-bold text-white text-lg">Factory Direct Precision</h3>
          <p className="text-xs text-stone-300 leading-relaxed">
            70% of modular carpentry is pre-built in dust-free factories, slashing on-site renovation time from months to just 3 to 5 weeks.
          </p>
        </div>
      </div>

      {/* LEAD DESIGN TEAM */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
            Meet Our Design & Engineering Team
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 mt-1">
            Experienced architects, project managers, and stylists committed to your budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <div key={idx} className="bg-studio-card rounded-3xl overflow-hidden border border-studio-cardBorder shadow-warm flex flex-col justify-between">
              <div className="h-64 overflow-hidden bg-black">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover opacity-90" />
              </div>
              <div className="p-6 space-y-2">
                <h3 className="font-display font-bold text-white text-lg">{member.name}</h3>
                <p className="text-xs font-bold text-amber-400">{member.role}</p>
                <p className="text-xs text-stone-300 leading-relaxed mt-2">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* VERIFIED HOMEOWNER REVIEWS */}
      <div className="bg-studio-card text-white rounded-3xl p-8 sm:p-12 space-y-8 border border-studio-cardBorder">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full uppercase tracking-wider border border-amber-400/20">
            Verified Homeowner Feedback
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-4xl text-white">
            What Budget Renovators Say About Us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <div key={idx} className="bg-studio-bg p-6 rounded-2xl border border-stone-800 space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center space-x-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-stone-300 italic leading-relaxed">
                  "{rev.text}"
                </p>
              </div>

              <div className="pt-3 border-t border-stone-800">
                <p className="font-bold text-xs text-white">{rev.name}</p>
                <div className="flex justify-between text-[11px] text-stone-400 mt-0.5">
                  <span>{rev.home}</span>
                  <span className="font-bold text-amber-400">{rev.budget}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
