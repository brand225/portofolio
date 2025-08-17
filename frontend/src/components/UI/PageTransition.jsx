import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const PageTransition = ({ children, pathname }) => {
  const containerRef = useRef();

  useEffect(() => {
    const container = containerRef.current;
    
    // Page enter animation
    gsap.fromTo(container,
      { 
        opacity: 0,
        rotationY: -30,
        x: 100,
        scale: 0.95
      },
      { 
        opacity: 1,
        rotationY: 0,
        x: 0,
        scale: 1,
        duration: 0.8,
        ease: 'power3.out'
      }
    );

    // Animate child elements with stagger
    const elements = container.querySelectorAll('.animate-in');
    gsap.fromTo(elements,
      {
        opacity: 0,
        y: 50,
        rotationX: -15
      },
      {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.2
      }
    );

    return () => {
      // Cleanup animations
      gsap.killTweensOf(container);
      gsap.killTweensOf(elements);
    };
  }, [pathname]);

  return (
    <div 
      ref={containerRef}
      className="page-transition-container"
      style={{ 
        perspective: '1000px',
        transformStyle: 'preserve-3d'
      }}
    >
      {children}
    </div>
  );
};

export default PageTransition;