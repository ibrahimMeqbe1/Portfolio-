import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import GithubProjects from '@/components/GithubProjects';
import Timeline from '@/components/Timeline';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-slate-950 text-slate-100 light:bg-slate-50 light:text-slate-900">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <GithubProjects />
      <Timeline />
      <Certifications />
      <Contact />
      <Footer />
    </main>
  );
}
