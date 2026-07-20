'use client';

import React, { useState } from 'react';
import { Eye, Layers, Sun, Moon, Sparkles, Box, CheckCircle2 } from 'lucide-react';

export default function RoomVisualizer3D() {
  const [activeRoom, setActiveRoom] = useState('living');
  const [lightingMode, setLightingMode] = useState('day');
  const [activeLayoutVariant, setActiveLayoutVariant] = useState('open_plan');

  const roomsData = {
    living: {
      name: 'Living & Dining Suite',
      estCost: '$7,200 - $14,800',
      dayImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
      nightImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
      specs: [
        'Concealed warm cove LED lighting',
        'Slatted oak room partition with storage',
        'Built-in banquette dining seating',
        'Low-VOC organic plaster finish'
      ]
    },
    bedroom: {
      name: 'Master Bedroom Sanctuary',
      estCost: '$4,800 - $8,200',
      dayImage: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80',
      nightImage: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
      specs: [
        'Low platform white oak bed frame',
        'Tactile micro-cement feature wall',
        'Shoji-inspired translucent sliders',
        'Integrated bed headboard ambient lighting'
      ]
    },
    kitchen: {
      name: 'Modular Kitchen Upgrade',
      estCost: '$6,500 - $11,500',
      dayImage: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
      nightImage: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80',
      specs: [
        'Matte anti-fingerprint cabinet panels',
        'Quartz composite waterfall countertop',
        'Soft-close Blum drawer hardware',
        'Under-cabinet LED strip task lights'
      ]
    }
  };

  const currentRoom = roomsData[activeRoom];

  return (
    <div className="bg-studio-card rounded-3xl p-6 sm:p-8 shadow-warm border border-studio-cardBorder space-y-6" id="visualizer-3d">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-800 pb-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/30">
            <Box className="w-3.5 h-3.5" />
            <span>Interactive 3D Spatial Visualizer</span>
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-4xl text-white mt-1">
            Preview 3D Lighting & Layout Variations
          </h2>
          <p className="text-xs sm:text-sm text-stone-300">
            Toggle room categories and day/night ambient lighting scenes before approving construction.
          </p>
        </div>

        {/* Day/Night Lighting Scene Toggle */}
        <div className="flex items-center space-x-2 bg-studio-bg p-1.5 rounded-full border border-stone-800 shrink-0">
          <button
            onClick={() => setLightingMode('day')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center space-x-1.5 ${
              lightingMode === 'day' ? 'bg-amber-400 text-studio-dark shadow-sm' : 'text-stone-400 hover:text-white'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>Natural Daylight</span>
          </button>

          <button
            onClick={() => setLightingMode('night')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center space-x-1.5 ${
              lightingMode === 'night' ? 'bg-amber-400 text-studio-dark shadow-sm' : 'text-stone-400 hover:text-white'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>Concealed Warm Evening Cove</span>
          </button>
        </div>
      </div>

      {/* Room Category Tabs */}
      <div className="flex space-x-2 overflow-x-auto pb-1">
        {Object.keys(roomsData).map((roomKey) => (
          <button
            key={roomKey}
            onClick={() => setActiveRoom(roomKey)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              activeRoom === roomKey
                ? 'bg-amber-400 text-studio-dark font-extrabold shadow-sm'
                : 'bg-studio-bg text-stone-300 hover:bg-studio-sand border border-stone-800'
            }`}
          >
            {roomsData[roomKey].name}
          </button>
        ))}
      </div>

      {/* 3D Display Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Render Preview Box (8 cols) */}
        <div className="lg:col-span-8 relative h-[300px] sm:h-[400px] rounded-3xl overflow-hidden shadow-2xl border border-stone-800 bg-black group">
          <img
            src={lightingMode === 'day' ? currentRoom.dayImage : currentRoom.nightImage}
            alt={currentRoom.name}
            className="w-full h-full object-cover transition-all duration-700 opacity-90 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex items-center space-x-2">
            <span className="bg-studio-dark/80 backdrop-blur-md text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-amber-400/30">
              3D Render Scene • {lightingMode === 'day' ? 'Daylight Simulation' : 'Concealed LED Warm Lighting'}
            </span>
          </div>

          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
            <div>
              <h3 className="font-display font-bold text-lg">{currentRoom.name}</h3>
              <p className="text-stone-300 text-[11px]">Estimated Turn-key Range: <strong className="text-amber-300">{currentRoom.estCost}</strong></p>
            </div>

            <span className="bg-amber-400 text-studio-dark text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              photorealistic match
            </span>
          </div>
        </div>

        {/* Specifications List (4 cols) */}
        <div className="lg:col-span-4 bg-studio-bg p-6 rounded-3xl border border-stone-800 space-y-4">
          <h4 className="font-display font-bold text-sm text-amber-400 uppercase tracking-wider">Included Specifications:</h4>
          
          <div className="space-y-2.5 text-xs text-stone-300">
            {currentRoom.specs.map((spec, idx) => (
              <div key={idx} className="flex items-start space-x-2.5 bg-studio-card p-3 rounded-xl border border-stone-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{spec}</span>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-stone-800 text-[11px] text-stone-400">
            💡 Free 3D visual render changes included during Step 2 of our design roadmap.
          </div>
        </div>

      </div>

    </div>
  );
}
