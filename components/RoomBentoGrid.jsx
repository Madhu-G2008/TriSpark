'use client';

import React, { useState } from 'react';
import { Sparkles, ArrowRight, Eye, Layers, DollarSign, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';

export default function RoomBentoGrid() {
  // Carousel slide indexes for each room card
  const [slideIndexes, setSlideIndexes] = useState({
    bedroom: 0,
    kitchen: 0,
    bathroom: 0,
    living: 0,
    balcony: 0
  });

  const roomData = {
    bedroom: {
      title: 'Master Bedroom Sanctuary',
      budget: '$4,800 - $8,200',
      tagline: 'Low platform bed, Shoji wardrobe sliders & warm cove lighting.',
      images: [
        'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80'
      ],
      features: ['White oak platform bed', 'Micro-cement wall plaster', 'Shoji closets']
    },
    kitchen: {
      title: 'Modular Kitchen Upgrade',
      budget: '$6,500 - $11,500',
      tagline: 'Anti-fingerprint matte cabinets, quartz counter & subway backsplash.',
      images: [
        'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80'
      ],
      features: ['Quartz waterfall counter', 'Soft-close Blum drawers', 'Subway tiles']
    },
    bathroom: {
      title: 'Modern Spa Bathroom',
      budget: '$3,800 - $6,900',
      tagline: 'Floating double vanity, thermostatic rain shower & LED anti-fog mirror.',
      images: [
        'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80'
      ],
      features: ['Porcelain slabs', 'Wall-hung vanity', 'Thermostatic shower']
    },
    living: {
      title: 'Living & Dining Suite',
      budget: '$7,200 - $14,800',
      tagline: 'Slatted oak partition, travertine table & concealed media storage.',
      images: [
        'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80'
      ],
      features: ['Slatted oak partition', 'Built-in banquette', 'Smart dimmable lighting']
    },
    balcony: {
      title: 'Outdoor Balcony Lounge',
      budget: '$2,200 - $4,500',
      tagline: 'Interlocking teak decking tiles, rattan swing chair & wall planters.',
      images: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
      ],
      features: ['Teak decking tiles', 'Rattan egg swing chair', 'Vertical planter rack']
    }
  };

  const nextSlide = (roomKey, maxLen) => {
    setSlideIndexes((prev) => ({
      ...prev,
      [roomKey]: (prev[roomKey] + 1) % maxLen
    }));
  };

  const prevSlide = (roomKey, maxLen) => {
    setSlideIndexes((prev) => ({
      ...prev,
      [roomKey]: (prev[roomKey] - 1 + maxLen) % maxLen
    }));
  };

  return (
    <div className="space-y-8" id="room-bento-grid">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/30">
            <Layers className="w-3.5 h-3.5 text-amber-400" />
            <span>All-In-One Room Ratio Showcase</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-studio-text mt-2 tracking-tight">
            Explore Itemized Room Transformations
          </h2>
          <p className="text-xs sm:text-sm text-studio-muted mt-1 max-w-2xl">
            Inspect custom built-in joinery, lighting scenes, and estimated costs for every individual room category.
          </p>
        </div>

        <span className="text-xs text-amber-400 font-semibold bg-studio-card px-3.5 py-2 rounded-xl border border-studio-cardBorder shrink-0">
          💡 Click arrows to slide photos
        </span>
      </div>

      {/* Asymmetric Bento Grid (2 cols / 3 cols ratio layout) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* CARD 1: LIVING ROOM (7 cols wide) */}
        <div className="md:col-span-7 bg-studio-card rounded-3xl overflow-hidden border border-studio-cardBorder shadow-warm hover:border-studio-gold/40 transition-all duration-300 flex flex-col justify-between group relative h-[380px] sm:h-[440px]">
          <div className="relative w-full h-full overflow-hidden bg-black">
            <img
              src={roomData.living.images[slideIndexes.living]}
              alt={roomData.living.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-studio-card via-studio-card/40 to-transparent" />

            {/* Top Badges */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
              <span className="bg-studio-dark/80 backdrop-blur-md text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-amber-400/30">
                🛋️ Living & Dining Suite
              </span>
              <span className="bg-amber-400 text-studio-dark text-xs font-extrabold px-3 py-1 rounded-full shadow-md">
                Est. {roomData.living.budget}
              </span>
            </div>

            {/* Slide Arrows */}
            {roomData.living.images.length > 1 && (
              <div className="absolute inset-y-0 left-2 right-2 flex items-center justify-between z-20 pointer-events-none">
                <button
                  onClick={() => prevSlide('living', roomData.living.images.length)}
                  className="pointer-events-auto w-8 h-8 rounded-full bg-black/60 hover:bg-studio-gold text-white hover:text-studio-dark flex items-center justify-center transition-colors backdrop-blur-sm"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => nextSlide('living', roomData.living.images.length)}
                  className="pointer-events-auto w-8 h-8 rounded-full bg-black/60 hover:bg-studio-gold text-white hover:text-studio-dark flex items-center justify-center transition-colors backdrop-blur-sm"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Bottom Content Overlay */}
            <div className="absolute bottom-4 left-4 right-4 z-10 space-y-2">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                {roomData.living.title}
              </h3>
              <p className="text-xs text-stone-300 line-clamp-1">
                {roomData.living.tagline}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {roomData.living.features.map((feat, idx) => (
                  <span key={idx} className="bg-black/50 text-stone-300 text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-stone-700">
                    ✓ {feat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CARD 2: MASTER BEDROOM (5 cols wide) */}
        <div className="md:col-span-5 bg-studio-card rounded-3xl overflow-hidden border border-studio-cardBorder shadow-warm hover:border-studio-gold/40 transition-all duration-300 flex flex-col justify-between group relative h-[380px] sm:h-[440px]">
          <div className="relative w-full h-full overflow-hidden bg-black">
            <img
              src={roomData.bedroom.images[slideIndexes.bedroom]}
              alt={roomData.bedroom.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-studio-card via-studio-card/40 to-transparent" />

            <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
              <span className="bg-studio-dark/80 backdrop-blur-md text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-amber-400/30">
                🛌 Master Bedroom
              </span>
              <span className="bg-amber-400 text-studio-dark text-xs font-extrabold px-3 py-1 rounded-full shadow-md">
                Est. {roomData.bedroom.budget}
              </span>
            </div>

            {roomData.bedroom.images.length > 1 && (
              <div className="absolute inset-y-0 left-2 right-2 flex items-center justify-between z-20 pointer-events-none">
                <button
                  onClick={() => prevSlide('bedroom', roomData.bedroom.images.length)}
                  className="pointer-events-auto w-8 h-8 rounded-full bg-black/60 hover:bg-studio-gold text-white hover:text-studio-dark flex items-center justify-center transition-colors backdrop-blur-sm"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => nextSlide('bedroom', roomData.bedroom.images.length)}
                  className="pointer-events-auto w-8 h-8 rounded-full bg-black/60 hover:bg-studio-gold text-white hover:text-studio-dark flex items-center justify-center transition-colors backdrop-blur-sm"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="absolute bottom-4 left-4 right-4 z-10 space-y-2">
              <h3 className="font-display font-bold text-xl text-white">
                {roomData.bedroom.title}
              </h3>
              <p className="text-xs text-stone-300 line-clamp-1">
                {roomData.bedroom.tagline}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {roomData.bedroom.features.map((feat, idx) => (
                  <span key={idx} className="bg-black/50 text-stone-300 text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-stone-700">
                    ✓ {feat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CARD 3: MODULAR KITCHEN (4 cols wide) */}
        <div className="md:col-span-4 bg-studio-card rounded-3xl overflow-hidden border border-studio-cardBorder shadow-warm hover:border-studio-gold/40 transition-all duration-300 flex flex-col justify-between group relative h-[300px] sm:h-[340px]">
          <div className="relative w-full h-full overflow-hidden bg-black">
            <img
              src={roomData.kitchen.images[slideIndexes.kitchen]}
              alt={roomData.kitchen.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-studio-card via-studio-card/30 to-transparent" />

            <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
              <span className="bg-studio-dark/80 backdrop-blur-md text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-amber-400/30">
                🍳 Modular Kitchen
              </span>
              <span className="bg-amber-400 text-studio-dark text-xs font-extrabold px-3 py-1 rounded-full shadow-md">
                Est. {roomData.kitchen.budget}
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 z-10 space-y-1">
              <h3 className="font-display font-bold text-lg text-white">
                {roomData.kitchen.title}
              </h3>
              <p className="text-[11px] text-stone-300 line-clamp-1">
                {roomData.kitchen.tagline}
              </p>
            </div>
          </div>
        </div>

        {/* CARD 4: SPA BATHROOM (4 cols wide) */}
        <div className="md:col-span-4 bg-studio-card rounded-3xl overflow-hidden border border-studio-cardBorder shadow-warm hover:border-studio-gold/40 transition-all duration-300 flex flex-col justify-between group relative h-[300px] sm:h-[340px]">
          <div className="relative w-full h-full overflow-hidden bg-black">
            <img
              src={roomData.bathroom.images[slideIndexes.bathroom]}
              alt={roomData.bathroom.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-studio-card via-studio-card/30 to-transparent" />

            <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
              <span className="bg-studio-dark/80 backdrop-blur-md text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-amber-400/30">
                🛁 Spa Bathroom
              </span>
              <span className="bg-amber-400 text-studio-dark text-xs font-extrabold px-3 py-1 rounded-full shadow-md">
                Est. {roomData.bathroom.budget}
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 z-10 space-y-1">
              <h3 className="font-display font-bold text-lg text-white">
                {roomData.bathroom.title}
              </h3>
              <p className="text-[11px] text-stone-300 line-clamp-1">
                {roomData.bathroom.tagline}
              </p>
            </div>
          </div>
        </div>

        {/* CARD 5: BALCONY LOUNGE (4 cols wide) */}
        <div className="md:col-span-4 bg-studio-card rounded-3xl overflow-hidden border border-studio-cardBorder shadow-warm hover:border-studio-gold/40 transition-all duration-300 flex flex-col justify-between group relative h-[300px] sm:h-[340px]">
          <div className="relative w-full h-full overflow-hidden bg-black">
            <img
              src={roomData.balcony.images[slideIndexes.balcony]}
              alt={roomData.balcony.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-studio-card via-studio-card/30 to-transparent" />

            <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
              <span className="bg-studio-dark/80 backdrop-blur-md text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-amber-400/30">
                🌿 Balcony Lounge
              </span>
              <span className="bg-amber-400 text-studio-dark text-xs font-extrabold px-3 py-1 rounded-full shadow-md">
                Est. {roomData.balcony.budget}
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 z-10 space-y-1">
              <h3 className="font-display font-bold text-lg text-white">
                {roomData.balcony.title}
              </h3>
              <p className="text-[11px] text-stone-300 line-clamp-1">
                {roomData.balcony.tagline}
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
