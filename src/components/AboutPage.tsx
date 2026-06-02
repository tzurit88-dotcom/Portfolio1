import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

interface AboutPageProps {
  onBack: () => void;
  onNavigate: (view: 'home' | 'about' | 'resume', targetId?: string) => void;
}

export default function AboutPage({ onBack, onNavigate }: AboutPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#FDFCFA] text-[#32404F] font-sans"
    >
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-20 flex items-center px-6 md:px-12 bg-[#FDFCFA]/80 backdrop-blur-md z-50 justify-between border-b border-[#858E97]/20">
        <button
          onClick={onBack}
          className="group flex items-center gap-2 text-[10px] uppercase tracking-widest hover:opacity-100 opacity-60 transition-all font-bold text-[#32404F]"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Back
        </button>
        <div className="flex items-center gap-10 text-[10px] uppercase tracking-[0.2em] font-medium text-[#32404F]">
          <button
            onClick={() => onNavigate('home', 'Projects')}
            className="opacity-60 hover:opacity-100 transition-opacity border-none bg-transparent cursor-pointer"
          >
            Work
          </button>
          <button
            onClick={() => onNavigate('resume')}
            className="opacity-60 hover:opacity-100 transition-opacity border-none bg-transparent cursor-pointer"
          >
            Resume
          </button>
        </div>
      </header>

      <main className="pt-40 pb-32 px-6 md:px-12 max-w-5xl mx-auto">

        {/* Label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-3 mb-10"
        >
          <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-40">Available for new opportunities</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl font-light tracking-tight leading-none mb-16"
        >
          Tzurit Avraham
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="h-[1px] bg-[#858E97]/25 mb-16 origin-left"
        />

        {/* Main content grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24">

          {/* Left column — meta */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="md:col-span-4 space-y-10"
          >
            <div className="space-y-1">
              <span className="text-[9px] uppercase tracking-widest opacity-30 block">Location</span>
              <span className="text-sm font-medium">Tel Aviv, Israel</span>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] uppercase tracking-widest opacity-30 block">Focus</span>
              <span className="text-sm font-medium">B2B SaaS · EdTech · AI Products</span>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] uppercase tracking-widest opacity-30 block">Experience</span>
              <span className="text-sm font-medium">3+ Years Product Design</span>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] uppercase tracking-widest opacity-30 block">Background</span>
              <span className="text-sm font-medium">7 Years Occupational Therapy</span>
            </div>
            <div className="space-y-3 pt-6 border-t border-[#858E97]/20">
              <a
                href="mailto:tzurit88@gmail.com"
                className="block text-[10px] uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity relative py-1 group"
              >
                tzurit88@gmail.com
                <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#32404F] transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />
              </a>
              <a
                href="https://linkedin.com/in/tzurit-avraham-886013104"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-[10px] uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity relative py-1 group"
              >
                LinkedIn
                <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#32404F] transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />
              </a>
              <button
                onClick={() => onNavigate('resume')}
                className="block text-[10px] uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity relative py-1 group border-none bg-transparent cursor-pointer text-left text-[#32404F]"
              >
                View Resume →
                <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#32404F] transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />
              </button>
            </div>
          </motion.div>

          {/* Right column — text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="md:col-span-8 space-y-10"
          >
            <p className="text-2xl md:text-3xl font-light leading-relaxed text-[#32404F]/80">
              I am a product designer with 3 years of experience designing AI-powered SaaS products end to end, with a focus on B2B and B2B2C platforms.
            </p>

            <p className="text-lg font-light leading-relaxed text-[#32404F]/60">
              As the sole designer across multiple projects, I manage everything from research through UX/UI to shipped MVP. I believe that the best design is the one you don't notice — it just works.
            </p>

            <p className="text-lg font-light leading-relaxed text-[#32404F]/60">
              Before design, I spent 7 years as an occupational therapist. That background gives me a behavior-driven, human-centered lens — combining empathy with research-backed decision-making. Understanding how people think, move, and struggle helped me become a better designer.
            </p>

            {/* Values / approach */}
            <div className="pt-8 border-t border-[#858E97]/20 space-y-8">
              <span className="text-[10px] uppercase tracking-widest opacity-30 block">How I work</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { title: 'Research first', body: 'Every design decision starts with evidence — user interviews, usability tests, behavioral data. Intuition is a starting point, not a conclusion.' },
                  { title: 'Sole designer mindset', body: 'I manage the full design process: discovery, wireframing, prototyping, handoff. No hand-offs without ownership.' },
                  { title: 'Systems thinking', body: 'I design components, not screens. Every decision considers scale, edge cases, and the entire user journey.' },
                  { title: 'Bias for action', body: 'I prefer a tested imperfect solution over an untested perfect one. Iteration beats speculation.' },
                ].map((item) => (
                  <div key={item.title} className="space-y-2">
                    <div className="text-sm font-medium">{item.title}</div>
                    <p className="text-sm font-light leading-relaxed opacity-60">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-32 pt-16 border-t border-[#858E97]/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
        >
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-widest opacity-30 block">Ready to collaborate?</span>
            <p className="text-xl font-light">Let's build something meaningful together.</p>
          </div>
          <a
            href="mailto:tzurit88@gmail.com"
            className="text-[10px] uppercase tracking-widest font-bold py-4 px-8 border border-[#32404F]/20 hover:border-[#32404F]/80 hover:bg-[#32404F] hover:text-[#FDFCFA] transition-all duration-300 rounded-full"
          >
            Get in touch
          </a>
        </motion.div>
      </main>
    </motion.div>
  );
}
