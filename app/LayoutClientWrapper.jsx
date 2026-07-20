'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatbotWidget from '@/components/ChatbotWidget';
import StyleQuizModal from '@/components/StyleQuizModal';
import ProjectDetailModal from '@/components/ProjectDetailModal';
import { useRouter } from 'next/navigation';

export default function LayoutClientWrapper({ children }) {
  const [quizOpen, setQuizOpen] = useState(false);
  const [selectedProjectModal, setSelectedProjectModal] = useState(null);
  const router = useRouter();

  React.useEffect(() => {
    const handleOpenModal = (e) => {
      if (e.detail) setSelectedProjectModal(e.detail);
    };
    const handleOpenQuiz = () => setQuizOpen(true);

    window.addEventListener('openProjectModal', handleOpenModal);
    window.addEventListener('openQuizModal', handleOpenQuiz);
    return () => {
      window.removeEventListener('openProjectModal', handleOpenModal);
      window.removeEventListener('openQuizModal', handleOpenQuiz);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-studio-bg text-studio-text font-sans selection:bg-studio-gold selection:text-studio-dark">
      <Navbar onOpenQuiz={() => setQuizOpen(true)} />

      <main className="flex-grow">
        {children}
      </main>

      <Footer onOpenQuiz={() => setQuizOpen(true)} />

      <ChatbotWidget onOpenQuiz={() => setQuizOpen(true)} />

      <StyleQuizModal
        isOpen={quizOpen}
        onClose={() => setQuizOpen(false)}
        onSelectStyleResult={(styleName) => {
          router.push('/portfolio');
        }}
        onBookConsultation={(styleName) => {
          router.push(`/book?style=${encodeURIComponent(styleName)}`);
        }}
      />

      <ProjectDetailModal
        project={selectedProjectModal}
        onClose={() => setSelectedProjectModal(null)}
        onBookConsultation={(styleName) => {
          setSelectedProjectModal(null);
          router.push(`/book?style=${encodeURIComponent(styleName)}`);
        }}
        onOpenCalculator={() => {
          setSelectedProjectModal(null);
          router.push('/pricing');
        }}
      />
    </div>
  );
}
