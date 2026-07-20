'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { PhoneCall, CheckCircle2, UploadCloud, ArrowRight, ArrowLeft, ShieldCheck, DollarSign, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

function BookFormContent() {
  const searchParams = useSearchParams();
  const prefilledStyle = searchParams.get('style');
  const prefilledEstimate = searchParams.get('estimate');

  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    homeType: '2-BHK Apartment',
    sqFt: '850',
    propertyStatus: 'Key Handover Completed (Ready for Renovation)',
    preferredStyle: prefilledStyle || 'Japandi',
    budgetRange: prefilledEstimate ? `$${Number(prefilledEstimate).toLocaleString()} Estimated Total` : '$15,000 - $25,000',
    consultationMode: 'virtual',
    selectedDate: '2026-07-25',
    selectedTime: '10:00 AM',
    fullName: '',
    email: '',
    phone: '',
    address: '',
    notes: ''
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {}
  };

  return (
    <div className="pt-24 sm:pt-32 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {!isSubmitted ? (
        <div className="bg-studio-card rounded-3xl p-6 sm:p-10 shadow-2xl border border-studio-cardBorder space-y-8">
          
          {/* Itemized Booking Summary Header Card if coming with Estimate or Style */}
          {(prefilledEstimate || prefilledStyle) && (
            <div className="bg-studio-dark p-6 rounded-2xl border border-studio-gold/40 shadow-xl space-y-3">
              <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                <div className="flex items-center space-x-2 text-amber-400">
                  <Sparkles className="w-4 h-4 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider">Your Custom Estimate Locked In</span>
                </div>
                <span className="bg-emerald-950 text-emerald-300 text-[11px] font-bold px-3 py-1 rounded-full border border-emerald-500/40">
                  100% Fixed Price Guarantee
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs pt-1">
                <div>
                  <span className="text-stone-400 font-medium">Target Total Budget:</span>
                  <p className="font-display font-extrabold text-2xl text-amber-300">
                    {prefilledEstimate ? `$${Number(prefilledEstimate).toLocaleString()}` : formData.budgetRange}
                  </p>
                </div>
                <div>
                  <span className="text-stone-400 font-medium">Selected Design Style:</span>
                  <p className="font-bold text-white text-sm mt-1">{formData.preferredStyle}</p>
                </div>
                <div>
                  <span className="text-stone-400 font-medium">Estimated Handover:</span>
                  <p className="font-bold text-white text-sm mt-1">3 to 5 Weeks Turn-key</p>
                </div>
              </div>
            </div>
          )}

          {/* Header */}
          <div className="text-center space-y-2 border-b border-studio-cardBorder pb-6">
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/30">
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Step 1: Free Consultation Booking</span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-studio-text tracking-tight">
              Book Your Free 30-Minute Design & Budget Audit
            </h1>
            <p className="text-xs sm:text-sm text-studio-muted">
              Zero obligation • Discuss room layout ideas, strict budget limits & photorealistic 3D options with our senior designer.
            </p>

            {/* Step Indicator */}
            <div className="flex justify-center items-center space-x-3 pt-4 text-xs font-bold">
              <span className={`px-3 py-1 rounded-full ${step >= 1 ? 'bg-amber-400 text-studio-dark font-extrabold' : 'bg-studio-sand text-stone-400'}`}>
                1. Scope & Budget
              </span>
              <span className="text-stone-600">•</span>
              <span className={`px-3 py-1 rounded-full ${step >= 2 ? 'bg-amber-400 text-studio-dark font-extrabold' : 'bg-studio-sand text-stone-400'}`}>
                2. Schedule & Slot
              </span>
              <span className="text-stone-600">•</span>
              <span className={`px-3 py-1 rounded-full ${step >= 3 ? 'bg-amber-400 text-studio-dark font-extrabold' : 'bg-studio-sand text-stone-400'}`}>
                3. Contact Info
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* STEP 1: SCOPE & BUDGET */}
            {step === 1 && (
              <div className="space-y-6 animate-fadeIn">
                
                <div className="space-y-3">
                  <label className="block text-xs font-bold uppercase tracking-wider text-studio-text">
                    Property Layout & Size:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {['1-BHK Flat', '2-BHK Apartment', '3-BHK House', 'Villa / Duplex'].map((type) => (
                      <button
                        type="button"
                        key={type}
                        onClick={() => handleChange('homeType', type)}
                        className={`p-3.5 rounded-xl border text-xs font-semibold text-left transition-all ${
                          formData.homeType === type
                            ? 'border-amber-400 bg-studio-goldLight/30 text-white font-bold ring-1 ring-amber-400/50'
                            : 'border-studio-cardBorder bg-studio-bg text-stone-300 hover:bg-studio-sand'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-studio-text mb-1">Approx Carpet Area (Sq. Ft):</label>
                    <input
                      type="text"
                      value={formData.sqFt}
                      onChange={(e) => handleChange('sqFt', e.target.value)}
                      placeholder="e.g. 850"
                      className="w-full text-xs p-3.5 rounded-xl border border-studio-cardBorder focus:outline-none focus:border-amber-400 bg-studio-bg text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-studio-text mb-1">Target Budget Range:</label>
                    <select
                      value={formData.budgetRange}
                      onChange={(e) => handleChange('budgetRange', e.target.value)}
                      className="w-full text-xs p-3.5 rounded-xl border border-studio-cardBorder focus:outline-none focus:border-amber-400 bg-studio-bg text-white font-semibold"
                    >
                      <option value="Under $12,000">Under $12,000 (Essential Revamp)</option>
                      <option value="$12,000 - $20,000">$12,000 - $20,000 (Signature Japandi/Scandi)</option>
                      <option value="$20,000 - $35,000">$20,000 - $35,000 (Turn-key Modern Home)</option>
                      <option value="$35,000+">$35,000+ (Full Bespoke Villa)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-studio-text mb-1">Preferred Aesthetic Style:</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {['Japandi', 'Scandinavian', 'Modern Minimalist', 'Warm Bohemian'].map((st) => (
                      <button
                        type="button"
                        key={st}
                        onClick={() => handleChange('preferredStyle', st)}
                        className={`p-3 rounded-xl border text-xs text-center font-semibold transition-all ${
                          formData.preferredStyle === st
                            ? 'border-studio-terracotta bg-studio-terracotta/20 text-white font-bold'
                            : 'border-studio-cardBorder bg-studio-bg text-stone-300'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-8 py-3.5 rounded-full text-xs font-extrabold text-studio-dark bg-amber-400 hover:bg-amber-300 transition-colors flex items-center space-x-1 shadow-md"
                  >
                    <span>Next: Select Date & Slot</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            )}

            {/* STEP 2: DATE & SLOT */}
            {step === 2 && (
              <div className="space-y-6 animate-fadeIn">
                
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-studio-text mb-2">
                    Select Consultation Mode:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleChange('consultationMode', 'virtual')}
                      className={`p-4 rounded-2xl border text-left text-xs space-y-1 transition-all ${
                        formData.consultationMode === 'virtual'
                          ? 'border-amber-400 bg-studio-goldLight/30 ring-1 ring-amber-400/50 font-bold text-white'
                          : 'border-studio-cardBorder bg-studio-bg text-stone-400'
                      }`}
                    >
                      <div className="font-bold flex items-center space-x-1 text-white">
                        <span>💻 Virtual Video Call (Google Meet / Zoom)</span>
                      </div>
                      <p className="text-[11px] text-stone-400 font-normal">Ideal for fast initial 3D review & budget audit.</p>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleChange('consultationMode', 'in_home')}
                      className={`p-4 rounded-2xl border text-left text-xs space-y-1 transition-all ${
                        formData.consultationMode === 'in_home'
                          ? 'border-amber-400 bg-studio-goldLight/30 ring-1 ring-amber-400/50 font-bold text-white'
                          : 'border-studio-cardBorder bg-studio-bg text-stone-400'
                      }`}
                    >
                      <div className="font-bold flex items-center space-x-1 text-white">
                        <span>🏠 In-Home Site Visit & Material Board</span>
                      </div>
                      <p className="text-[11px] text-stone-400 font-normal">Our designer visits your site with physical swatches.</p>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-studio-text mb-1">Select Preferred Date:</label>
                    <input
                      type="date"
                      value={formData.selectedDate}
                      onChange={(e) => handleChange('selectedDate', e.target.value)}
                      className="w-full text-xs p-3.5 rounded-xl border border-studio-cardBorder focus:outline-none focus:border-amber-400 bg-studio-bg text-white font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-studio-text mb-1">Select Time Slot:</label>
                    <select
                      value={formData.selectedTime}
                      onChange={(e) => handleChange('selectedTime', e.target.value)}
                      className="w-full text-xs p-3.5 rounded-xl border border-studio-cardBorder focus:outline-none focus:border-amber-400 bg-studio-bg text-white font-semibold"
                    >
                      <option value="10:00 AM">10:00 AM (Morning Slot)</option>
                      <option value="02:00 PM">02:00 PM (Afternoon Slot)</option>
                      <option value="05:30 PM">05:30 PM (Evening Slot)</option>
                      <option value="07:00 PM">07:00 PM (After Work Slot)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold text-stone-400 hover:text-white flex items-center space-x-1"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="px-8 py-3.5 rounded-full text-xs font-extrabold text-studio-dark bg-amber-400 hover:bg-amber-300 transition-colors flex items-center space-x-1"
                  >
                    <span>Next: Your Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            )}

            {/* STEP 3: CONTACT INFO */}
            {step === 3 && (
              <div className="space-y-6 animate-fadeIn">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-studio-text mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="e.g. Elena Vance"
                      className="w-full text-xs p-3.5 rounded-xl border border-studio-cardBorder focus:outline-none focus:border-amber-400 bg-studio-bg text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-studio-text mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="elena@example.com"
                      className="w-full text-xs p-3.5 rounded-xl border border-studio-cardBorder focus:outline-none focus:border-amber-400 bg-studio-bg text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-studio-text mb-1">Phone Number (WhatsApp updates) *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+1 (555) 019-2834"
                      className="w-full text-xs p-3.5 rounded-xl border border-studio-cardBorder focus:outline-none focus:border-amber-400 bg-studio-bg text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-studio-text mb-1">Property Location / Address</label>
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => handleChange('address', e.target.value)}
                      placeholder="e.g. Oakridge Ridge, Tower B, Apt 402"
                      className="w-full text-xs p-3.5 rounded-xl border border-studio-cardBorder focus:outline-none focus:border-amber-400 bg-studio-bg text-white"
                    />
                  </div>
                </div>

                {/* Simulated Floor Plan Upload */}
                <div className="p-4 rounded-2xl border-2 border-dashed border-stone-700 bg-studio-bg text-center space-y-2">
                  <UploadCloud className="w-8 h-8 text-amber-400 mx-auto" />
                  <p className="text-xs font-bold text-white">Attach Floor Plan or Room Photos (Optional)</p>
                  <p className="text-[11px] text-stone-400">Drag & drop PNG, JPG, or PDF (Max 15MB)</p>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold text-stone-400 hover:text-white flex items-center space-x-1"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  <button
                    type="submit"
                    className="px-8 py-3.5 rounded-full text-xs font-extrabold text-studio-dark bg-amber-400 hover:bg-amber-300 shadow-xl transition-colors flex items-center space-x-2"
                  >
                    <span>Confirm & Book Consultation</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                </div>

              </div>
            )}

          </form>

        </div>
      ) : (
        
        /* CONFIRMATION SUCCESS SCREEN */
        <div className="bg-studio-card rounded-3xl p-8 sm:p-12 shadow-2xl border border-studio-cardBorder text-center space-y-6 animate-fadeIn">
          <div className="w-20 h-20 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="bg-emerald-950 text-emerald-300 text-xs font-bold px-3.5 py-1 rounded-full border border-emerald-500/40">
              Booking Confirmed • Ref #TSP-{Math.floor(100000 + Math.random() * 900000)}
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              We Can't Wait to Design Your Home!
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 max-w-lg mx-auto">
              Thank you, <strong className="text-white font-bold">{formData.fullName || 'Valued Homeowner'}</strong>. Your consultation details have been sent to your email (<strong className="text-amber-300">{formData.email || 'your email'}</strong>).
            </p>
          </div>

          <div className="bg-studio-dark p-6 rounded-2xl border border-studio-gold/30 text-xs text-stone-300 max-w-md mx-auto space-y-2 text-left shadow-xl">
            <div className="flex justify-between border-b border-stone-800 pb-2">
              <span className="text-stone-400">Scheduled Date:</span>
              <span className="font-bold text-white">{formData.selectedDate} at {formData.selectedTime}</span>
            </div>
            <div className="flex justify-between border-b border-stone-800 pb-2">
              <span className="text-stone-400">Property:</span>
              <span className="font-bold text-white">{formData.homeType} ({formData.sqFt} sq ft)</span>
            </div>
            <div className="flex justify-between border-b border-stone-800 pb-2">
              <span className="text-stone-400">Target Budget:</span>
              <span className="font-bold text-amber-300">{formData.budgetRange}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-400">Aesthetic Style:</span>
              <span className="font-bold text-studio-terracotta">{formData.preferredStyle}</span>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => setIsSubmitted(false)}
              className="px-8 py-3.5 rounded-full text-xs font-bold text-studio-dark bg-amber-400 hover:bg-amber-300 transition-colors shadow-md"
            >
              Book Another Consultation
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default function BookConsultationPage() {
  return (
    <Suspense fallback={<div className="pt-32 text-center text-xs text-stone-400">Loading booking form...</div>}>
      <BookFormContent />
    </Suspense>
  );
}
