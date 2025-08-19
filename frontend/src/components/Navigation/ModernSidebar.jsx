import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { 
  Sparkles,
  User,
  Code2,
  Briefcase,
  FileText,
  MessageCircle,
  Menu, 
  X,
  ChevronRight,
  ExternalLink,
  Zap,
  Target,
  Star,
  Home,
  Mail,
  Monitor,
  Brain,
  Globe,
  Cloud
} from 'lucide-react';

const ModernSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const location = useLocation();
  const sidebarRef = useRef();
  const toggleRef = useRef();
  const backdropRef = useRef();
  const navRef = useRef();

  const navItems = [
    { 
      path: '/', 
      label: 'Accueil', 
      icon: Sparkles,
      description: 'Page d\'accueil',
      color: '#3b82f6',
      gradient: 'from-blue-500 to-blue-400'
    },
    { 
      path: '/about', 
      label: 'À propos', 
      icon: User,
      description: 'Mon parcours',
      color: '#60a5fa',
      gradient: 'from-blue-400 to-blue-300'
    },
    { 
      path: '/skills', 
      label: 'Compétences', 
      icon: Code2,
      description: 'Technologies maîtrisées',
      color: '#00d9ff',
      gradient: 'from-cyan-500 to-blue-500',
      submenu: [
        { path: '/skills#programming', label: 'Programmation', icon: Monitor, color: '#3b82f6' },
        { path: '/skills#ai', label: 'Intelligence Artificielle', icon: Brain, color: '#60a5fa' },
        { path: '/skills#web', label: 'Développement Web', icon: Globe, color: '#00d9ff' },
        { path: '/skills#devops', label: 'DevOps & Cloud', icon: Cloud, color: '#1e40af' }
      ]
    },
    { 
      path: '/projects', 
      label: 'Projets', 
      icon: Briefcase,
      description: 'Mes réalisations',
      color: '#1e40af',
      gradient: 'from-blue-600 to-blue-500'
    },
    { 
      path: '/blog', 
      label: 'Blog', 
      icon: FileText,
      description: 'Articles techniques',
      color: '#2563eb',
      gradient: 'from-blue-500 to-blue-600'
    },
    { 
      path: '/contact', 
      label: 'Contact', 
      icon: MessageCircle,
      description: 'Collaborons ensemble',
      color: '#3b82f6',
      gradient: 'from-blue-500 to-cyan-500'
    }
  ];

  useEffect(() => {
    // Animation d'entrée du toggle avec effet de rebond
    gsap.fromTo(toggleRef.current,
      { scale: 0, rotation: -180, opacity: 0 },
      { 
        scale: 1, 
        rotation: 0, 
        opacity: 1,
        duration: 1.2, 
        ease: 'elastic.out(1, 0.5)',
        delay: 2.0 
      }
    );

    // Animation continue du toggle
    gsap.to(toggleRef.current, {
      y: -5,
      duration: 2,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1,
      delay: 3.0
    });
  }, []);

  useEffect(() => {
    // Fermer le menu lors du changement de route
    setIsOpen(false);
    setActiveSubmenu(null);
  }, [location]);

  const toggleSidebar = () => {
    if (isOpen) {
      // Fermeture du menu
      setIsOpen(false);
      setActiveSubmenu(null);
      
      // Animation de fermeture
      gsap.to(backdropRef.current, {
        opacity: 0,
        backdropFilter: 'blur(0px)',
        duration: 0.4,
        ease: 'power2.in'
      });

      gsap.to(sidebarRef.current, {
        x: '100%',
        opacity: 0,
        rotationY: 15,
        scale: 0.95,
        duration: 0.5,
        ease: 'power2.in'
      });
    } else {
      // Ouverture du menu
      setIsOpen(true);
      
      // Animation du backdrop avec blur progressif
      gsap.fromTo(backdropRef.current,
        { opacity: 0, backdropFilter: 'blur(0px)' },
        { 
          opacity: 1, 
          backdropFilter: 'blur(8px)',
          duration: 0.8, 
          ease: 'power3.out'
        }
      );

      // Animation d'ouverture du sidebar avec effet 3D
      gsap.fromTo(sidebarRef.current,
        { 
          x: '100%', 
          opacity: 0, 
          rotationY: 15,
          scale: 0.95
        },
        { 
          x: '0%', 
          opacity: 1, 
          rotationY: 0,
          scale: 1,
          duration: 0.8, 
          ease: 'power3.out'
        }
      );
      
      // Animation des items avec stagger et effet 3D
      gsap.fromTo('.nav-item',
        { 
          opacity: 0, 
          x: 80, 
          rotationY: 45,
          scale: 0.8,
          filter: 'blur(10px)'
        },
        {
          opacity: 1,
          x: 0,
          rotationY: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          delay: 0.3
        }
      );

      // Animation du header
      gsap.fromTo('.sidebar-header',
        { y: -50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.4 }
      );

      // Animation du footer
      gsap.fromTo('.sidebar-footer',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.5 }
      );
    }
  };

  // Fonction séparée pour fermer le menu (utilisée par le bouton croix)
  const closeSidebar = () => {
    setIsOpen(false);
    setActiveSubmenu(null);
    
    // Animation de fermeture
    gsap.to(backdropRef.current, {
      opacity: 0,
      backdropFilter: 'blur(0px)',
      duration: 0.4,
      ease: 'power2.in'
    });

    gsap.to(sidebarRef.current, {
      x: '100%',
      opacity: 0,
      rotationY: 15,
      scale: 0.95,
      duration: 0.5,
      ease: 'power2.in'
    });
  };

  const handleSubmenuToggle = (index) => {
    setActiveSubmenu(activeSubmenu === index ? null : index);
    
    // Animation du submenu
    const submenu = document.querySelector(`#submenu-${index}`);
    if (submenu) {
      if (activeSubmenu === index) {
        // Fermeture
        gsap.to(submenu, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in'
        });
      } else {
        // Ouverture
        gsap.fromTo(submenu,
          { height: 0, opacity: 0 },
          { height: 'auto', opacity: 1, duration: 0.4, ease: 'power2.out' }
        );
      }
    }
  };

  const handleItemHover = (e, isEntering, item) => {
    const itemElement = e.currentTarget;
    
    if (isEntering) {
      setHoveredItem(item);
      
      // Animation d'entrée avec effet 3D
      gsap.to(itemElement, {
        scale: 1.02,
        rotationY: -3,
        z: 20,
        duration: 0.3,
        ease: 'power2.out'
      });

      // Effet de glow
      gsap.to(itemElement, {
        boxShadow: `0 0 30px ${item.color}40`,
        duration: 0.3,
        ease: 'power2.out'
      });

      // Animation de l'icône
      const icon = itemElement.querySelector('.nav-icon');
      if (icon) {
        gsap.to(icon, {
          scale: 1.2,
          rotation: 15,
          duration: 0.3,
          ease: 'back.out(1.7)'
        });
      }
    } else {
      setHoveredItem(null);
      
      // Animation de sortie
      gsap.to(itemElement, {
        scale: 1,
        rotationY: 0,
        z: 0,
        boxShadow: '0 0 0px transparent',
        duration: 0.3,
        ease: 'power2.out'
      });

      // Reset de l'icône
      const icon = itemElement.querySelector('.nav-icon');
      if (icon) {
        gsap.to(icon, {
          scale: 1,
          rotation: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    }
  };

  return (
    <>
      {/* Toggle Button Ultra-Moderne */}
      <button
        ref={toggleRef}
        onClick={toggleSidebar}
        className="fixed top-6 right-6 z-50 w-16 h-16 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-500 hover:scale-110 hover:shadow-blue-500/50 hover:shadow-2xl group backdrop-blur-xl border border-white/20"
        style={{
          background: isOpen 
            ? 'linear-gradient(135deg, #ef4444, #dc2626, #b91c1c)' 
            : 'linear-gradient(135deg, #3b82f6, #2563eb, #1e40af)'
        }}
      >
        <div className="relative">
          {isOpen ? (
            <X size={28} className="text-white transition-all duration-500 group-hover:rotate-90 group-hover:scale-110" />
          ) : (
            <Menu size={28} className="text-white transition-all duration-500 group-hover:rotate-180 group-hover:scale-110" />
          )}
        </div>
        
        {/* Effet de particules */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Bordure animée */}
        <div className="absolute inset-0 rounded-2xl border-2 border-white/30 group-hover:border-white/60 transition-all duration-500" />
      </button>

      {/* Backdrop Ultra-Moderne */}
      {isOpen && (
        <div 
          ref={backdropRef}
          className="fixed inset-0 bg-black/60 backdrop-blur-xl z-40 transition-all duration-500"
          onClick={closeSidebar}
        >
          {/* Effet de grille futuriste */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-blue-400/10 to-cyan-500/10" />
            <div className="absolute inset-0" style={{
              backgroundImage: `
                linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px'
            }} />
          </div>
        </div>
      )}

      {/* Sidebar Ultra-Moderne */}
      <div
        ref={sidebarRef}
        className={`fixed top-0 right-0 h-full w-96 bg-gradient-to-b from-slate-900/95 via-blue-900/90 to-slate-900/95 backdrop-blur-2xl z-50 transform transition-all duration-500 border-l border-white/20 shadow-2xl flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 58, 138, 0.9) 50%, rgba(15, 23, 42, 0.95) 100%)'
        }}
      >
        {/* Header Ultra-Moderne avec Bouton Fermer */}
        <div className="sidebar-header p-6 border-b border-white/10 relative overflow-hidden flex-shrink-0">
          {/* Effet de fond animé */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-blue-500/20 to-cyan-600/20 opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent" />
          
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-400 rounded-2xl flex items-center justify-center shadow-lg border border-white/20">
                  <span className="text-white font-bold text-base">AC</span>
                </div>
                {/* Effet de glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-400 rounded-2xl blur-xl opacity-50 animate-pulse" />
              </div>
              <div>
                <h2 className="text-white font-bold text-lg tracking-tight">Alex Chen</h2>
                <p className="text-blue-300 text-xs font-medium flex items-center gap-2">
                  <Sparkles size={12} className="text-blue-400" />
                  AI Engineer & Full-Stack Developer
                </p>
              </div>
            </div>
            
            {/* Bouton Fermer */}
            <button
              onClick={closeSidebar}
              className="w-9 h-9 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg border border-white/20 hover:scale-110 transition-all duration-300 group"
            >
              <X size={16} className="text-white group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </div>
          
          {/* Effet de scanlines */}
          <div className="absolute inset-0 opacity-10">
            <div className="h-full" style={{
              background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)'
            }} />
          </div>
        </div>

        {/* Navigation Items Ultra-Modernes - Scrollable */}
        <nav ref={navRef} className="flex-1 p-4 space-y-2 overflow-y-auto min-h-0">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            const hasSubmenu = item.submenu && item.submenu.length > 0;
            const isSubmenuActive = activeSubmenu === index;
            const isHovered = hoveredItem === item;
            
            return (
              <div key={item.path} className="nav-item">
                <div
                  className={`group relative rounded-2xl transition-all duration-500 overflow-hidden ${
                    isActive 
                      ? 'bg-gradient-to-r from-blue-600/30 to-blue-500/30 border border-blue-500/50 shadow-lg shadow-blue-500/25' 
                      : 'hover:bg-white/10 border border-transparent'
                  }`}
                  onMouseEnter={(e) => handleItemHover(e, true, item)}
                  onMouseLeave={(e) => handleItemHover(e, false, item)}
                  style={{
                    transform: isHovered ? 'perspective(1000px) rotateY(-3deg)' : 'perspective(1000px) rotateY(0deg)',
                    boxShadow: isHovered ? `0 10px 40px ${item.color}40` : '0 0 0px transparent'
                  }}
                >
                  {/* Effet de fond animé */}
                  <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {hasSubmenu ? (
                    <button
                      onClick={() => handleSubmenuToggle(index)}
                      className="w-full flex items-center justify-between p-4 text-left relative z-10"
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`nav-icon p-2.5 rounded-xl bg-gradient-to-br ${item.gradient} shadow-lg border border-white/20 transition-all duration-500`}>
                          <Icon size={18} className="text-white" />
                        </div>
                        <div>
                          <span className={`font-semibold text-base transition-all duration-300 ${
                            isActive ? 'text-white' : 'text-white/90 group-hover:text-white'
                          }`}>
                            {item.label}
                          </span>
                          <p className="text-xs text-white/60 group-hover:text-white/80 transition-colors duration-300 mt-0.5">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      <ChevronRight 
                        size={18} 
                        className={`text-white/60 transition-all duration-500 ${
                          isSubmenuActive ? 'rotate-90 text-blue-400 scale-110' : 'group-hover:text-white/80 group-hover:scale-110'
                        }`}
                      />
                    </button>
                  ) : (
                    <Link
                      to={item.path}
                      className="flex items-center space-x-3 p-4 w-full relative z-10"
                    >
                      <div className={`nav-icon p-2.5 rounded-xl bg-gradient-to-br ${item.gradient} shadow-lg border border-white/20 transition-all duration-500`}>
                        <Icon size={18} className="text-white" />
                      </div>
                      <div>
                        <span className={`font-semibold text-base transition-all duration-300 ${
                          isActive ? 'text-white' : 'text-white/90 group-hover:text-white'
                        }`}>
                          {item.label}
                        </span>
                        <p className="text-xs text-white/60 group-hover:text-white/80 transition-colors duration-300 mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </Link>
                  )}

                  {/* Active Indicator Ultra-Moderne */}
                  {isActive && (
                    <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-10 bg-gradient-to-b from-blue-400 to-blue-600 rounded-r-full shadow-lg" />
                  )}

                  {/* Effet de bordure animée */}
                  <div className="absolute inset-0 rounded-2xl border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Submenu Ultra-Moderne - Toujours visible quand actif */}
                {hasSubmenu && isSubmenuActive && (
                  <div 
                    id={`submenu-${index}`}
                    className="ml-4 mt-2 space-y-1 border-l-2 border-blue-500/30 pl-4"
                  >
                    {item.submenu.map((subItem, subIndex) => {
                      const SubIcon = subItem.icon;
                      return (
                        <Link
                          key={subItem.path}
                          to={subItem.path}
                          className="flex items-center space-x-3 p-2.5 rounded-xl hover:bg-white/10 transition-all duration-300 group transform hover:scale-105"
                          style={{ borderLeft: `3px solid ${subItem.color}` }}
                        >
                          <SubIcon size={16} className="text-blue-400 group-hover:text-blue-300 transition-colors duration-300" />
                          <span className="text-white/80 text-sm font-medium group-hover:text-white transition-colors duration-300">
                            {subItem.label}
                          </span>
                          <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <Target size={12} className="text-blue-400" />
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Footer Ultra-Moderne - Fixe en bas */}
        <div className="sidebar-footer p-4 border-t border-white/10 space-y-3 relative flex-shrink-0">
          {/* Effet de fond */}
          <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent" />
          
          <div className="relative z-10">
            <a 
              href="mailto:alex.chen@example.com"
              className="flex items-center space-x-3 p-3 rounded-2xl bg-gradient-to-r from-blue-600/30 to-blue-500/30 border border-blue-500/50 hover:from-blue-600/40 hover:to-blue-500/40 transition-all duration-500 group shadow-lg hover:shadow-blue-500/25"
            >
              <div className="p-2 rounded-xl bg-gradient-to-br from-blue-500 to-blue-400 shadow-lg">
                <Mail size={14} className="text-white" />
              </div>
              <div className="flex-1">
                <span className="text-white/90 text-sm font-semibold group-hover:text-white transition-colors">
                  Collaboration
                </span>
                <p className="text-white/60 text-xs">Discutons de votre projet</p>
              </div>
              <ExternalLink size={14} className="text-white/60 group-hover:text-white/80 transition-colors" />
            </a>
            
            <div className="text-center pt-3">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Star size={10} className="text-blue-400" />
                <p className="text-white/40 text-xs font-medium">
                  Portfolio 3D • 2024
                </p>
                <Star size={10} className="text-blue-400" />
              </div>
              <div className="flex items-center justify-center space-x-1">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ModernSidebar;