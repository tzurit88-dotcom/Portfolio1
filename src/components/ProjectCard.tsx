import React from 'react';
import { motion } from 'framer-motion';
import { Project } from '../types';
import { cn } from '../lib/utils';

interface ProjectCardProps {
  project: Project;
  onClick: (project: Project) => void;
  key?: string | number;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  return (
    <motion.div
      layoutId={`project-${project.id}`}
      onClick={() => onClick(project)}
      initial="initial"
      whileHover="hover"
      className="flex flex-col h-full group cursor-pointer bg-[#ffffff] border border-[#D1D1D1] rounded-2xl overflow-hidden hover:shadow-[0_12px_44px_rgba(0,0,0,0.04)] hover:border-[#9c9c9c] transition-all duration-500"
    >
      <div className={cn(
        "relative overflow-hidden aspect-[4/3] md:h-[345px] lg:h-[385px] transition-colors duration-300",
        project.id === '1' ? 'bg-[#D2C7FF] group-hover:bg-[#F5F3FF]' : 
        project.id === '2' ? 'bg-[#E8FF77] group-hover:bg-[#FBFFDE]' : 
        project.id === '3' ? 'bg-[#BAE7FF] group-hover:bg-[#F0F9FF]' : 
        project.id === '4' ? 'bg-[#FFE2D1] group-hover:bg-[#FFF5F0]' : 
        'bg-[#EAE8E4] group-hover:bg-[#FBFBFB]'
      )}>
        <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-transparent z-10" />
        {project.thumbnailImages && project.thumbnailImages.length > 0 ? (
          <div className="relative w-full h-full p-8 flex items-center justify-center">
            <motion.img
              src={project.thumbnailImages[0]}
              alt={project.title}
              variants={{
                initial: project.id === '2' 
                  ? { x: -112, y: 32, rotate: -6, scale: 1 } 
                  : { x: -48, y: 16, rotate: -6, scale: 1 },
                hover: project.id === '2'
                  ? { x: -125, y: 25, rotate: -5, scale: 1.02 }
                  : { x: -60, y: 5, rotate: -4, scale: 1.02 }
              }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "absolute shadow-2xl rounded-[8px] z-20 object-cover",
                project.id === '2' ? "w-[22%] aspect-[350/700]" : "w-[80%] aspect-[15/7]"
              )}
            />
            <motion.img
              src={project.thumbnailImages[1] || project.thumbnailImages[0]}
              alt={project.title}
              variants={{
                initial: project.id === '2'
                  ? { x: 40, y: -16, rotate: 2 }
                  : { x: 48, y: -16, rotate: 6 },
                hover: project.id === '2'
                  ? { x: 55, y: -5, rotate: 3 }
                  : { x: 60, y: -5, rotate: 8 }
              }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "absolute shadow-2xl rounded-[8px] z-10 object-cover",
                project.id === '2' ? "w-[85%] aspect-[15/7]" : "w-[80%] aspect-[15/7]"
              )}
            />
          </div>
        ) : project.galleryImages && project.galleryImages.length > 0 ? (
          <div className="relative w-full h-full p-8 flex items-center justify-center">
            <motion.img
              src={project.galleryImages[0]}
              alt={project.title}
              variants={{
                initial: project.id === '2' 
                  ? { x: -112, y: 32, rotate: -6, scale: 1 } 
                  : { x: -48, y: 16, rotate: -6, scale: 1 },
                hover: project.id === '2'
                  ? { x: -125, y: 25, rotate: -5, scale: 1.02 }
                  : { x: -60, y: 5, rotate: -4, scale: 1.02 }
              }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "absolute shadow-2xl rounded-[8px] z-20 object-cover",
                project.id === '2' ? "w-[22%] aspect-[350/700]" : "w-[80%] aspect-[15/7]"
              )}
            />
            <motion.img
              src={project.galleryImages[1] || project.galleryImages[0]}
              alt={project.title}
              variants={{
                initial: project.id === '2'
                  ? { x: 40, y: -16, rotate: 2 }
                  : { x: 48, y: -16, rotate: 6 },
                hover: project.id === '2'
                  ? { x: 55, y: -5, rotate: 3 }
                  : { x: 60, y: -5, rotate: 8 }
              }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "absolute shadow-2xl rounded-[8px] z-10 object-cover",
                project.id === '2' ? "w-[85%] aspect-[15/7]" : "w-[80%] aspect-[15/7]"
              )}
            />
          </div>
        ) : (
          <motion.img
            src={project.imageUrl}
            alt={project.title}
            className="h-full w-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
          />
        )}
        {/* Removed ID/Category indicator */}
      </div>
      
      <div className="p-8 flex flex-col gap-3 min-h-[160px] bg-[#fbfafa] group-hover:bg-white border-t border-[#D1D1D1] transition-colors duration-300">
        <h2 className="text-xl font-medium tracking-tight group-hover:opacity-50 transition-opacity">
          {project.title}
        </h2>
        <p className="text-xs leading-relaxed opacity-60 font-light line-clamp-2">
          {project.description}
        </p>
      </div>
    </motion.div>
  );
}
