import { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection, ProjectData } from './components/ProjectsSection';
import { ContactModal } from './components/ContactModal';
import { ProjectModal } from './components/ProjectModal';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactProjectRef, setContactProjectRef] = useState<string | undefined>(undefined);
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(2);

  const handleOpenContact = (projectName?: string) => {
    setContactProjectRef(projectName);
    setContactOpen(true);
  };

  const handleSelectProject = (project: ProjectData, initialImageIndex = 2) => {
    setSelectedProject(project);
    setSelectedImageIndex(initialImageIndex);
  };

  return (
    <main className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA] overflow-x-clip">
      <HeroSection onOpenContact={() => handleOpenContact()} />
      <MarqueeSection />
      <AboutSection onOpenContact={() => handleOpenContact()} />
      <ServicesSection />
      <ProjectsSection onSelectProject={handleSelectProject} />

      <ContactModal
        isOpen={contactOpen}
        defaultProjectName={contactProjectRef}
        onClose={() => setContactOpen(false)}
      />

      <ProjectModal
        project={selectedProject}
        initialImageIndex={selectedImageIndex}
        onClose={() => setSelectedProject(null)}
        onInquire={(projectName) => handleOpenContact(projectName)}
      />
    </main>
  );
}
