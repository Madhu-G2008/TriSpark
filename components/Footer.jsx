'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Sparkles, ArrowRight, ShieldCheck, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer({ onOpenQuiz }) {
  return (
    <footer className="bg-studio-dark text-white pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Brand Info (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-amber-400 text-studio-dark font-display font-extrabold flex items-center justify-center text-sm">
                ⚡
              </div>
              <span className="font-display font-bold text-xl text-white">TriSpark Interior Studio</span>
            </Link>

            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              Empowering budget-conscious homeowners with accessible portfolio evidence, transparent 100% itemized pricing, and 3D spatial planning before consultation.
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-full bg-studio-card hover:bg-amber-400 hover:text-studio-dark text-stone-400 flex items-center justify-center transition-colors border border-stone-800">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-studio-card hover:bg-amber-400 hover:text-studio-dark text-stone-400 flex items-center justify-center transition-colors border border-stone-800">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-studio-card hover:bg-amber-400 hover:text-studio-dark text-stone-400 flex items-center justify-center transition-colors border border-stone-800">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Explore Studio</h4>
            <ul className="space-y-2 text-xs text-stone-400 font-medium">
              <li><Link href="/portfolio" className="hover:text-amber-300 transition-colors">Portfolio & Cost Breakdowns</Link></li>
              <li><Link href="/process" className="hover:text-amber-300 transition-colors">5-Step Process Roadmap</Link></li>
              <li><Link href="/pricing" className="hover:text-amber-300 transition-colors">Renovation Cost Calculator</Link></li>
              <li><Link href="/about" className="hover:text-amber-300 transition-colors">About Our Design Team</Link></li>
              <li><button onClick={onOpenQuiz} className="text-amber-400 hover:underline">Find My Style Match (Quiz)</button></li>
            </ul>
          </div>

          {/* Contact Details (5 cols) */}
          <div className="md:col-span-5 space-y-3">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Studio Contact & Hours</h4>
            <div className="space-y-2 text-xs text-stone-400">
              <p className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>104 Studio Row, Design District, Suite 402</span>
              </p>
              <p className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>+1 (555) 019-2834 (Mon - Sat, 9 AM - 7 PM)</span>
              </p>
              <p className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>hello@trisparkstudio.com</span>
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/book"
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full text-xs font-bold text-studio-dark bg-amber-400 hover:bg-amber-300 transition-colors shadow-md"
              >
                <span>Schedule Free 30-Min Audit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} TriSpark Interior Design Studio. All rights reserved.</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Zero-Hidden-Fee Pledge</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
