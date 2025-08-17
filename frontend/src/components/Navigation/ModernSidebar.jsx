import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { 
  Home, 
  User, 
  Code, 
  Briefcase, 
  BookOpen, 
  Mail, 
  Menu, 
  X,
  ChevronRight,
  ExternalLink
} from 'lucide-react';

const ModernSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const location = useLocation();
  const sidebarRef = useRef();
  const toggleRef = useRef();

  const navItems = [
    { 
      path: '/', 
      label: 'Accueil', 
      icon: Home,
      description: 'Page d\'accueil'
    },
    { 
      path: '/about', 
      label: 'À propos', 
      icon: User,
      description: 'Mon parcours'
    },
    { 
      path: '/skills', 
      label: 'Compétences', 
      icon: Code,
      description: 'Technologies maîtrisées',
      submenu: [
        { path: '/skills#programming', label: 'Programmation', icon: '💻' },
        { path: '/skills#ai', label: 'Intelligence Artificielle', icon: '🤖' },
        { path: '/skills#web', label: 'Développement Web', icon: '🌐' },
        { path: '/skills#devops', label: 'DevOps & Cloud', icon: '☁️' }
      ]
    },
    { 
      path: '/projects', 
      label: 'Projets', 
      icon: Briefcase,
      description: 'Mes réalisations'
    },
    { 
      path: '/blog', 
      label: 'Blog', 
      icon: BookOpen,
      description: 'Articles techniques'
    },
    { 
      path: '/contact', 
      label: 'Contact', 
      icon: Mail,
      description: 'Collaborons ensemble'
    }
  ];

  useEffect(() => {
    // Animation d'entrée du toggle
    gsap.fromTo(toggleRef.current,
      { scale: 0, rotation: -180 },
      { 
        scale: 1, 
        rotation: 0, 
        duration: 1, 
        ease: 'elastic.out(1, 0.7)',
        delay: 1.5 
      }
    );
  }, []);

  useEffect(() => {
    // Fermer le menu lors du changement de route
    setIsOpen(false);
    setActiveSubmenu(null);
  }, [location]);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
    
    if (!isOpen) {
      // Animation d'ouverture
      gsap.fromTo(sidebarRef.current,
        { x: '100%', opacity: 0 },
        { 
          x: '0%', 
          opacity: 1, 
          duration: 0.6, 
          ease: 'power3.out'
        }
      );
      
      // Animation des items avec stagger
      gsap.fromTo('.nav-item',
        { opacity: 0, x: 50, rotationY: 45 },
        {
          opacity: 1,
          x: 0,
          rotationY: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          delay: 0.2
        }
      );
    } else {
      // Animation de fermeture
      gsap.to(sidebarRef.current,
        { 
          x: '100%', 
          opacity: 0, 
          duration: 0.4, 
          ease: 'power2.in'
        }
      );
    }
  };

  const handleSubmenuToggle = (index) => {
    setActiveSubmenu(activeSubmenu === index ? null : index);
  };

  const handleItemHover = (e, isEntering) => {
    const item = e.currentTarget;
    
    if (isEntering) {
      gsap.to(item, {
        scale: 1.05,
        rotationY: -5,
        z: 10,
        duration: 0.3,
        ease: 'power2.out'
      });
    } else {
      gsap.to(item, {
        scale: 1,
        rotationY: 0,
        z: 0,
        duration: 0.3,
        ease: 'power2.out'
      });
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        ref={toggleRef}
        onClick={toggleSidebar}
        className="fixed top-6 right-6 z-50 w-14 h-14 bg-gradient-to-r from-blue-600 to-blue-500 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-blue-500/25 hover:shadow-2xl group"
        style={{
          background: isOpen 
            ? 'linear-gradient(135deg, #ef4444, #dc2626)' 
            : 'linear-gradient(135deg, #3b82f6, #2563eb)'
        }}
      >
        <div className="relative">
          {isOpen ? (
            <X size={24} className="text-white transition-transform duration-300 group-hover:rotate-90" />
          ) : (
            <Menu size={24} className="text-white transition-transform duration-300 group-hover:rotate-180" />
          )}
        </div>
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className={`fixed top-0 right-0 h-full w-80 bg-gradient-to-b from-slate-900/95 to-blue-900/95 backdrop-blur-2xl z-40 transform transition-transform duration-500 border-l border-white/10 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-400 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">AC</span>
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">Alex Chen</h2>
              <p className="text-blue-300 text-sm">AI Engineer</p>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            const hasSubmenu = item.submenu && item.submenu.length > 0;
            const isSubmenuActive = activeSubmenu === index;
            
            return (
              <div key={item.path} className="nav-item">
                <div
                  className={`group relative rounded-xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-gradient-to-r from-blue-600/20 to-blue-500/20 border border-blue-500/30' 
                      : 'hover:bg-white/5'
                  }`}
                  onMouseEnter={(e) => handleItemHover(e, true)}
                  onMouseLeave={(e) => handleItemHover(e, false)}
                >
                  {hasSubmenu ? (
                    <button
                      onClick={() => handleSubmenuToggle(index)}
                      className="w-full flex items-center justify-between p-4 text-left"
                    >
                      <div className="flex items-center space-x-3">
                        <Icon 
                          size={20} 
                          className={`transition-colors duration-300 ${
                            isActive ? 'text-blue-400' : 'text-white/80 group-hover:text-blue-400'
                          }`} 
                        />
                        <div>
                          <span className={`font-medium transition-colors duration-300 ${
                            isActive ? 'text-white' : 'text-white/90 group-hover:text-white'
                          }`}>
                            {item.label}
                          </span>
                          <p className="text-xs text-white/50 group-hover:text-white/70 transition-colors duration-300">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      <ChevronRight 
                        size={16} 
                        className={`text-white/50 transition-all duration-300 ${
                          isSubmenuActive ? 'rotate-90 text-blue-400' : 'group-hover:text-white/80'
                        }`}
                      />
                    </button>
                  ) : (
                    <Link
                      to={item.path}
                      className="flex items-center space-x-3 p-4 w-full"
                    >
                      <Icon 
                        size={20} 
                        className={`transition-colors duration-300 ${
                          isActive ? 'text-blue-400' : 'text-white/80 group-hover:text-blue-400'
                        }`} 
                      />
                      <div>
                        <span className={`font-medium transition-colors duration-300 ${
                          isActive ? 'text-white' : 'text-white/90 group-hover:text-white'
                        }`}>
                          {item.label}
                        </span>
                        <p className="text-xs text-white/50 group-hover:text-white/70 transition-colors duration-300">
                          {item.description}
                        </p>
                      </div>
                    </Link>
                  )}

                  {/* Active Indicator */}
                  {isActive && (
                    <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-blue-400 to-blue-600 rounded-r-full" />
                  )}
                </div>

                {/* Submenu */}
                {hasSubmenu && isSubmenuActive && (
                  <div className="ml-4 mt-2 space-y-1 border-l border-white/10 pl-4">
                    {item.submenu.map((subItem) => (
                      <Link
                        key={subItem.path}
                        to={subItem.path}
                        className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-all duration-300 group"
                      >
                        <span className="text-lg">{subItem.icon}</span>
                        <span className="text-white/80 text-sm group-hover:text-white transition-colors duration-300">
                          {subItem.label}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 space-y-3">
          <a 
            href="mailto:alex.chen@example.com"
            className="flex items-center space-x-3 p-3 rounded-lg bg-gradient-to-r from-blue-600/20 to-blue-500/20 border border-blue-500/30 hover:from-blue-600/30 hover:to-blue-500/30 transition-all duration-300 group"
          >
            <Mail size={16} className="text-blue-400" />
            <span className="text-white/90 text-sm font-medium group-hover:text-white transition-colors">
              Collaboration
            </span>
            <ExternalLink size={14} className="text-white/50 group-hover:text-white/80 transition-colors ml-auto" />
          </a>
          
          <div className="text-center">
            <p className="text-white/40 text-xs">
              Portfolio 3D • 2024
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ModernSidebar;