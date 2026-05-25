/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import ProjectDetail from './components/ProjectDetail';
import { PROJECTS } from './constants';
import { Project } from './types';
import MindEdPage from './components/MindEdPage';
import GusPage from './components/GusPage';
import PressPectivePage from './components/PressPectivePage';
import DriveSpace from './components/DriveSpace';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentView, setCurrentView] = useState<'home' | 'project-page' | 'drive-space'>('home');
  const [pageProject, setPageProject] = useState<Project | null>(null);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProject]);

  const handleProjectClick = (project: Project) => {
    if (project.id === '1' || project.id === '2' || project.id === '3') {
      setPageProject(project);
      setCurrentView('project-page');
      window.scrollTo(0, 0);
    } else if (project.id === '4') {
      setCurrentView('drive-space');
      window.scrollTo(0, 0);
    } else {
      setSelectedProject(project);
    }
  };

  if (currentView === 'drive-space') {
    return (
      <DriveSpace 
        onBack={() => {
          setCurrentView('home');
          window.scrollTo(0, 0);
        }} 
      />
    );
  }

  if (currentView === 'project-page' && pageProject) {
    if (pageProject.id === '1') {
      return (
        <MindEdPage 
          project={pageProject} 
          onBack={() => setCurrentView('home')} 
        />
      );
    }
    if (pageProject.id === '2') {
      return (
        <GusPage 
          project={pageProject} 
          onBack={() => setCurrentView('home')} 
        />
      );
    }
    if (pageProject.id === '3') {
      return (
        <PressPectivePage 
          project={pageProject} 
          onBack={() => setCurrentView('home')} 
        />
      );
    }
  }

  return (
    <div className="relative min-h-screen font-sans text-[#1A1A1A] bg-[#F7F5F2]">
      <Header onNavigate={(view) => {
        setCurrentView(view);
        window.scrollTo(0, 0);
      }} />
      
      <main>
        <Hero />

        {/* Projects Grid */}
        <section id="Projects" className="px-12 py-20 md:py-28 border-b border-[#D1D1D1] bg-[#F7F5F2]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
            {PROJECTS.map((project) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                onClick={handleProjectClick} 
              />
            ))}
          </div>
        </section>

        {/* Info/About Section */}
        <section id="About" className="px-12 py-32 grid grid-cols-1 md:grid-cols-12 gap-12 bg-[#fdfdfd]">
          <div className="md:col-span-4">
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-30">About Me</span>
          </div>
          <div className="md:col-span-8 space-y-6">
            <h3 className="text-3xl font-light leading-relaxed max-w-2xl">
              I am a product designer who believes that simplicity is the ultimate sophistication. My work focuses on creating digital experiences that feel natural, almost imperceptible, yet solve complex business problems.
            </h3>
          </div>
        </section>

        {/* Simple Footer */}
        <footer id="Contact" className="h-32 flex items-center justify-between px-12 bg-[#fbfafa] border-t border-[#e0e0e0]">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-[10px] uppercase tracking-widest opacity-60">Available for new opportunities — 2024</span>
          </div>
          <div className="flex gap-12 text-[10px] uppercase tracking-widest opacity-60">
            <a href="mailto:hello@designer.com" className="hover:opacity-100 transition-opacity">hello@designer.com</a>
            <a href="#" className="hover:opacity-100 transition-opacity">LinkedIn</a>
          </div>
        </footer>
      </main>

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetail 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

