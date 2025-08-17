import React, { useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Box, Text, OrbitControls, Float } from '@react-three/drei';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ExternalLink, 
  Github, 
  Filter, 
  Star, 
  Eye,
  Code,
  Sparkles 
} from 'lucide-react';
import { projects } from '../data/mockData';

gsap.registerPlugin(ScrollTrigger);

// 3D Project Card Component
const ProjectCard3D = ({ project, position, index }) => {
  const cardRef = useRef();
  
  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
      <group position={position}>
        <Box ref={cardRef} args={[2, 1.5, 0.1]}>
          <meshStandardMaterial 
            color={project.featured ? "#00d4ff" : "#8b5cf6"}
            transparent
            opacity={0.7}
            emissive={project.featured ? "#001a33" : "#1a0d26"}
          />
        </Box>
        
        <Text
          position={[0, 0, 0.06]}
          fontSize={0.2}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          maxWidth={1.8}
        >
          {project.title}
        </Text>
      </group>
    </Float>
  );
};

// 3D Projects Scene
const Projects3DScene = ({ projects }) => {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#00d4ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#8b5cf6" />
      
      {projects.slice(0, 6).map((project, index) => {
        const angle = (index / 6) * Math.PI * 2;
        const radius = 4;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        
        return (
          <ProjectCard3D
            key={project.id}
            project={project}
            position={[x, 0, z]}
            index={index}
          />
        );
      })}
      
      <OrbitControls enableZoom={true} autoRotate autoRotateSpeed={0.3} />
    </>
  );
};

// Project Modal Component
const ProjectModal = ({ project, isOpen, onClose }) => {
  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass-card max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-heading text-white">{project.title}</h2>
          <button 
            onClick={onClose}
            className="text-white/60 hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-48 object-cover rounded neon-border"
              onError={(e) => {
                e.target.src = "data:image/svg+xml,%3Csvg width='400' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='100%25' height='100%25' fill='%23000'/%3E%3Ctext x='50%25' y='50%25' fill='%2300d4ff' text-anchor='middle' dy='.3em' font-family='Arial'%3E" + project.title + "%3C/text%3E%3C/svg%3E";
              }}
            />
          </div>
          
          <div>
            <p className="text-white/80 mb-4">{project.details || project.description}</p>
            
            <div className="mb-4">
              <h4 className="text-white font-semibold mb-2">Technologies utilisées :</h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-cyan-400/20 text-cyan-400 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          {project.demoUrl && (
            <a 
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <ExternalLink size={16} />
              Voir la démo
            </a>
          )}
          
          <a 
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <Github size={16} />
            Code source
          </a>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const heroRef = useRef();
  const projectsGridRef = useRef();

  const categories = [
    { id: 'all', label: 'Tous les projets', icon: Sparkles },
    { id: 'ai', label: 'Intelligence Artificielle', icon: Code },
    { id: 'web', label: 'Développement Web', icon: Eye },
    { id: 'devops', label: 'DevOps', icon: Star }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

  useEffect(() => {
    // Hero animation
    gsap.fromTo(heroRef.current,
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1, 
        ease: 'power2.out'
      }
    );

    // Projects grid animation
    gsap.fromTo(projectsGridRef.current?.querySelectorAll('.project-card'),
      { opacity: 0, y: 30, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: projectsGridRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, [filteredProjects]);

  const openModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <div className="min-h-screen pt-20">
      
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div ref={heroRef} className="text-center mb-16">
            <h1 className="text-display text-white mb-6">
              Mes <span className="neon-text">Projets</span>
            </h1>
            <p className="text-subheading text-white/70 max-w-3xl mx-auto">
              Découvrez mes réalisations en intelligence artificielle, développement web et DevOps
            </p>
          </div>
        </div>
      </section>

      {/* 3D Projects Visualization */}
      <section className="py-20 bg-gradient-to-b from-transparent to-black/30">
        <div className="container mx-auto px-4">
          <h2 className="text-heading text-white text-center mb-12">
            Projets en <span className="purple-glow-text">3D</span>
          </h2>
          
          <div className="h-[500px] rounded-lg overflow-hidden glass-card mb-8">
            <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
              <Projects3DScene projects={projects} />
            </Canvas>
          </div>
          
          <p className="text-center text-white/60 text-sm">
            Naviguez avec la souris pour explorer les projets en 3D
          </p>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-sm transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-cyan-400 text-black'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <Icon size={18} />
                  <span className="font-medium">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <div ref={projectsGridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="project-card glass-card group cursor-pointer transform transition-all duration-300 hover:scale-105"
                onClick={() => openModal(project)}
              >
                
                {/* Project Image */}
                <div className="relative overflow-hidden rounded mb-4">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                    onError={(e) => {
                      e.target.src = "data:image/svg+xml,%3Csvg width='400' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='100%25' height='100%25' fill='%23000'/%3E%3Ctext x='50%25' y='50%25' fill='%2300d4ff' text-anchor='middle' dy='.3em' font-family='Arial'%3E" + project.title + "%3C/text%3E%3C/svg%3E";
                    }}
                  />
                  
                  {project.featured && (
                    <div className="absolute top-2 right-2 bg-cyan-400 text-black px-2 py-1 rounded text-xs font-bold">
                      Featured
                    </div>
                  )}

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-white text-center">
                      <Eye size={24} className="mx-auto mb-2" />
                      <span className="text-sm font-medium">Voir les détails</span>
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-white/70 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-white/10 text-white/80 rounded text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-white/10 text-white/80 rounded text-xs">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2">
                    {project.demoUrl && (
                      <button className="flex-1 btn-ghost text-sm py-2">
                        <ExternalLink size={14} />
                        Démo
                      </button>
                    )}
                    
                    <button className="flex-1 btn-ghost text-sm py-2">
                      <Github size={14} />
                      Code
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal */}
      <ProjectModal 
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
};

export default Projects;