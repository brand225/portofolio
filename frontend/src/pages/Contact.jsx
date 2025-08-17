import React, { useState, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Sphere, OrbitControls, Float } from '@react-three/drei';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send,
  Github,
  Linkedin,
  Twitter,
  CheckCircle,
  Loader
} from 'lucide-react';
import { personalInfo, socialLinks } from '../data/mockData';

gsap.registerPlugin(ScrollTrigger);

// 3D AI Robot Component
const AIRobot = ({ isSubmitting }) => {
  const robotRef = useRef();
  const eyeRefs = useRef([]);
  
  useFrame((state) => {
    if (robotRef.current) {
      // Gentle floating animation
      robotRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
      robotRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      
      // Eye animation based on submission state
      eyeRefs.current.forEach((eye, index) => {
        if (eye && isSubmitting) {
          eye.material.emissive.setHex(0x00d4ff);
          eye.scale.setScalar(0.8 + Math.sin(state.clock.elapsedTime * 5) * 0.2);
        } else if (eye) {
          eye.material.emissive.setHex(0x001a33);
          eye.scale.setScalar(1);
        }
      });
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
      <group ref={robotRef}>
        
        {/* Robot Head */}
        <Sphere args={[1, 16, 16]} position={[0, 0.5, 0]}>
          <meshStandardMaterial 
            color="#1a1a2e"
            metalness={0.8}
            roughness={0.2}
          />
        </Sphere>
        
        {/* Robot Eyes */}
        <Sphere 
          ref={el => eyeRefs.current[0] = el}
          args={[0.15, 8, 8]} 
          position={[-0.3, 0.6, 0.8]}
        >
          <meshStandardMaterial 
            color="#00d4ff"
            emissive="#001a33"
          />
        </Sphere>
        
        <Sphere 
          ref={el => eyeRefs.current[1] = el}
          args={[0.15, 8, 8]} 
          position={[0.3, 0.6, 0.8]}
        >
          <meshStandardMaterial 
            color="#00d4ff"
            emissive="#001a33"
          />
        </Sphere>
        
        {/* Robot Body */}
        <Sphere args={[0.7, 12, 16]} position={[0, -0.8, 0]}>
          <meshStandardMaterial 
            color="#2a2a3e"
            metalness={0.9}
            roughness={0.1}
          />
        </Sphere>
        
        {/* Greeting Text */}
        <Text
          position={[0, -2, 0]}
          fontSize={0.3}
          color="#00d4ff"
          anchorX="center"
          anchorY="middle"
        >
          {isSubmitting ? 'Envoi en cours...' : 'Bonjour ! 👋'}
        </Text>
      </group>
    </Float>
  );
};

// Contact Form Component
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Le nom est requis';
    if (!formData.email.trim()) newErrors.email = 'L\'email est requis';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email invalide';
    if (!formData.subject.trim()) newErrors.subject = 'Le sujet est requis';
    if (!formData.message.trim()) newErrors.message = 'Le message est requis';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 2000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      
      {/* Success Message */}
      {isSubmitted && (
        <div className="bg-green-500/20 border border-green-500 text-green-400 px-4 py-3 rounded flex items-center">
          <CheckCircle size={20} className="mr-2" />
          Message envoyé avec succès ! Je vous répondrai bientôt.
        </div>
      )}
      
      {/* Name and Email Row */}
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-white font-medium mb-2">
            Nom *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-4 py-3 bg-white/10 border rounded text-white placeholder-white/50 focus:outline-none transition-colors ${
              errors.name ? 'border-red-500' : 'border-white/20 focus:border-cyan-400'
            }`}
            placeholder="Votre nom"
          />
          {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
        </div>
        
        <div>
          <label htmlFor="email" className="block text-white font-medium mb-2">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-3 bg-white/10 border rounded text-white placeholder-white/50 focus:outline-none transition-colors ${
              errors.email ? 'border-red-500' : 'border-white/20 focus:border-cyan-400'
            }`}
            placeholder="votre@email.com"
          />
          {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
        </div>
      </div>
      
      {/* Subject */}
      <div>
        <label htmlFor="subject" className="block text-white font-medium mb-2">
          Sujet *
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className={`w-full px-4 py-3 bg-white/10 border rounded text-white placeholder-white/50 focus:outline-none transition-colors ${
            errors.subject ? 'border-red-500' : 'border-white/20 focus:border-cyan-400'
          }`}
          placeholder="Sujet de votre message"
        />
        {errors.subject && <p className="text-red-400 text-sm mt-1">{errors.subject}</p>}
      </div>
      
      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-white font-medium mb-2">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          className={`w-full px-4 py-3 bg-white/10 border rounded text-white placeholder-white/50 focus:outline-none transition-colors resize-vertical ${
            errors.message ? 'border-red-500' : 'border-white/20 focus:border-cyan-400'
          }`}
          placeholder="Votre message..."
        />
        {errors.message && <p className="text-red-400 text-sm mt-1">{errors.message}</p>}
      </div>
      
      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full btn-primary justify-center"
      >
        {isSubmitting ? (
          <>
            <Loader size={18} className="animate-spin" />
            Envoi en cours...
          </>
        ) : (
          <>
            <Send size={18} />
            Envoyer le message
          </>
        )}
      </button>
    </form>
  );
};

const Contact = () => {
  const heroRef = useRef();
  const contactInfoRef = useRef();
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);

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

    // Contact info animation
    gsap.fromTo(contactInfoRef.current?.querySelectorAll('.contact-item'),
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: contactInfoRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  const getIconComponent = (iconName) => {
    const icons = {
      github: Github,
      linkedin: Linkedin, 
      twitter: Twitter,
      email: Mail
    };
    return icons[iconName] || Mail;
  };

  return (
    <div className="min-h-screen pt-20">
      
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div ref={heroRef} className="text-center mb-16">
            <h1 className="text-display text-white mb-6">
              Contactez-<span className="neon-text">moi</span>
            </h1>
            <p className="text-subheading text-white/70 max-w-3xl mx-auto">
              Discutons de vos projets d'intelligence artificielle et de développement
            </p>
          </div>
        </div>
      </section>

      {/* 3D AI Robot Section */}
      <section className="py-20 bg-gradient-to-b from-transparent to-black/30">
        <div className="container mx-auto px-4">
          <div className="h-[500px] rounded-lg overflow-hidden glass-card">
            <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
              <ambientLight intensity={0.4} />
              <pointLight position={[10, 10, 10]} intensity={0.8} color="#00d4ff" />
              <pointLight position={[-10, -10, -10]} intensity={0.3} color="#8b5cf6" />
              
              <AIRobot isSubmitting={isFormSubmitting} />
              
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
            </Canvas>
          </div>
          
          <p className="text-center text-white/60 text-sm mt-4">
            Mon assistant IA vous salue ! Remplissez le formulaire ci-dessous.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            
            {/* Contact Information */}
            <div ref={contactInfoRef} className="space-y-8">
              <div className="glass-card">
                <h2 className="text-heading text-white mb-6">
                  Informations de <span className="neon-text">contact</span>
                </h2>
                
                <div className="space-y-6">
                  
                  {/* Email */}
                  <div className="contact-item flex items-center space-x-4">
                    <div className="w-12 h-12 bg-cyan-400/20 rounded-full flex items-center justify-center">
                      <Mail size={20} className="text-cyan-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-medium">Email</h3>
                      <p className="text-white/70">{personalInfo.email}</p>
                    </div>
                  </div>
                  
                  {/* Phone */}
                  <div className="contact-item flex items-center space-x-4">
                    <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
                      <Phone size={20} className="text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-medium">Téléphone</h3>
                      <p className="text-white/70">{personalInfo.phone}</p>
                    </div>
                  </div>
                  
                  {/* Location */}
                  <div className="contact-item flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                      <MapPin size={20} className="text-green-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-medium">Localisation</h3>
                      <p className="text-white/70">{personalInfo.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="glass-card">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Réseaux <span className="purple-glow-text">sociaux</span>
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  {socialLinks.map((social) => {
                    const IconComponent = getIconComponent(social.icon);
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-item flex items-center space-x-3 p-3 bg-white/5 rounded hover:bg-white/10 transition-colors duration-300 group"
                      >
                        <IconComponent size={20} className="text-cyan-400 group-hover:text-white transition-colors" />
                        <span className="text-white/80 group-hover:text-white font-medium">
                          {social.name}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Availability */}
              <div className="glass-card">
                <h3 className="text-lg font-semibold text-white mb-4">
                  <span className="neon-text">Disponibilité</span>
                </h3>
                <div className="space-y-3 text-white/80">
                  <p>🟢 <strong>Disponible</strong> pour de nouveaux projets</p>
                  <p>⏰ <strong>Réponse</strong> sous 24-48h</p>
                  <p>🌍 <strong>Collaboration</strong> à distance ou sur site</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="glass-card">
              <h2 className="text-heading text-white mb-6">
                Envoyez-moi un <span className="neon-text">message</span>
              </h2>
              
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-t from-black/50 to-transparent">
        <div className="container mx-auto px-4">
          <div className="glass-card max-w-4xl mx-auto">
            <h2 className="text-heading text-white text-center mb-12">
              Questions <span className="purple-glow-text">fréquentes</span>
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-cyan-400">
                  Quels types de projets acceptez-vous ?
                </h3>
                <p className="text-white/80">
                  Je me spécialise dans les projets d'IA, ML, développement web full-stack, 
                  et l'architecture de systèmes scalables. Ouvert aux missions courtes et longues.
                </p>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-cyan-400">
                  Travaillez-vous à distance ?
                </h3>
                <p className="text-white/80">
                  Oui, je travaille efficacement à distance avec des équipes internationales. 
                  Je peux également me déplacer selon les besoins du projet.
                </p>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-cyan-400">
                  Quels sont vos tarifs ?
                </h3>
                <p className="text-white/80">
                  Mes tarifs dépendent de la complexité et de la durée du projet. 
                  Contactez-moi pour obtenir un devis personnalisé.
                </p>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-cyan-400">
                  Proposez-vous du mentoring ?
                </h3>
                <p className="text-white/80">
                  Oui, j'offre des sessions de mentoring en IA, ML et développement. 
                  Parfait pour les étudiants et les développeurs junior.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;