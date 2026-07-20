'use client';

import React, { useState, useRef, useCallback } from 'react';
import { ArrowLeftRight, Sparkles, DollarSign } from 'lucide-react';

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  title = "2-BHK Apartment Makeover",
  budget = "$18,500 Total Budget",
  duration = "4 Weeks Handover"
}) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPos(percentage);
  }, []);

  const handleTouchMove = (e) => {
    if (isDragging) handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e) => {
    if (isDragging) handleMove(e.clientX);
  };

  return (
    <div className="bg-studio-card rounded-3xl overflow-hidden shadow-2xl border border-studio-cardBorder p-3 sm:p-4 space-y-3">
      
      {/* Header Badge */}
      <div className="flex items-center justify-between text-xs px-2">
        <div className="flex items-center space-x-1.5 text-amber-400 font-bold">
          <Sparkles className="w-4 h-4" />
          <span className="font-display">{title}</span>
        </div>
        <span className="bg-amber-400/10 text-amber-300 px-3 py-1 rounded-full border border-amber-400/30 text-[11px] font-bold">
          {budget}
        </span>
      </div>

      {/* Interactive Slider Container */}
      <div
        ref={containerRef}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
        onTouchMove={handleTouchMove}
        className="relative w-full h-[280px] sm:h-[340px] rounded-2xl overflow-hidden cursor-ew-resize select-none border border-stone-800 bg-black"
      >
        {/* AFTER IMAGE (Underneath Layer) */}
        <img
          src={afterImage}
          alt="After Interior Transformation"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-amber-400 text-studio-dark font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md shadow-md z-10">
          AFTER (TriSpark Design)
        </div>

        {/* BEFORE IMAGE (Clipped Layer) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPos}%` }}
        >
          <img
            src={beforeImage}
            alt="Before Renovation State"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%' }}
          />
          <div className="absolute top-3 left-3 bg-stone-900/90 text-stone-300 font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md border border-stone-700 z-10">
            BEFORE (Original State)
          </div>
        </div>

        {/* Vertical Divider Line with Drag Knob */}
        <div
          className="absolute inset-y-0 w-0.5 bg-amber-400 shadow-lg z-20"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-amber-400 text-studio-dark flex items-center justify-center shadow-xl border-2 border-studio-dark font-bold hover:scale-110 transition-transform">
            <ArrowLeftRight className="w-4 h-4" />
          </div>
        </div>

      </div>

      <div className="flex items-center justify-between text-[11px] text-stone-400 px-2">
        <span>👈 Drag slider to compare transformation</span>
        <span className="font-bold text-stone-300">{duration}</span>
      </div>

    </div>
  );
}
