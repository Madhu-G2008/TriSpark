'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, Compass, Menu, X, PhoneCall, Layers, DollarSign, FolderKanban, Info } from 'lucide-react';

export default function Navbar({ onOpenQuiz }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Showcase', href: '/portfolio', icon: FolderKanban },
    { label: '3D Studio', href: '/#visualizer-3d', icon: Layers },
    { label: 'Roadmap', href: '/process', icon: Compass },
    { label: 'Estimator', href: '/pricing', icon: DollarSign },
    { label: 'Studio', href: '/about', icon: Info },
  ];

  return (
    <header className="fixed top-3 left-0 right-0 z-50 px-3 sm:px-6 transition-all duration-300">
      <div className="max-w-6xl mx-auto">
        <nav className="glass-pill-nav rounded-full px-3.5 py-2 sm:px-5 sm:py-2.5 flex items-center justify-between transition-all duration-300">
          
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 rounded-full bg-amber-400 text-studio-dark font-display font-extrabold flex items-center justify-center text-sm shadow-md group-hover:scale-105 transition-transform">
              ⚡
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-sm sm:text-base tracking-tight text-white group-hover:text-amber-300 transition-colors">
                TriSpark
              </span>
              <span className="text-[9px] uppercase tracking-widest text-amber-400 font-semibold -mt-1 hidden sm:inline">
                Design Studio
              </span>
            </div>
          </Link>

          {/* Unique Compact Nav Links */}
          <div className="hidden md:flex items-center space-x-1 bg-studio-dark/60 p-1 rounded-full border border-stone-800">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center space-x-1.5 ${
                    isActive
                      ? 'bg-amber-400 text-studio-dark shadow-sm'
                      : 'text-stone-300 hover:text-white hover:bg-stone-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center space-x-2">
            
            {/* Style Quiz Button */}
            <button
              onClick={onOpenQuiz}
              className="hidden lg:flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-amber-300 bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>Style Quiz</span>
            </button>

            {/* Book Audit Button */}
            <Link
              href="/book"
              className="px-4 py-2 rounded-full text-xs font-extrabold text-studio-dark bg-amber-400 hover:bg-amber-300 transition-all shadow-md flex items-center space-x-1 hover:scale-105"
            >
              <PhoneCall className="w-3.5 h-3.5 text-studio-dark" />
              <span>Book Audit</span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-stone-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>

        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden max-w-sm mx-auto mt-2 p-4 rounded-3xl bg-studio-card/95 backdrop-blur-xl border border-studio-cardBorder shadow-2xl space-y-2 animate-fadeIn">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block p-3 rounded-xl text-xs font-bold text-stone-300 hover:text-white hover:bg-studio-sand"
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQuiz();
            }}
            className="w-full text-left p-3 rounded-xl text-xs font-bold text-amber-400 bg-amber-400/10 border border-amber-400/30 flex items-center space-x-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Find My Style Match (Quiz)</span>
          </button>
        </div>
      )}
    </header>
  );
}
