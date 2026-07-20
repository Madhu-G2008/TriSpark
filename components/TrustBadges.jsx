import React from 'react';
import { ShieldCheck, Award, Clock, Users, ThumbsUp, DollarSign } from 'lucide-react';

export default function TrustBadges() {
  const stats = [
    { label: 'Completed Home Projects', value: '185+', icon: ThumbsUp },
    { label: 'Fixed Price Guarantee', value: '100%', icon: ShieldCheck },
    { label: 'Average Handover Time', value: '3.8 Weeks', icon: Clock },
    { label: 'Client Satisfaction Score', value: '4.9 / 5', icon: Award },
  ];

  return (
    <div className="bg-studio-card border-y border-stone-800 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="space-y-1.5 p-4 rounded-2xl bg-studio-bg border border-stone-800/80">
                <Icon className="w-6 h-6 text-amber-400 mx-auto" />
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs text-stone-400 font-semibold">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
