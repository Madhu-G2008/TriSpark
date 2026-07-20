'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Sparkles, FolderKanban, ArrowUpDown } from 'lucide-react';
import ProjectCard from '@/components/ProjectCard';
import { PROJECTS, DESIGN_STYLES, BUDGET_CATEGORIES, ROOM_TYPES } from '@/data/projectsData';

export default function PortfolioPage() {
  const [selectedStyle, setSelectedStyle] = useState('all');
  const [selectedBudget, setSelectedBudget] = useState('all');
  const [selectedRoom, setSelectedRoom] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((p) => {
      if (selectedStyle !== 'all' && p.style !== selectedStyle) return false;
      if (selectedBudget !== 'all' && p.budgetCategory !== selectedBudget) return false;
      if (selectedRoom !== 'all' && p.roomType !== selectedRoom) return false;
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = p.title.toLowerCase().includes(query);
        const matchesDesc = p.description.toLowerCase().includes(query);
        const matchesLocation = p.location.toLowerCase().includes(query);
        const matchesStyle = p.style.toLowerCase().includes(query);
        if (!matchesTitle && !matchesDesc && !matchesLocation && !matchesStyle) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price_asc') return a.totalBudget - b.totalBudget;
      if (sortBy === 'price_desc') return b.totalBudget - a.totalBudget;
      if (sortBy === 'duration') return a.durationWeeks - b.durationWeeks;
      return 0;
    });
  }, [selectedStyle, selectedBudget, selectedRoom, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedStyle('all');
    setSelectedBudget('all');
    setSelectedRoom('all');
    setSearchQuery('');
    setSortBy('featured');
  };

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
    <div className="pt-24 sm:pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 bg-studio-bg text-studio-text">
      
      {/* Header Banner */}
      <div className="bg-studio-card rounded-3xl p-6 sm:p-10 shadow-warm border border-studio-cardBorder">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/30">
              <FolderKanban className="w-3.5 h-3.5" />
              <span>Accessible Portfolio Archive</span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
              Explore Completed Projects by Style & Budget
            </h1>
            <p className="text-xs sm:text-sm text-stone-300">
              Every project listed here includes a transparent itemized cost breakdown, client testimonial, and room layout. Filter to find homes similar to yours!
            </p>
          </div>

          <button
            onClick={handleOpenQuiz}
            className="px-5 py-3 rounded-full text-xs font-bold text-amber-400 bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 transition-colors shrink-0 flex items-center space-x-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Find My Style Match (Quiz)</span>
          </button>
        </div>
      </div>

      {/* FILTER BAR SECTION */}
      <div className="bg-studio-card p-5 rounded-2xl shadow-sm border border-studio-cardBorder space-y-4">
        
        {/* Top Controls: Search & Sort */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keyword, location, room..."
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-stone-800 focus:outline-none focus:border-amber-400 bg-studio-bg text-white"
            />
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto justify-end text-xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-stone-400" />
            <span className="text-stone-400 font-medium">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-studio-bg border border-stone-800 rounded-xl px-3 py-2 text-white font-semibold focus:outline-none focus:border-amber-400"
            >
              <option value="featured">Featured Projects</option>
              <option value="price_asc">Budget: Low to High</option>
              <option value="price_desc">Budget: High to Low</option>
              <option value="duration">Fastest Handover</option>
            </select>
          </div>

        </div>

        {/* Filter Categories */}
        <div className="space-y-3 pt-2 border-t border-stone-800">
          
          {/* Style */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider w-16">Style:</span>
            {DESIGN_STYLES.map((style) => (
              <button
                key={style.id}
                onClick={() => setSelectedStyle(style.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedStyle === style.id
                    ? 'bg-amber-400 text-studio-dark font-bold shadow-xs'
                    : 'bg-studio-bg text-stone-300 hover:bg-studio-sand border border-stone-800'
                }`}
              >
                {style.label}
              </button>
            ))}
          </div>

          {/* Budget */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider w-16">Budget:</span>
            {BUDGET_CATEGORIES.map((b) => (
              <button
                key={b.id}
                onClick={() => setSelectedBudget(b.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedBudget === b.id
                    ? 'bg-amber-400 text-studio-dark font-bold shadow-xs'
                    : 'bg-studio-bg text-stone-300 hover:bg-studio-sand border border-stone-800'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>

          {/* Room */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider w-16">Room:</span>
            {ROOM_TYPES.map((r) => (
              <button
                key={r.id}
                onClick={() => setSelectedRoom(r.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedRoom === r.id
                    ? 'bg-amber-400 text-studio-dark font-bold shadow-xs'
                    : 'bg-studio-bg text-stone-300 hover:bg-studio-sand border border-stone-800'
                }`}
              >
                {r.label}
              </button>
            ))}

            {(selectedStyle !== 'all' || selectedBudget !== 'all' || selectedRoom !== 'all' || searchQuery !== '') && (
              <button
                onClick={resetFilters}
                className="ml-auto text-xs font-bold text-amber-400 hover:underline"
              >
                Reset All Filters
              </button>
            )}
          </div>

        </div>

      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-stone-400 px-1">
        <span>Showing <strong className="text-white font-bold">{filteredProjects.length}</strong> matching projects</span>
        <span>Click any card to view full itemized cost sheet</span>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenDetail={handleOpenDetail}
            />
          ))}
        </div>
      ) : (
        <div className="bg-studio-card rounded-3xl p-12 text-center border border-studio-cardBorder space-y-4">
          <p className="font-display text-xl font-bold text-white">No projects found matching these specific filters.</p>
          <p className="text-xs text-stone-400">Try broadening your search or resetting filters to see our full portfolio.</p>
          <button
            onClick={resetFilters}
            className="px-5 py-2.5 rounded-full text-xs font-bold text-studio-dark bg-amber-400 hover:bg-amber-300 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}

    </div>
  );
}
