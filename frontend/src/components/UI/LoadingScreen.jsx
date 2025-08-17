import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const LoadingScreen = () => {
  const containerRef = useRef();
  const circleRefs = useRef([]);

  useEffect(() => {
    const tl = gsap.timeline({ repeat: -1 });
    
    // Animate loading circles
    circleRefs.current.forEach((circle, index) => {
      tl.to(circle, {
        scale: 1.2,
        opacity: 0.8,
        duration: 0.5,
        ease: 'power2.inOut'
      }, index * 0.2)
      .to(circle, {
        scale: 1,
        opacity: 0.4,
        duration: 0.5,
        ease: 'power2.inOut'
      }, index * 0.2 + 0.5);
    });

    return () => tl.kill();
  }, []);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50"
    >
      <div className="flex flex-col items-center space-y-8">
        
        {/* Loading Animation */}
        <div className="flex space-x-2">
          {[...Array(3)].map((_, index) => (
            <div
              key={index}
              ref={el => circleRefs.current[index] = el}
              className="w-4 h-4 bg-cyan-400 rounded-full opacity-40"
            />
          ))}
        </div>

        {/* Loading Text */}
        <div className="text-center">
          <h3 className="text-white text-lg font-medium mb-2">
            Chargement de l'expérience 3D
          </h3>
          <p className="text-white/60 text-sm">
            Initialisation des modèles et animations...
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-64 h-1 bg-white/20 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-pulse"
            style={{
              width: '100%',
              animation: 'progress 2s ease-in-out infinite'
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes progress {
          0% { width: 0%; }
          50% { width: 70%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;