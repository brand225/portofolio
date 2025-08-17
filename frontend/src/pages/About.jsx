import React, { useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, Line } from '@react-three/drei';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Calendar, Award, Code } from 'lucide-react';
import { personalInfo, experiences, education } from '../data/mockData';

gsap.registerPlugin(ScrollTrigger);

// 3D Globe Component
const InteractiveGlobe = () => {
  const globeRef = useRef();
  const pointsRef = useRef([]);

  // Experience locations (approximate coordinates)
  const locations = [
    { name: "Paris", position: [0, 1.2, 1] },
    { name: "Lyon", position: [0.2, 0.8, 1.1] },
    { name: "Toulouse", position: [-0.1, 0.6, 1.2] }
  ];

  return (
    <group>
      {/* Main Globe */}
      <Sphere ref={globeRef} args={[1.5, 32, 32]}>
        <meshStandardMaterial
          color="#1a1a2e"
          wireframe
          transparent
          opacity={0.3}
        />
      </Sphere>
      
      {/* Location Points */}
      {locations.map((location, index) => (
        <Sphere
          key={location.name}
          ref={el => pointsRef.current[index] = el}
          args={[0.05, 8, 8]}
          position={location.position}
        >
          <meshBasicMaterial color="#00d4ff" />
        </Sphere>
      ))}
      
      {/* Connection Lines */}
      {locations.map((_, index) => (
        index < locations.length - 1 && (
          <Line
            key={index}
            points={[locations[index].position, locations[index + 1].position]}
            color="#8b5cf6"
            lineWidth={2}
            transparent
            opacity={0.6}
          />
        )
      ))}
    </group>
  );
};

// Timeline Component
const Timeline = ({ items, type = 'experience' }) => {
  const timelineRef = useRef();

  useEffect(() => {
    const items = timelineRef.current.querySelectorAll('.timeline-item');
    
    gsap.fromTo(items,
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.6,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  return (
    <div ref={timelineRef} className="relative">
      {/* Timeline Line */}
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 to-purple-500" />
      
      <div className="space-y-8">
        {items.map((item, index) => (
          <div key={item.id} className="timeline-item flex items-start space-x-6">
            
            {/* Timeline Dot */}
            <div className="relative z-10 flex-shrink-0">
              <div className="w-12 h-12 bg-black border-2 border-cyan-400 rounded-full flex items-center justify-center">
                {type === 'experience' ? (
                  <Code size={16} className="text-cyan-400" />
                ) : (
                  <Award size={16} className="text-cyan-400" />
                )}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 glass-card">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {item.title || item.degree}
                  </h3>
                  <p className="text-cyan-400 font-medium">
                    {item.company || item.school}
                  </p>
                </div>
                <span className="text-sm text-white/60 flex items-center">
                  <Calendar size={14} className="mr-1" />
                  {item.period || item.year}
                </span>
              </div>
              
              <p className="text-white/70 mb-3">
                {item.description}
              </p>
              
              <div className="flex items-center text-sm text-white/60 mb-3">
                <MapPin size={14} className="mr-1" />
                {item.location}
              </div>

              {item.technologies && (
                <div className="flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-cyan-400/20 text-cyan-400 rounded text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const About = () => {
  const heroRef = useRef();
  const bioRef = useRef();

  useEffect(() => {
    // Hero animation
    gsap.fromTo(heroRef.current,
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1, 
        ease: 'power2.out',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top 80%'
        }
      }
    );

    // Bio animation
    gsap.fromTo(bioRef.current,
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        ease: 'power2.out',
        scrollTrigger: {
          trigger: bioRef.current,
          start: 'top 80%'
        }
      }
    );
  }, []);

  return (
    <div className="min-h-screen pt-20">
      
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div ref={heroRef} className="text-center mb-16">
            <h1 className="text-display text-white mb-6">
              À propos de <span className="neon-text">moi</span>
            </h1>
            <p className="text-subheading text-white/70 max-w-3xl mx-auto">
              Passionné par l'innovation technologique et l'intelligence artificielle
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Bio Content */}
            <div ref={bioRef} className="space-y-6">
              <div className="glass-card">
                <h2 className="text-heading text-white mb-4">Mon Parcours</h2>
                <p className="text-body text-white/80 leading-relaxed mb-6">
                  {personalInfo.bio}
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-cyan-400/10 rounded border border-cyan-400/30">
                    <div className="text-2xl font-bold text-cyan-400">5+</div>
                    <div className="text-sm text-white/70">Années d'expérience</div>
                  </div>
                  <div className="p-4 bg-purple-500/10 rounded border border-purple-500/30">
                    <div className="text-2xl font-bold text-purple-400">3</div>
                    <div className="text-sm text-white/70">Entreprises</div>
                  </div>
                </div>
              </div>

              {/* Quick Info */}
              <div className="glass-card">
                <h3 className="text-lg font-semibold text-white mb-4">Informations</h3>
                <div className="space-y-3">
                  <div className="flex items-center text-white/70">
                    <MapPin size={16} className="mr-3 text-cyan-400" />
                    {personalInfo.location}
                  </div>
                  <div className="flex items-center text-white/70">
                    <Calendar size={16} className="mr-3 text-cyan-400" />
                    Disponible pour de nouveaux projets
                  </div>
                </div>
              </div>
            </div>

            {/* 3D Globe */}
            <div className="h-[500px] relative">
              <Canvas camera={{ position: [0, 0, 4], fov: 75 }}>
                <ambientLight intensity={0.4} />
                <pointLight position={[10, 10, 10]} intensity={0.6} color="#00d4ff" />
                <pointLight position={[-10, -10, -10]} intensity={0.3} color="#8b5cf6" />
                
                <InteractiveGlobe />
                
                <OrbitControls 
                  enableZoom={false}
                  autoRotate
                  autoRotateSpeed={1}
                />
              </Canvas>

              {/* Floating Info Cards */}
              <div className="absolute top-4 right-4 glass-card p-3">
                <div className="text-sm text-white/80">
                  <div className="neon-text font-semibold">Paris</div>
                  <div className="text-xs">Localisation actuelle</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-20 bg-gradient-to-b from-transparent to-black/30">
        <div className="container mx-auto px-4">
          <h2 className="text-heading text-white text-center mb-16">
            Expérience <span className="neon-text">Professionnelle</span>
          </h2>
          
          <div className="max-w-4xl mx-auto">
            <Timeline items={experiences} type="experience" />
          </div>
        </div>
      </section>

      {/* Education Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-heading text-white text-center mb-16">
            Formation <span className="purple-glow-text">Académique</span>
          </h2>
          
          <div className="max-w-4xl mx-auto">
            <Timeline items={education} type="education" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;