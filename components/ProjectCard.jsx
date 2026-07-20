import React from 'react';
import { DollarSign, Clock, Maximize2, ArrowUpRight, Star } from 'lucide-react';

export default function ProjectCard({ project, onOpenDetail }) {
  return (
    <div className="group bg-studio-card rounded-2xl overflow-hidden shadow-warm hover:shadow-warm-hover border border-studio-cardBorder hover:border-amber-400/50 transition-all duration-300 flex flex-col h-full hover:-translate-y-1">
      
      {/* Image Thumbnail Container */}
      <div className="relative h-56 sm:h-64 overflow-hidden bg-black">
        <img
          src={project.afterImage}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-studio-card via-studio-card/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
          <span className="bg-studio-dark/80 backdrop-blur-md text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-amber-400/30 shadow-sm">
            {project.style}
          </span>
          <span className="bg-amber-400 text-studio-dark text-xs font-extrabold px-3 py-1 rounded-full shadow-md flex items-center space-x-1">
            <DollarSign className="w-3.5 h-3.5 text-studio-dark" />
            <span>{project.budgetFormatted}</span>
          </span>
        </div>

        {/* Bottom Image Stats Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-medium z-10">
          <div className="flex items-center space-x-3 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-stone-800">
            <span className="flex items-center space-x-1">
              <Clock className="w-3 h-3 text-amber-400" />
              <span>{project.durationWeeks} Weeks</span>
            </span>
            <span className="text-stone-500">•</span>
            <span className="flex items-center space-x-1">
              <Maximize2 className="w-3 h-3 text-amber-400" />
              <span>{project.areaSqFt} sq ft</span>
            </span>
          </div>
          <div className="flex items-center space-x-1 bg-amber-500 text-studio-dark font-extrabold px-2 py-0.5 rounded text-[11px]">
            <Star className="w-3 h-3 fill-current" />
            <span>{project.rating}</span>
          </div>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-semibold text-amber-400 mb-1">
            <span>{project.homeType}</span>
            <span>•</span>
            <span>{project.location}</span>
          </div>

          <h3 className="font-display font-bold text-white text-lg group-hover:text-amber-300 transition-colors leading-snug">
            {project.title}
          </h3>

          <p className="text-xs text-stone-300 line-clamp-2 mt-1.5 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Key Highlight Pill */}
        <div className="bg-studio-bg rounded-xl p-3 border border-stone-800">
          <p className="text-[11px] text-stone-300 italic font-medium">
            "{project.clientQuote}"
          </p>
          <p className="text-[10px] font-bold text-amber-400 mt-1">
            — {project.clientName} ({project.clientRole})
          </p>
        </div>

        {/* CTA Button */}
        <button
          onClick={() => onOpenDetail(project)}
          className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-studio-bg hover:bg-amber-400 hover:text-studio-dark transition-all duration-200 group/btn border border-stone-800"
        >
          <span>View Cost Breakdown & Floor Plan</span>
          <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </button>
      </div>

    </div>
  );
}
