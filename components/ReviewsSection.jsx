'use client';

import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, ShieldCheck, Quote } from 'lucide-react';

export default function ReviewsSection() {
  const reviews = [
    {
      id: 1,
      name: 'Elena & Marcus Vance',
      role: 'Homeowners in Oakridge Ridge',
      project: '2-BHK Japandi Renovation',
      budget: '$18,500 Total',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
      text: 'TriSpark transformed our dark flat into a serene Japandi haven. The zero hidden costs pledge was 100% real—they delivered 3 days early and right on budget!'
    },
    {
      id: 2,
      name: 'Sophia Lin',
      role: 'First-time Homeowner in Maplewood',
      project: '1-BHK Nordic Loft Makeover',
      budget: '$11,200 Total',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
      text: 'I was afraid high-end interior design was out of my reach. TriSpark gave me a 3D preview and stuck strictly to my $12,000 savings cap. The birch open shelving is stunning.'
    },
    {
      id: 3,
      name: 'David & Aris Sterling',
      role: 'Tech Lead in City Heights',
      project: '3-BHK Industrial Living Suite',
      budget: '$22,400 Total',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
      text: 'TriSpark managed the entire renovation while we were working full-time. The 3D render match was incredible! Zero water leaks and top quality finishes.'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const current = reviews[currentIndex];

  return (
    <section className="bg-studio-card rounded-3xl p-8 sm:p-12 border border-studio-cardBorder shadow-2xl relative overflow-hidden text-studio-text">
      
      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center space-x-1 text-xs font-bold text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/30">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verified Homeowner Feedback</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            What Real Renovators Say About TriSpark
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className="bg-studio-bg rounded-2xl p-6 sm:p-8 border border-stone-800 space-y-6 shadow-xl relative">
          <Quote className="w-12 h-12 text-amber-400/10 absolute top-4 right-4" />

          <div className="flex items-center space-x-1 text-amber-400">
            {[...Array(current.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>

          <p className="text-sm sm:text-base text-stone-200 italic leading-relaxed">
            "{current.text}"
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-t border-stone-800 pt-4 gap-4">
            <div className="flex items-center space-x-3">
              <img src={current.image} alt={current.name} className="w-11 h-11 rounded-full object-cover border border-amber-400/40" />
              <div>
                <h4 className="font-bold text-sm text-white">{current.name}</h4>
                <p className="text-xs text-stone-400">{current.role}</p>
              </div>
            </div>

            <div className="text-left sm:text-right text-xs">
              <span className="font-bold text-amber-300 block">{current.budget}</span>
              <span className="text-stone-400">{current.project}</span>
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center justify-center space-x-4">
          <button
            onClick={prevReview}
            className="w-10 h-10 rounded-full bg-studio-bg hover:bg-amber-400 hover:text-studio-dark text-white border border-stone-800 flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className="text-xs font-bold text-stone-400">
            {currentIndex + 1} of {reviews.length}
          </span>

          <button
            onClick={nextReview}
            className="w-10 h-10 rounded-full bg-studio-bg hover:bg-amber-400 hover:text-studio-dark text-white border border-stone-800 flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>

    </section>
  );
}
