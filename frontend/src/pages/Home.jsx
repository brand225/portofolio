import React, { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text3D, Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { gsap } from 'gsap';
import { Download, Mail, ArrowDown, Play } from 'lucide-react';
import { personalInfo } from '../data/mockData';

// 3D Avatar Component
const Avatar3D = () => {
  const meshRef = useRef();

  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
      <Sphere ref={meshRef} args={[1.5, 32, 32]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#00d4ff"
          attach="material"
          distort={0.3}
          speed={2}
          roughness={0.4}
          metalness={0.8}
          transparent
          opacity={0.8}
        />
      </Sphere>
      
      {/* Orbiting elements */}
      <Float speed={3} rotationIntensity={0.2}>
        <Sphere args={[0.1, 8, 8]} position={[2.5, 0, 0]}>
          <meshBasicMaterial color="#8b5cf6" />
        </Sphere>
      </Float>
      
      <Float speed={2.5} rotationIntensity={0.15}>
        <Sphere args={[0.08, 8, 8]} position={[-2.2, 1, 0]}>
          <meshBasicMaterial color="#06ffa5" />
        </Sphere>
      </Float>
    </Float>
  );
};

// Typewriter Effect Hook
const useTypewriter = (text, speed = 100) => {
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayText((prev) => prev + text.charAt(index));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return { displayText, isTyping };
};

const Home = () => {
  const containerRef = useRef();
  const heroRef = useRef();
  const ctaRef = useRef();
  
  const { displayText: typedTitle, isTyping } = useTypewriter(personalInfo.title, 80);

  useEffect(() => {
    const tl = gsap.timeline();
    
    // Hero section animation
    tl.fromTo(heroRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
    )
    .fromTo(ctaRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      '-=0.3'
    );
  }, []);

  const handleDownloadCV = () => {
    // Simulate CV download
    console.log('Téléchargement du CV...');
  };

  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  return (
    <div ref={containerRef} className="min-h-screen relative overflow-hidden">
      
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div ref={heroRef} className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-display text-white">
                Bonjour, je suis{' '}
                <span className="neon-text">{personalInfo.name}</span>
              </h1>
              
              <div className="min-h-[80px]">
                <h2 className="text-subheading text-white/90">
                  {typedTitle}
                  {isTyping && <span className="animate-pulse">|</span>}
                </h2>
              </div>
              
              <p className="text-body text-white/70 max-w-lg">
                {personalInfo.subtitle}
              </p>
            </div>

            {/* CTA Buttons */}
            <div ref={ctaRef} className="flex flex-wrap gap-4">
              <button
                onClick={handleDownloadCV}
                className="btn-primary"
              >
                <Download size={18} />
                Télécharger CV
              </button>
              
              <a href="/contact" className="btn-secondary">
                <Mail size={18} />
                Me Contacter
              </a>
              
              <button className="btn-ghost">
                <Play size={16} />
                Voir Demo
              </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/20">
              <div className="text-center">
                <div className="text-heading neon-text">5+</div>
                <div className="text-small text-white/60">Années d'expérience</div>
              </div>
              <div className="text-center">
                <div className="text-heading purple-glow-text">50+</div>
                <div className="text-small text-white/60">Projets réalisés</div>
              </div>
              <div className="text-center">
                <div className="text-heading neon-text">15+</div>
                <div className="text-small text-white/60">Technologies maîtrisées</div>
              </div>
            </div>
          </div>

          {/* Right Content - 3D Avatar */}
          <div className="lg:h-[600px] h-[400px] relative">
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
              <ambientLight intensity={0.3} />
              <pointLight position={[10, 10, 10]} intensity={0.8} color="#00d4ff" />
              <pointLight position={[-10, -10, -10]} intensity={0.3} color="#8b5cf6" />
              
              <Avatar3D />
              
              <OrbitControls 
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.5}
              />
            </Canvas>

            {/* Floating Elements */}
            <div className="absolute top-4 right-4 glass-card p-3 glow-animation">
              <div className="text-sm text-white/80">
                <div className="neon-text font-semibold">IA & ML</div>
                <div className="text-xs">Modèles avancés</div>
              </div>
            </div>

            <div className="absolute bottom-4 left-4 glass-card p-3 float-animation">
              <div className="text-sm text-white/80">
                <div className="purple-glow-text font-semibold">3D & WebGL</div>
                <div className="text-xs">Expériences immersives</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button 
          onClick={scrollToNext}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 hover:text-cyan-400 transition-colors animate-bounce"
        >
          <ArrowDown size={24} />
        </button>
      </section>

      {/* Skills Preview Section */}
      <section className="py-20 bg-gradient-to-b from-transparent to-black/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-heading text-white mb-8">
            Technologies de <span className="neon-text">pointe</span>
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Python', icon: '🐍', level: 95 },
              { name: 'TensorFlow', icon: '🤖', level: 90 },
              { name: 'React', icon: '⚛️', level: 95 },
              { name: 'Three.js', icon: '🎮', level: 85 }
            ].map((skill) => (
              <div key={skill.name} className="glass-card text-center hover:scale-105 transition-transform">
                <div className="text-2xl mb-2">{skill.icon}</div>
                <div className="text-sm text-white font-medium">{skill.name}</div>
                <div className="w-full bg-white/20 rounded-full h-1 mt-2">
                  <div 
                    className="bg-gradient-to-r from-cyan-400 to-blue-500 h-1 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;