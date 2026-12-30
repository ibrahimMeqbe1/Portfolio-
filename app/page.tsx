'use client';

import React, { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import ScrollProgress from '@/components/ScrollProgress';
import Hero from '@/components/Hero';
import About from '@/components/About';
import ImpactMetrics from '@/components/ImpactMetrics';
import CodeConsole from '@/components/CodeConsole';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import ShowcaseHub from '@/components/ShowcaseHub';
import GithubProjects from '@/components/GithubProjects';
import Timeline from '@/components/Timeline';
import Certifications from '@/components/Certifications';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingBackground from '@/components/FloatingBackground';
import WhatsAppWidget from '@/components/WhatsAppWidget';
import CommandPalette from '@/components/CommandPalette';

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    const nodes = document.querySelectorAll<HTMLElement>('.reveal');
    nodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen relative overflow-x-hidden bg-[var(--bg-primary)] text-[var(--text-main)] transition-colors duration-300">
      <ScrollProgress />
      <FloatingBackground />
      <Navbar />
      <Hero />
      <About />
      <ImpactMetrics />
      <CodeConsole />
      <Skills />
      <Projects />
      <ShowcaseHub />
      <GithubProjects />
      <Timeline />
      <Certifications />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppWidget />
      <CommandPalette />
    </main>
  );
}
