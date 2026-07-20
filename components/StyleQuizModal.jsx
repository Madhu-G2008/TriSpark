'use client';

import React, { useState } from 'react';
import { X, Sparkles, ArrowRight, ArrowLeft, CheckCircle2, RotateCcw } from 'lucide-react';
import { STYLE_QUIZ_QUESTIONS, STYLE_DESCRIPTIONS } from '../data/styleQuizData';

export default function StyleQuizModal({
  isOpen,
  onClose,
  onSelectStyleResult,
  onBookConsultation
}) {
  const [currentStep, setCurrentStep] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);

  if (!isOpen) return null;

  const currentQ = STYLE_QUIZ_QUESTIONS[currentStep];

  const handleSelectOption = (styleMatch) => {
    const nextAnswers = { ...userAnswers, [currentStep]: styleMatch };
    setUserAnswers(nextAnswers);

    if (currentStep < STYLE_QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate winner style
      const styleCounts = {};
      Object.values(nextAnswers).forEach((st) => {
        styleCounts[st] = (styleCounts[st] || 0) + 1;
      });

      let topStyle = 'Japandi';
      let maxCount = 0;
      Object.entries(styleCounts).forEach(([st, count]) => {
        if (count > maxCount) {
          maxCount = count;
          topStyle = st;
        }
      });

      setQuizResult(STYLE_DESCRIPTIONS[topStyle] || STYLE_DESCRIPTIONS['Japandi']);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setUserAnswers({});
    setQuizResult(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      
      <div className="bg-studio-card rounded-3xl max-w-2xl w-full border border-studio-cardBorder shadow-2xl p-6 sm:p-8 relative space-y-6 text-studio-text">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-studio-dark text-stone-300 hover:text-white flex items-center justify-center border border-stone-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {!quizResult ? (
          /* QUIZ QUESTIONS FLOW */
          <div className="space-y-6">
            
            {/* Header Progress */}
            <div className="space-y-2 border-b border-stone-800 pb-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-amber-400 font-bold uppercase tracking-wider flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Style Match Quiz</span>
                </span>
                <span className="text-stone-400 font-semibold">
                  Question {currentStep + 1} of {STYLE_QUIZ_QUESTIONS.length}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-studio-bg h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-amber-400 h-full transition-all duration-300"
                  style={{ width: `${((currentStep + 1) / STYLE_QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Text */}
            <div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                {currentQ.question}
              </h3>
              <p className="text-xs text-stone-400 mt-1">
                {currentQ.subtitle}
              </p>
            </div>

            {/* Options Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentQ.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(opt.styleMatch)}
                  className="group bg-studio-bg hover:bg-studio-sand rounded-2xl p-4 border border-stone-800 hover:border-amber-400/50 text-left transition-all space-y-2 flex flex-col justify-between"
                >
                  <div className="h-28 rounded-xl overflow-hidden bg-black relative">
                    <img src={opt.image} alt={opt.text} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85" />
                  </div>
                  <p className="text-xs font-semibold text-white group-hover:text-amber-300 leading-snug">
                    {opt.text}
                  </p>
                </button>
              ))}
            </div>

            {/* Navigation back */}
            {currentStep > 0 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="text-xs font-bold text-stone-400 hover:text-white flex items-center space-x-1"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous Question</span>
              </button>
            )}

          </div>
        ) : (
          /* QUIZ RESULT SCREEN */
          <div className="text-center space-y-6 py-2 animate-fadeIn">
            
            <div className="w-16 h-16 rounded-full bg-amber-400/20 text-amber-400 border border-amber-400/40 flex items-center justify-center mx-auto shadow-md">
              <Sparkles className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="bg-amber-400 text-studio-dark text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                Your Style Match Result
              </span>
              <h2 className="font-display font-bold text-3xl text-white">
                {quizResult.title}
              </h2>
              <p className="text-xs text-stone-300 max-w-md mx-auto leading-relaxed">
                {quizResult.tagline}
              </p>
            </div>

            <div className="bg-studio-bg p-5 rounded-2xl border border-stone-800 text-xs text-left space-y-3">
              <div className="flex justify-between border-b border-stone-800 pb-2">
                <span className="text-stone-400 font-bold">Estimated Turn-key Budget:</span>
                <span className="font-bold text-amber-300">{quizResult.estBudgetRange}</span>
              </div>

              <div>
                <span className="text-stone-400 font-bold uppercase tracking-wider block mb-1">Key Aesthetic Elements:</span>
                <div className="grid grid-cols-2 gap-2 text-stone-300">
                  {quizResult.keyFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={handleReset}
                className="w-full sm:w-auto px-5 py-3 rounded-full text-xs font-bold text-stone-400 hover:text-white bg-studio-bg border border-stone-800 flex items-center justify-center space-x-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Quiz</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onBookConsultation(quizResult.title);
                }}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full text-xs font-extrabold text-studio-dark bg-amber-400 hover:bg-amber-300 transition-colors shadow-lg flex items-center justify-center space-x-2"
              >
                <span>Book Free Audit for This Style</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
