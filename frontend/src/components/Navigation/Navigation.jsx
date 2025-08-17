import React, { useState, useEffect } from 'react';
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
  ChevronDown 
} from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Accueil', icon: Home },
    { path: '/about', label: 'À propos', icon: User },
    { 
      path: '/skills', 
      label: 'Compétences', 
      icon: Code,
      dropdown: [
        { path: '/skills#programming', label: 'Programmation' },
        { path: '/skills#ai', label: 'Intelligence Artificielle' },
        { path: '/skills#web', label: 'Développement Web' },
        { path: '/skills#devops', label: 'DevOps' }
      ]
    },
    { path: '/projects', label: 'Projets', icon: Briefcase },
    { path: '/blog', label: 'Blog', icon: BookOpen },
    { path: '/contact', label: 'Contact', icon: Mail }
  ];

  useEffect(() => {
    // Animation d'entrée de la navigation
    gsap.fromTo('.nav-container', 
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out', delay: 0.5 }
    );
  }, []);

  useEffect(() => {
    // Fermer le menu mobile lors du changement de route
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const toggleMobileMenu = () => {
    setIsOpen(!isOpen);
    
    if (!isOpen) {
      gsap.fromTo('.mobile-menu',
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }
      );
    }
  };

  const handleDropdownToggle = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  return (
    <nav className="nav-container fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-white/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-sm flex items-center justify-center">
              <span className="text-black font-bold text-sm">AC</span>
            </div>
            <span className="text-white font-semibold text-lg group-hover:text-cyan-400 transition-colors">
              Alex Chen
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <div key={item.path} className="relative group">
                  {item.dropdown ? (
                    <button
                      onClick={() => handleDropdownToggle(index)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-sm transition-all duration-300 ${
                        isActive 
                          ? 'text-cyan-400 bg-cyan-400/10' 
                          : 'text-white/80 hover:text-cyan-400 hover:bg-white/5'
                      }`}
                    >
                      <Icon size={16} />
                      <span className="text-sm font-medium">{item.label}</span>
                      <ChevronDown size={14} className={`transition-transform ${
                        activeDropdown === index ? 'rotate-180' : ''
                      }`} />
                    </button>
                  ) : (
                    <Link
                      to={item.path}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-sm transition-all duration-300 ${
                        isActive 
                          ? 'text-cyan-400 bg-cyan-400/10' 
                          : 'text-white/80 hover:text-cyan-400 hover:bg-white/5'
                      }`}
                    >
                      <Icon size={16} />
                      <span className="text-sm font-medium">{item.label}</span>
                    </Link>
                  )}

                  {/* Dropdown Menu */}
                  {item.dropdown && activeDropdown === index && (
                    <div className="absolute top-full left-0 mt-2 w-48 bg-black/90 backdrop-blur-lg border border-white/20 rounded-sm shadow-lg">
                      {item.dropdown.map((dropItem) => (
                        <Link
                          key={dropItem.path}
                          to={dropItem.path}
                          className="block px-4 py-2 text-sm text-white/80 hover:text-cyan-400 hover:bg-white/5 transition-colors"
                        >
                          {dropItem.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden text-white hover:text-cyan-400 transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="mobile-menu md:hidden py-4 border-t border-white/20">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-sm transition-all duration-300 ${
                    isActive 
                      ? 'text-cyan-400 bg-cyan-400/10' 
                      : 'text-white/80 hover:text-cyan-400 hover:bg-white/5'
                  }`}
                >
                  <Icon size={18} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;