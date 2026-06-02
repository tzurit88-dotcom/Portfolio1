import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Maximize2, X } from 'lucide-react';
import { Project } from '../types';
import SystemOverview from './SystemOverview';

interface MyzonPageProps {
  project: Project;
  onBack: () => void;
}

export default function MyzonPage({ project, onBack }: MyzonPageProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-white text-[#1A1A1A] font-sans selection:bg-orange-100"
    >
      <header className="fixed top-0 left-0 right-0 h-20 flex items-center px-6 md:px-12 bg-white/80 backdrop-blur-md z-50 justify-between transition-all">
        <button
          onClick={onBack}
          className="group flex items-center gap-2 text-[10px] uppercase tracking-widest hover:opacity-100 opacity-60 transition-all font-bold"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Back
        </button>
        <div className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-30 hidden md:block">
          {project.title} — Case Study
        </div>
        <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center">
          <span className="text-white text-[10px] font-bold">MZ</span>
        </div>
      </header>

      <main className="pt-32 pb-64">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-6 md:px-12 mb-32">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-3"
            >
              <div className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.4)]" />
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-40">{project.category} — {project.year}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-6xl font-light leading-tight tracking-tight max-w-3xl"
            >
              {project.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl font-light leading-relaxed text-black/60 max-w-2xl"
            >
              {project.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-2 md:grid-cols-3 gap-y-8 gap-x-12 pt-12 border-t border-black/5"
            >
              <div className="space-y-1">
                <div className="text-[10px] uppercase tracking-wider font-bold opacity-30">Role</div>
                <div className="text-sm font-medium">{project.role}</div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] uppercase tracking-wider font-bold opacity-30">Year</div>
                <div className="text-sm font-medium">{project.year}</div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] uppercase tracking-wider font-bold opacity-30">Tags</div>
                <div className="text-sm font-medium">{project.tags.join(', ')}</div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Content Layers */}
        <div className="space-y-40 px-6 md:px-12 text-black/80 font-light leading-relaxed">

          {/* Hero image */}
          {project.galleryImages && project.galleryImages.length > 0 && (
            <section className="max-w-6xl mx-auto">
              <div
                className="rounded-2xl overflow-hidden border border-black/5 relative shadow-sm cursor-zoom-in group"
                onClick={() => setSelectedImage(project.galleryImages?.[0] || null)}
              >
                <img
                  src={project.galleryImages[0]}
                  alt={project.title}
                  className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/2 transition-colors flex items-center justify-center">
                  <Maximize2 className="text-black opacity-0 group-hover:opacity-40 transition-opacity" size={24} />
                </div>
              </div>
            </section>
          )}

          {/* Overview */}
          <section className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-xs uppercase tracking-[0.3em] font-bold opacity-30">Overview</h2>
            <p className="text-xl md:text-2xl font-light leading-relaxed">
              {project.fullDescription}
            </p>
          </section>

          {/* Gallery */}
          {project.galleryImages && project.galleryImages.length > 1 && (
            <section className="max-w-6xl mx-auto space-y-8">
              <h2 className="text-xs uppercase tracking-[0.3em] font-bold opacity-30">Screens</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.galleryImages.slice(1).map((img, idx) => (
                  <div
                    key={idx}
                    className="aspect-video bg-gray-50 rounded-2xl overflow-hidden border border-black/5 flex items-center justify-center group relative cursor-zoom-in"
                    onClick={() => setSelectedImage(img)}
                  >
                    <img
                      src={img}
                      alt={`${project.title} screen ${idx + 2}`}
                      className="max-w-full max-h-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/2 transition-colors flex items-center justify-center">
                      <Maximize2 className="text-black opacity-0 group-hover:opacity-40 transition-opacity" size={24} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>
      </main>

      <SystemOverview images={project.galleryImages || []} />

      {/* Fullscreen Image Overlay */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-20"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute top-8 right-8 p-3 rounded-full bg-black/5 hover:bg-black/10 transition-colors z-[110]"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
            >
              <X size={24} className="text-black" />
            </motion.button>
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="relative w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                className="max-w-full max-h-full object-contain shadow-2xl rounded-lg"
                alt="Selected preview"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="py-32 px-12 border-t border-black/5 text-center">
        <button
          onClick={onBack}
          className="text-xs uppercase tracking-[0.4em] font-bold opacity-30 hover:opacity-100 transition-opacity"
        >
          Back to Top
        </button>
      </footer>
    </motion.div>
  );
}
