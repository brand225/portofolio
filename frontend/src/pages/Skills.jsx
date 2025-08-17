import React, { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Box, Cylinder, OrbitControls } from '@react-three/drei';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skills } from '../data/mockData';

gsap.registerPlugin(ScrollTrigger);

// 3D Skill Bar Component
const SkillBar3D = ({ skill, position, index }) => {
  const barRef = useRef();
  const textRef = useRef();
  
  useFrame((state) => {
    if (barRef.current) {
      barRef.current.rotation.y = Math.sin(state.clock.elapsedTime + index) * 0.1;
    }
  });

  return (
    <group position={position}>
      {/* Base */}
      <Cylinder 
        args={[0.3, 0.3, 0.1]} 
        position={[0, 0, 0]}
      >
        <meshStandardMaterial color="#1a1a2e" />
      </Cylinder>
      
      {/* Skill Level Bar */}
      <Cylinder
        ref={barRef}
        args={[0.25, 0.25, (skill.level / 100) * 3]}
        position={[0, ((skill.level / 100) * 3) / 2, 0]}
      >
        <meshStandardMaterial 
          color={skill.category === 'ml' || skill.category === 'ai' ? '#00d4ff' : 
                skill.category === 'frontend' ? '#8b5cf6' : 
                skill.category === 'backend' ? '#06ffa5' : '#ff6b6b'}
          emissive={skill.category === 'ml' || skill.category === 'ai' ? '#001a33' : 
                   skill.category === 'frontend' ? '#1a0d26' : 
                   skill.category === 'backend' ? '#0d2618' : '#331a1a'}
        />
      </Cylinder>
      
      {/* Skill Name */}
      <Text
        ref={textRef}
        position={[0, -0.5, 0]}
        fontSize={0.2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {skill.name}
      </Text>
      
      {/* Level Text */}
      <Text
        position={[0, (skill.level / 100) * 3 + 0.3, 0]}
        fontSize={0.15}
        color="#00d4ff"
        anchorX="center"
        anchorY="middle"
      >
        {skill.level}%
      </Text>
    </group>
  );
};

// 3D Skills Scene
const Skills3DScene = ({ skillsData }) => {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#00d4ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#8b5cf6" />
      
      {skillsData.map((skill, index) => {
        const angle = (index / skillsData.length) * Math.PI * 2;
        const radius = 3;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        
        return (
          <SkillBar3D
            key={skill.name}
            skill={skill}
            position={[x, 0, z]}
            index={index}
          />
        );
      })}
      
      <OrbitControls enableZoom={true} autoRotate autoRotateSpeed={0.5} />
    </>
  );
};

// Skill Category Component
const SkillCategory = ({ title, skillsData, icon, color }) => {
  const categoryRef = useRef();

  useEffect(() => {
    gsap.fromTo(categoryRef.current.querySelectorAll('.skill-item'),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: categoryRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  return (
    <div ref={categoryRef} className="glass-card">
      <div className="flex items-center mb-6">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4`} 
             style={{ backgroundColor: `${color}20`, border: `2px solid ${color}` }}>
          <span className="text-2xl">{icon}</span>
        </div>
        <h3 className="text-xl font-semibold text-white">{title}</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {skillsData.map((skill) => (
          <div key={skill.name} className="skill-item">
            <div className="flex justify-between items-center mb-2">
              <span className="text-white font-medium">{skill.name}</span>
              <span className="text-sm" style={{ color }}>
                {skill.level}%
              </span>
            </div>
            
            <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
              <div 
                className="h-full rounded-full transition-all duration-1000 ease-out"
                style={{ 
                  width: `${skill.level}%`,
                  background: `linear-gradient(90deg, ${color}, ${color}80)`
                }}
              />
            </div>
            
            <div className="text-xs text-white/60 mt-1 capitalize">
              {skill.category}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const heroRef = useRef();
  const scene3DRef = useRef();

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
  }, []);

  return (
    <div className="min-h-screen pt-20">
      
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div ref={heroRef} className="text-center mb-16">
            <h1 className="text-display text-white mb-6">
              Mes <span className="neon-text">Compétences</span>
            </h1>
            <p className="text-subheading text-white/70 max-w-3xl mx-auto">
              Technologies maîtrisées et expertise technique en développement et intelligence artificielle
            </p>
          </div>
        </div>
      </section>

      {/* 3D Skills Visualization */}
      <section className="py-20 bg-gradient-to-b from-transparent to-black/30">
        <div className="container mx-auto px-4">
          <h2 className="text-heading text-white text-center mb-12">
            Visualisation <span className="purple-glow-text">3D</span>
          </h2>
          
          <div ref={scene3DRef} className="h-[600px] rounded-lg overflow-hidden glass-card">
            <Canvas camera={{ position: [0, 5, 8], fov: 60 }}>
              <Skills3DScene skillsData={skills.programming.slice(0, 8)} />
            </Canvas>
          </div>
          
          <p className="text-center text-white/60 mt-4 text-sm">
            Utilisez la souris pour naviguer dans la scène 3D
          </p>
        </div>
      </section>

      {/* Skills by Category */}
      <section className="py-20">
        <div className="container mx-auto px-4 space-y-12">
          
          {/* Programming Languages */}
          <SkillCategory
            title="Langages de Programmation"
            skillsData={skills.programming}
            icon="💻"
            color="#00d4ff"
          />

          {/* AI & Machine Learning */}
          <SkillCategory
            title="Intelligence Artificielle & ML"
            skillsData={skills.aiml}
            icon="🤖"
            color="#8b5cf6"
          />

          {/* Web Development */}
          <SkillCategory
            title="Développement Web"
            skillsData={skills.web}
            icon="🌐"
            color="#06ffa5"
          />

          {/* DevOps & Cloud */}
          <SkillCategory
            title="DevOps & Cloud"
            skillsData={skills.devops}
            icon="☁️"
            color="#ff6b6b"
          />
        </div>
      </section>

      {/* Skills Summary */}
      <section className="py-20 bg-gradient-to-t from-black/50 to-transparent">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-heading text-white mb-8">
            En <span className="neon-text">résumé</span>
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="glass-card text-center">
              <div className="text-3xl font-bold neon-text mb-2">15+</div>
              <div className="text-sm text-white/70">Technologies</div>
            </div>
            <div className="glass-card text-center">
              <div className="text-3xl font-bold purple-glow-text mb-2">5+</div>
              <div className="text-sm text-white/70">Années d'expérience</div>
            </div>
            <div className="glass-card text-center">
              <div className="text-3xl font-bold neon-text mb-2">50+</div>
              <div className="text-sm text-white/70">Projets réalisés</div>
            </div>
            <div className="glass-card text-center">
              <div className="text-3xl font-bold purple-glow-text mb-2">3</div>
              <div className="text-sm text-white/70">Domaines d'expertise</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Skills;