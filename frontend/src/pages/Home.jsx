import React, { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text3D, Float, Sphere, MeshDistortMaterial, Box } from '@react-three/drei';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download, Mail, ArrowDown, Play, Zap, Code, Cpu } from 'lucide-react';
import { personalInfo } from '../data/mockData';

gsap.registerPlugin(ScrollTrigger);

// Advanced 3D Avatar Component
const AdvancedAvatar = () => {
  const groupRef = useRef();
  const orbitingRefs = useRef([]);

  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
      <group ref={groupRef}>
        {/* Main Avatar Sphere */}
        <Sphere args={[1.8, 64, 64]} position={[0, 0, 0]}>
          <MeshDistortMaterial
            color="#3b82f6"
            attach="material"
            distort={0.4}
            speed={3}
            roughness={0.2}
            metalness={0.8}
            transparent
            opacity={0.9}
          />
        </Sphere>
        
        {/* Inner Core */}
        <Sphere args={[0.8, 32, 32]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color="#60a5fa"
            emissive="#1e40af"
            transparent
            opacity={0.6}
          />
        </Sphere>

        {/* Orbiting Elements */}
        {[...Array(8)].map((_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          const radius = 3 + Math.sin(i) * 0.5;
          
          return (
            <Float key={i} speed={2 + i * 0.1} rotationIntensity={0.2}>
              <Box
                ref={el => orbitingRefs.current[i] = el}
                args={[0.15, 0.15, 0.15]}
                position={[
                  Math.cos(angle) * radius,
                  Math.sin(angle * 0.5) * 1,
                  Math.sin(angle) * radius
                ]}
              >
                <meshStandardMaterial
                  color={i % 2 === 0 ? "#60a5fa" : "#ffffff"}
                  emissive={i % 2 === 0 ? "#2563eb" : "#3b82f6"}
                  transparent
                  opacity={0.8}
                />
              </Box>
            </Float>
          );
        })}

        {/* Data Streams */}
        {[...Array(4)].map((_, i) => (
          <Float key={`stream-${i}`} speed={3 + i * 0.2} rotationIntensity={0.3}>
            <Box
              args={[0.05, 2, 0.05]}
              position={[
                Math.cos(i * Math.PI / 2) * 4,
                0,
                Math.sin(i * Math.PI / 2) * 4
              ]}
              rotation={[0, i * Math.PI / 2, 0]}
            >
              <meshStandardMaterial
                color="#00d9ff"
                emissive="#0066cc"
                transparent
                opacity={0.7}
              />
            </Box>
          </Float>
        ))}
      </group>
    </Float>
  );
};

// Enhanced Typewriter Effect Hook
const useAdvancedTypewriter = (texts, speed = 80) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[currentIndex];
    
    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentText.length) {
          setDisplayText(currentText.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentText.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % texts.length);
        }
      }
    }, isDeleting ? speed / 2 : speed);

    return () => clearTimeout(timer);
  }, [displayText, currentIndex, isDeleting, texts, speed]);

  return displayText;
};

// Enhanced Skill Card Component
const SkillCard3D = ({ skill, delay = 0 }) => {
  const cardRef = useRef();

  useEffect(() => {
    gsap.fromTo(cardRef.current,
      { 
        opacity: 0, 
        rotationY: -45, 
        z: -100, 
        scale: 0.8 
      },
      { 
        opacity: 1, 
        rotationY: 0, 
        z: 0, 
        scale: 1,
        duration: 1,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, [delay]);

  return (
    <div
      ref={cardRef}
      className="glass-card glass-card-tilt text-center group cursor-pointer"
      style={{ perspective: '1000px' }}
    >
      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
        {skill.icon}
      </div>
      <div className="text-lg text-white font-semibold mb-2">{skill.name}</div>
      <div className="text-sm text-white/60 mb-4">{skill.description}</div>
      
      {/* Animated Progress Bar */}
      <div className="relative">
        <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-blue-300 rounded-full transition-all duration-1000 relative"
            style={{ width: `${skill.level}%` }}
          >
            <div className="absolute inset-0 bg-white/30 animate-pulse rounded-full"></div>
          </div>
        </div>
        <div className="text-blue-300 text-sm font-medium mt-2">{skill.level}%</div>
      </div>
    </div>
  );
};

const Home = () => {
  const containerRef = useRef();
  const heroRef = useRef();
  const ctaRef = useRef();
  const statsRef = useRef();
  
  const typingTexts = [
    personalInfo.title,
    "Développeur Full-Stack",
    "Architecte Cloud & DevOps",
    "Spécialiste Machine Learning"
  ];

  const displayedTitle = useAdvancedTypewriter(typingTexts, 100);

  const skillsPreview = [
    { name: 'Python', icon: '🐍', level: 95, description: 'Backend & IA' },
    { name: 'TensorFlow', icon: '🤖', level: 90, description: 'Deep Learning' },
    { name: 'React', icon: '⚛️', level: 95, description: 'Frontend Moderne' },
    { name: 'Three.js', icon: '🎮', level: 85, description: 'Expériences 3D' },
    { name: 'Docker', icon: '🐳', level: 88, description: 'Containerisation' },
    { name: 'AWS', icon: '☁️', level: 82, description: 'Cloud Computing' }
  ];

  useEffect(() => {
    const tl = gsap.timeline();
    
    // Hero section staggered animation
    tl.fromTo(heroRef.current?.children,
      { opacity: 0, y: 80, rotationX: -30 },
      { 
        opacity: 1, 
        y: 0, 
        rotationX: 0,
        duration: 1.2, 
        stagger: 0.2,
        ease: 'power3.out' 
      }
    )
    .fromTo(ctaRef.current?.children,
      { opacity: 0, scale: 0.8, rotationY: -20 },
      { 
        opacity: 1, 
        scale: 1, 
        rotationY: 0,
        duration: 0.8, 
        stagger: 0.1,
        ease: 'back.out(1.7)' 
      },
      '-=0.5'
    );

    // Stats animation
    gsap.fromTo(statsRef.current?.children,
      { opacity: 0, y: 50, scale: 0.5 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  const handleDownloadCV = () => {
    gsap.to('.btn-primary', {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: 'power2.out'
    });
  };

  const scrollToNext = () => {
    gsap.to(window, {
      scrollTo: { y: window.innerHeight, offsetY: 0 },
      duration: 1.5,
      ease: 'power2.inOut'
    });
  };

  return (
    <div ref={containerRef} className="min-h-screen relative overflow-hidden">
      
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div ref={heroRef} className="space-y-8 animate-in">
            <div className="space-y-6">
              <div className="animate-in">
                <h1 className="text-display">
                  Bonjour, je suis{' '}
                  <span className="neon-text block">{personalInfo.name}</span>
                </h1>
              </div>
              
              <div className="min-h-[100px] animate-in">
                <h2 className="text-subheading text-white/90">
                  {displayedTitle}
                  <span className="animate-pulse text-blue-400">|</span>
                </h2>
              </div>
              
              <div className="animate-in">
                <p className="text-body max-w-lg leading-relaxed">
                  {personalInfo.subtitle}
                </p>
              </div>
            </div>

            {/* Enhanced CTA Buttons */}
            <div ref={ctaRef} className="flex flex-wrap gap-6 animate-in">
              <button
                onClick={handleDownloadCV}
                className="btn-primary group"
              >
                <Download size={20} className="group-hover:animate-bounce" />
                Télécharger CV
              </button>
              
              <a href="/contact" className="btn-secondary group">
                <Mail size={20} className="group-hover:rotate-12 transition-transform" />
                Me Contacter
              </a>
              
              <button className="btn-ghost group">
                <Play size={18} className="group-hover:translate-x-1 transition-transform" />
                Voir Demo
              </button>
            </div>

            {/* Enhanced Quick Stats */}
            <div ref={statsRef} className="grid grid-cols-3 gap-8 pt-12 border-t border-white/20 animate-in">
              <div className="text-center group">
                <div className="text-4xl font-bold neon-text mb-2 group-hover:scale-110 transition-transform">
                  5+
                </div>
                <div className="text-sm text-white/60">Années d'expérience</div>
              </div>
              <div className="text-center group">
                <div className="text-4xl font-bold white-glow-text mb-2 group-hover:scale-110 transition-transform">
                  50+
                </div>
                <div className="text-sm text-white/60">Projets réalisés</div>
              </div>
              <div className="text-center group">
                <div className="text-4xl font-bold neon-text mb-2 group-hover:scale-110 transition-transform">
                  15+
                </div>
                <div className="text-sm text-white/60">Technologies maîtrisées</div>
              </div>
            </div>
          </div>

          {/* Right Content - Enhanced 3D Avatar */}
          <div className="lg:h-[700px] h-[500px] relative animate-in">
            <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
              <ambientLight intensity={0.4} />
              <pointLight position={[10, 10, 10]} intensity={0.8} color="#3b82f6" />
              <pointLight position={[-10, -10, -10]} intensity={0.4} color="#60a5fa" />
              <pointLight position={[0, 10, -10]} intensity={0.3} color="#ffffff" />
              
              <AdvancedAvatar />
              
              <OrbitControls 
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.8}
                maxPolarAngle={Math.PI / 1.5}
                minPolarAngle={Math.PI / 3}
              />
            </Canvas>

            {/* Enhanced Floating Info Cards */}
            <div className="absolute top-6 right-6 glass-card p-4 animate-in glow-animation">
              <div className="flex items-center space-x-3">
                <Zap className="text-blue-400" size={20} />
                <div>
                  <div className="neon-text font-bold text-sm">IA & ML</div>
                  <div className="text-xs text-white/70">Modèles avancés</div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-6 left-6 glass-card p-4 animate-in float-3d">
              <div className="flex items-center space-x-3">
                <Code className="text-white" size={20} />
                <div>
                  <div className="white-glow-text font-bold text-sm">Full-Stack</div>
                  <div className="text-xs text-white/70">React + FastAPI</div>
                </div>
              </div>
            </div>

            <div className="absolute top-1/2 left-0 glass-card p-4 animate-in scale-in-3d">
              <div className="flex items-center space-x-3">
                <Cpu className="text-blue-300" size={20} />
                <div>
                  <div className="text-blue-300 font-bold text-sm">3D & WebGL</div>
                  <div className="text-xs text-white/70">Expériences immersives</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <button 
          onClick={scrollToNext}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 hover:text-blue-400 transition-all duration-300 group animate-in"
        >
          <div className="flex flex-col items-center space-y-2">
            <span className="text-sm font-medium">Découvrir plus</span>
            <ArrowDown size={24} className="animate-bounce group-hover:translate-y-1" />
          </div>
        </button>
      </section>

      {/* Enhanced Skills Preview Section */}
      <section className="py-24 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-in">
            <h2 className="text-heading mb-4">
              Technologies de <span className="neon-text">pointe</span>
            </h2>
            <p className="text-white/70 mb-16 max-w-2xl mx-auto">
              Expertise approfondie dans les dernières technologies d'IA, développement web moderne et architecture cloud
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {skillsPreview.map((skill, index) => (
              <SkillCard3D 
                key={skill.name} 
                skill={skill} 
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-24 bg-gradient-to-t from-blue-950/20 to-transparent">
        <div className="container mx-auto px-4 text-center">
          <div className="glass-card max-w-4xl mx-auto animate-in">
            <h2 className="text-heading mb-6">
              Prêt à <span className="neon-text">collaborer</span> ?
            </h2>
            <p className="text-white/80 mb-8 text-lg">
              Transformons vos idées en solutions innovantes avec l'intelligence artificielle et les technologies modernes
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="/projects" className="btn-primary">
                Voir mes projets
              </a>
              <a href="/contact" className="btn-secondary">
                Discutons de votre projet
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;