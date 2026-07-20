'use client';

import React, { useState, useMemo } from 'react';
import { Calculator, Check, Sparkles, DollarSign, Layers, ArrowRight, ShieldCheck } from 'lucide-react';
import { CALCULATOR_ROOM_PRICING } from '../data/pricingPackages';

export default function RenovationCalculator({ onBookWithEstimate }) {
  const [propertyType, setPropertyType] = useState('2bhk');
  const [selectedRooms, setSelectedRooms] = useState(['living', 'master_bed', 'kitchen']);
  const [styleTier, setStyleTier] = useState('japandi');
  const [customSqFt, setCustomSqFt] = useState(850);

  // Toggle room check
  const toggleRoom = (roomId) => {
    if (selectedRooms.includes(roomId)) {
      if (selectedRooms.length === 1) return; // keep at least 1
      setSelectedRooms(selectedRooms.filter((id) => id !== roomId));
    } else {
      setSelectedRooms([...selectedRooms, roomId]);
    }
  };

  // Real-time estimate calculation logic with CLEAN ROUND OFF
  const calculation = useMemo(() => {
    const propConfig = CALCULATOR_ROOM_PRICING.propertyTypes.find((p) => p.id === propertyType) || CALCULATOR_ROOM_PRICING.propertyTypes[1];
    const tierConfig = CALCULATOR_ROOM_PRICING.styleTiers.find((t) => t.id === styleTier) || CALCULATOR_ROOM_PRICING.styleTiers[0];

    // Base total from selected rooms
    let roomSum = 0;
    selectedRooms.forEach((roomId) => {
      const room = CALCULATOR_ROOM_PRICING.roomsSelection.find((r) => r.id === roomId);
      if (room) roomSum += room.cost;
    });

    // Apply sqft scale & style tier percentage add-on
    const sqFtMultiplier = customSqFt / 850;
    const subtotal = roomSum * sqFtMultiplier * (1 + tierConfig.addPercentage);
    
    // Clean Round Off to nearest $100
    const roundOff = (val) => Math.round(val / 100) * 100;

    const total = roundOff(subtotal);
    const carpentry = roundOff(subtotal * 0.45);
    const kitchen = selectedRooms.includes('kitchen') ? roundOff(subtotal * 0.25) : 0;
    const paintCivil = roundOff(subtotal * 0.18);
    const designFee = roundOff(subtotal * 0.12);

    const minEstimate = roundOff(total * 0.95);
    const maxEstimate = roundOff(total * 1.05);

    return {
      total,
      minEstimate,
      maxEstimate,
      carpentry,
      kitchen,
      paintCivil,
      designFee,
      tierConfig,
      propConfig
    };
  }, [propertyType, selectedRooms, styleTier, customSqFt]);

  return (
    <div className="w-full bg-studio-card rounded-3xl p-6 sm:p-8 shadow-warm border border-studio-cardBorder" id="cost-calculator">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-studio-cardBorder gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/30 mb-2">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Renovation Cost Estimator (Rounded Off)</span>
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-4xl text-studio-text tracking-tight">
            Transparent Budget Calculator
          </h2>
          <p className="text-xs sm:text-sm text-studio-muted mt-1">
            Configure your home parameters to get an instant itemized cost estimate with zero hidden surprises.
          </p>
        </div>

        <div className="bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-bold px-3.5 py-2 rounded-xl flex items-center space-x-2 shrink-0">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>100% Fixed Price Guarantee Applied</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
        
        {/* Left Inputs (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* 1. Select Property Type */}
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-studio-text">
              1. Select Home Type:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CALCULATOR_ROOM_PRICING.propertyTypes.map((prop) => (
                <button
                  key={prop.id}
                  onClick={() => setPropertyType(prop.id)}
                  className={`p-3.5 rounded-xl border text-left text-xs transition-all ${
                    propertyType === prop.id
                      ? 'border-amber-400 bg-studio-goldLight/30 ring-1 ring-amber-400/50 font-bold text-white'
                      : 'border-studio-cardBorder bg-studio-bg text-stone-300 hover:bg-studio-sand'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{prop.label}</span>
                    {propertyType === prop.id && <Check className="w-4 h-4 text-amber-400" />}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Custom Area Slider */}
          <div className="space-y-2 bg-studio-bg p-4 rounded-2xl border border-studio-cardBorder">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-stone-300">Approx. Carpet Area:</span>
              <span className="font-display font-extrabold text-amber-400 text-base">{customSqFt} sq ft</span>
            </div>
            <input
              type="range"
              min="400"
              max="2500"
              step="50"
              value={customSqFt}
              onChange={(e) => setCustomSqFt(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-stone-500">
              <span>400 sq ft (Studio)</span>
              <span>1,200 sq ft (3-BHK)</span>
              <span>2,500 sq ft (Villa)</span>
            </div>
          </div>

          {/* 3. Rooms Selection */}
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-studio-text">
              2. Select Rooms to Renovate:
            </label>
            <div className="space-y-2">
              {CALCULATOR_ROOM_PRICING.roomsSelection.map((room) => {
                const isSelected = selectedRooms.includes(room.id);
                return (
                  <button
                    key={room.id}
                    onClick={() => toggleRoom(room.id)}
                    className={`w-full p-3 rounded-xl border text-left text-xs transition-all flex items-center justify-between ${
                      isSelected
                        ? 'border-amber-400 bg-studio-dark ring-1 ring-amber-400/40 text-white font-bold'
                        : 'border-studio-cardBorder bg-studio-bg text-stone-400 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div>
                      <div className="font-bold">{room.name}</div>
                      <div className="text-[11px] text-stone-400 font-normal">{room.desc}</div>
                    </div>
                    <div className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                      isSelected ? 'bg-amber-400 border-amber-400 text-studio-dark' : 'border-stone-700 bg-studio-bg'
                    }`}>
                      {isSelected && <Check className="w-3.5 h-3.5 font-bold" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Style Tier */}
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-studio-text">
              3. Choose Interior Design Finish Tier:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {CALCULATOR_ROOM_PRICING.styleTiers.map((tier) => (
                <button
                  key={tier.id}
                  onClick={() => setStyleTier(tier.id)}
                  className={`p-3 rounded-xl border text-left text-xs transition-all flex flex-col justify-between ${
                    styleTier === tier.id
                      ? 'border-studio-terracotta bg-studio-terracotta/20 text-white font-bold ring-1 ring-studio-terracotta/40'
                      : 'border-studio-cardBorder bg-studio-bg text-stone-400 hover:bg-studio-sand'
                  }`}
                >
                  <div>
                    <span className="block font-bold">{tier.label}</span>
                    <span className="text-[10px] text-stone-400 font-normal mt-1 block">{tier.desc}</span>
                  </div>
                  {styleTier === tier.id && (
                    <span className="text-[10px] text-studio-terracotta font-extrabold mt-2 block">Selected</span>
                  )}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Output Panel (5 cols) */}
        <div className="lg:col-span-5 bg-studio-dark text-white p-6 rounded-3xl flex flex-col justify-between space-y-6 shadow-2xl relative overflow-hidden border border-studio-gold/30">
          
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <span className="text-xs font-bold text-stone-400 tracking-wider uppercase">Estimated Investment</span>
              <span className="text-[11px] text-amber-400 font-semibold bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
                Zero Hidden Charges
              </span>
            </div>

            {/* Price Output */}
            <div>
              <p className="text-xs text-stone-400">Estimated Total Cost Range (Rounded):</p>
              <div className="flex items-baseline space-x-2 mt-1">
                <span className="font-display font-extrabold text-3xl sm:text-4xl text-amber-300">
                  ${calculation.minEstimate.toLocaleString()} - ${calculation.maxEstimate.toLocaleString()}
                </span>
              </div>
              <p className="text-[11px] text-stone-400 mt-1">
                Calculated for ~{customSqFt} sq ft ({selectedRooms.length} rooms included)
              </p>
            </div>

            {/* Estimated Itemized Breakdown */}
            <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-2.5 text-xs">
              <div className="text-[11px] font-bold text-amber-400 uppercase tracking-wider mb-2">Itemized Rounded Estimate:</div>
              
              <div className="flex justify-between text-stone-300">
                <span>Custom Joinery & Storage (45%):</span>
                <span className="font-bold text-white">${calculation.carpentry.toLocaleString()}</span>
              </div>

              {calculation.kitchen > 0 && (
                <div className="flex justify-between text-stone-300">
                  <span>Modular Kitchen & Appliances (25%):</span>
                  <span className="font-bold text-white">${calculation.kitchen.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between text-stone-300">
                <span>Painting, Lighting & Civil Touchups (18%):</span>
                <span className="font-bold text-white">${calculation.paintCivil.toLocaleString()}</span>
              </div>

              <div className="flex justify-between text-stone-300 border-t border-stone-800 pt-2">
                <span>3D Renders, Procurement & Supervision (12%):</span>
                <span className="font-bold text-white">${calculation.designFee.toLocaleString()}</span>
              </div>
            </div>

            <div className="bg-stone-900 p-3 rounded-xl border border-stone-800 text-[11px] text-stone-300 flex items-start space-x-2">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Includes site measurement, 3D visual preview, material sampling, and 1-year warranty.</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-3 pt-2">
            <button
              onClick={() => onBookWithEstimate(calculation)}
              className="w-full py-4 px-4 rounded-full text-xs font-extrabold text-studio-dark bg-amber-400 hover:bg-amber-300 shadow-xl transition-all hover:scale-105 flex items-center justify-center space-x-2 group"
            >
              <span>Book Consultation with This Estimate</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <p className="text-[10px] text-stone-500 text-center">
              No commitment required • Locking estimate locks pricing for 30 days
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
