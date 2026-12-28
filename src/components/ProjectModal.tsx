import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { ProjectData } from './ProjectsSection';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectData | null;
  initialImageIndex?: number;
  onClose: () => void;
  onInquire: (projectName: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  initialImageIndex = 2,
  onClose,
  onInquire,
}) => {
  const [activeIdx, setActiveIdx] = useState(initialImageIndex);

  useEffect(() => {
    setActiveIdx(initialImageIndex);
  }, [project, initialImageIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!project) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setActiveIdx((prev) => (prev + 1) % 3);
      if (e.key === 'ArrowLeft') setActiveIdx((prev) => (prev + 2) % 3);
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  const images = project
    ? [project.col1Image1, project.col1Image2, project.col2Image]
    : [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[40px] border-2 border-[#D7E2EA]/40 bg-[#0C0C0C] p-5 sm:p-7 md:p-9 text-[#D7E2EA] flex flex-col gap-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4 sm:gap-6">
                <span className="font-black text-4xl sm:text-5xl text-[#D7E2EA] tabular-nums leading-none">
                  {project.number}
                </span>
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.deliverables.join(' / ')}</span>
                  </div>
                  <h2
                    id="project-modal-title"
                    className="text-2xl sm:text-3xl font-medium uppercase tracking-wide mt-0.5"
                  >
                    {project.name}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project showcase"
                className="w-10 h-10 rounded-full border border-[#D7E2EA]/35 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors duration-200 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Active Render Viewer */}
            <div className="relative w-full h-[260px] sm:h-[400px] md:h-[460px] rounded-[32px] overflow-hidden bg-[#14161A]">
              <ResilientImage
                src={images[activeIdx]}
                alt={`${project.name} render ${activeIdx + 1}`}
                className="w-full h-full object-cover"
              />

              <div className="absolute bottom-4 right-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveIdx((prev) => (prev + 2) % 3)}
                  aria-label="Previous render"
                  className="w-10 h-10 rounded-full bg-[#0C0C0C]/80 border border-[#D7E2EA]/40 flex items-center justify-center text-[#D7E2EA] hover:bg-[#0C0C0C] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((prev) => (prev + 1) % 3)}
                  aria-label="Next render"
                  className="w-10 h-10 rounded-full bg-[#0C0C0C]/80 border border-[#D7E2EA]/40 flex items-center justify-center text-[#D7E2EA] hover:bg-[#0C0C0C] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Thumbnail Selector + Case Study Summary */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <p className="text-[#D7E2EA]/80 font-light text-sm sm:text-base leading-relaxed max-w-xl">
                {project.summary}
              </p>

              <div className="flex items-center gap-3 shrink-0">
                {images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Select render ${idx + 1}`}
                    className={`w-16 h-12 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      activeIdx === idx
                        ? 'border-[#D7E2EA] scale-105'
                        : 'border-transparent opacity-55 hover:opacity-85'
                    }`}
                  >
                    <ResilientImage
                      src={imgUrl}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => {
                    const name = project.name;
                    onClose();
                    onInquire(name);
                  }}
                  className="contact-btn ml-2 rounded-full text-white font-medium uppercase tracking-widest px-6 py-3 text-xs whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-200 hover:scale-[1.03]"
                >
                  Inquire
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
