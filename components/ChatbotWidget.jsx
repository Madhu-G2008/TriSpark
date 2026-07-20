'use client';

import React, { useState } from 'react';
import { MessageCircle, X, Send, Sparkles, PhoneCall, Bot } from 'lucide-react';
import Link from 'next/link';

export default function ChatbotWidget({ onOpenQuiz }) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMsg, setInputMsg] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! I am TriSpark Assistant. Ask me about budget estimates, Japandi styles, or 3D renders!' }
  ]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    const userText = inputMsg;
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setInputMsg('');

    setTimeout(() => {
      let botResponse = "Our lead designer can review your exact layout during a free 30-minute consultation! Would you like to schedule it now?";
      const lower = userText.toLowerCase();

      if (lower.includes('cost') || lower.includes('budget') || lower.includes('price')) {
        botResponse = "Our average turn-key project ranges between $12,000 and $24,000 for a 2-BHK flat. You can use our live cost estimator on the Pricing page!";
      } else if (lower.includes('style') || lower.includes('japandi') || lower.includes('scandi')) {
        botResponse = "We specialize in Japandi, Scandinavian, Modern Minimalist, and Warm Bohemian. Take our 60-second style quiz to find your match!";
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: botResponse }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-amber-400 text-studio-dark font-extrabold shadow-gold-glow flex items-center justify-center hover:scale-110 transition-transform duration-300 relative border-2 border-studio-dark"
        >
          <Bot className="w-7 h-7 text-studio-dark" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-studio-dark animate-pulse" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-80 sm:w-96 bg-studio-card rounded-3xl shadow-2xl border border-studio-cardBorder overflow-hidden flex flex-col h-[480px] animate-fadeIn text-studio-text">
          
          {/* Top Bar */}
          <div className="bg-studio-dark p-4 border-b border-stone-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-amber-400/20 text-amber-400 flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-display font-bold text-xs text-white">TriSpark Studio Bot</h4>
                <p className="text-[10px] text-emerald-400">● Online • Instant Answer</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-stone-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-studio-bg text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    m.sender === 'user'
                      ? 'bg-amber-400 text-studio-dark font-bold rounded-br-none'
                      : 'bg-studio-card text-stone-200 border border-stone-800 rounded-bl-none'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Prompts */}
          <div className="p-2 bg-studio-dark border-t border-stone-800 flex flex-wrap gap-1.5 text-[10px]">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenQuiz();
              }}
              className="bg-amber-400/10 text-amber-300 px-2.5 py-1 rounded-full border border-amber-400/30 flex items-center space-x-1"
            >
              <Sparkles className="w-3 h-3" />
              <span>Take Style Quiz</span>
            </button>

            <Link
              href="/pricing"
              onClick={() => setIsOpen(false)}
              className="bg-stone-800 text-stone-300 px-2.5 py-1 rounded-full border border-stone-700"
            >
              Cost Calculator
            </Link>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 bg-studio-card border-t border-stone-800 flex items-center space-x-2">
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              placeholder="Ask a question..."
              className="flex-1 bg-studio-bg border border-stone-800 rounded-full px-4 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
            />
            <button
              type="submit"
              className="w-9 h-9 rounded-full bg-amber-400 text-studio-dark flex items-center justify-center hover:bg-amber-300 transition-colors shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
}
