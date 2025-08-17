import React, { useRef, useMemo, useCallback } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

const AdvancedParticles = () => {
  const particlesRef = useRef();
  const connectionRef = useRef();
  const { mouse, viewport } = useThree();
  
  const particleCount = 2000;
  const maxDistance = 3;
  
  // Generate particle positions and velocities
  const { positions, velocities, colors } = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      
      // Positions - create layered distribution
      const layer = Math.floor(i / (particleCount / 3));
      const radius = 15 + layer * 5;
      const theta = (i / (particleCount / 3)) * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      
      positions[i3] = Math.sin(phi) * Math.cos(theta) * radius * (0.5 + Math.random() * 0.5);
      positions[i3 + 1] = (Math.random() - 0.5) * 30;
      positions[i3 + 2] = Math.sin(phi) * Math.sin(theta) * radius * (0.5 + Math.random() * 0.5);
      
      // Velocities - slow drift
      velocities[i3] = (Math.random() - 0.5) * 0.01;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.01;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.01;
      
      // Colors - blue gradient
      const intensity = 0.4 + Math.random() * 0.6;
      colors[i3] = intensity * 0.2; // Red
      colors[i3 + 1] = intensity * 0.6; // Green  
      colors[i3 + 2] = intensity; // Blue
    }
    
    return { positions, velocities, colors };
  }, []);

  // Generate connections between nearby particles
  const connections = useMemo(() => {
    const connectionPositions = [];
    const connectionColors = [];
    
    for (let i = 0; i < particleCount; i += 5) { // Sample every 5th particle for performance
      const i3 = i * 3;
      const x1 = positions[i3];
      const y1 = positions[i3 + 1];
      const z1 = positions[i3 + 2];
      
      for (let j = i + 5; j < Math.min(i + 50, particleCount); j += 5) {
        const j3 = j * 3;
        const x2 = positions[j3];
        const y2 = positions[j3 + 1];
        const z2 = positions[j3 + 2];
        
        const distance = Math.sqrt(
          Math.pow(x2 - x1, 2) + 
          Math.pow(y2 - y1, 2) + 
          Math.pow(z2 - z1, 2)
        );
        
        if (distance < maxDistance) {
          connectionPositions.push(x1, y1, z1, x2, y2, z2);
          
          // Connection color based on distance
          const intensity = 1 - (distance / maxDistance);
          connectionColors.push(
            intensity * 0.3, intensity * 0.7, intensity,
            intensity * 0.3, intensity * 0.7, intensity
          );
        }
      }
    }
    
    return {
      positions: new Float32Array(connectionPositions),
      colors: new Float32Array(connectionColors)
    };
  }, [positions]);

  // Mouse interaction effect
  const mouseEffect = useCallback((particlePositions) => {
    const mouseX = (mouse.x * viewport.width) / 2;
    const mouseY = (mouse.y * viewport.height) / 2;
    
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const x = particlePositions[i3];
      const y = particlePositions[i3 + 1];
      
      const distance = Math.sqrt((x - mouseX) ** 2 + (y - mouseY) ** 2);
      
      if (distance < 5) {
        const force = (5 - distance) / 5;
        const directionX = (x - mouseX) / distance;
        const directionY = (y - mouseY) / distance;
        
        velocities[i3] += directionX * force * 0.001;
        velocities[i3 + 1] += directionY * force * 0.001;
      }
    }
  }, [mouse, viewport, velocities]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (particlesRef.current) {
      const particlePositions = particlesRef.current.geometry.attributes.position.array;
      
      // Update particle positions
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        
        // Apply velocities
        particlePositions[i3] += velocities[i3];
        particlePositions[i3 + 1] += velocities[i3 + 1];
        particlePositions[i3 + 2] += velocities[i3 + 2];
        
        // Add wave motion
        particlePositions[i3 + 1] += Math.sin(time * 0.5 + particlePositions[i3] * 0.1) * 0.002;
        
        // Damping
        velocities[i3] *= 0.99;
        velocities[i3 + 1] *= 0.99;
        velocities[i3 + 2] *= 0.99;
        
        // Boundary conditions
        const boundaryForce = 0.0001;
        if (Math.abs(particlePositions[i3]) > 20) {
          velocities[i3] -= Math.sign(particlePositions[i3]) * boundaryForce;
        }
        if (Math.abs(particlePositions[i3 + 1]) > 15) {
          velocities[i3 + 1] -= Math.sign(particlePositions[i3 + 1]) * boundaryForce;
        }
        if (Math.abs(particlePositions[i3 + 2]) > 20) {
          velocities[i3 + 2] -= Math.sign(particlePositions[i3 + 2]) * boundaryForce;
        }
      }
      
      // Apply mouse interaction
      mouseEffect(particlePositions);
      
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Rotate the entire system slowly
    if (particlesRef.current && connectionRef.current) {
      const rotationSpeed = 0.001;
      particlesRef.current.rotation.y += rotationSpeed;
      connectionRef.current.rotation.y += rotationSpeed;
    }
  });

  return (
    <group>
      {/* Main particle system */}
      <Points ref={particlesRef} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          vertexColors
          size={0.03}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.8}
        />
        <bufferAttribute
          attach="attributes-color"
          array={colors}
          count={colors.length / 3}
          itemSize={3}
        />
      </Points>

      {/* Connection lines */}
      <lineSegments ref={connectionRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={connections.positions}
            count={connections.positions.length / 3}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            array={connections.colors}
            count={connections.colors.length / 3}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {/* Ambient lighting */}
      <ambientLight intensity={0.3} color="#ffffff" />
      <pointLight position={[10, 10, 10]} intensity={0.6} color="#3b82f6" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#60a5fa" />
      <pointLight position={[0, 0, -20]} intensity={0.4} color="#1e40af" />

      {/* Central focal points */}
      <Sphere args={[0.1, 16, 16]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#1e40af"
          transparent
          opacity={0.6}
        />
      </Sphere>
      
      <Sphere args={[0.05, 8, 8]} position={[5, 3, -2]}>
        <meshStandardMaterial
          color="#60a5fa"
          emissive="#2563eb"
          transparent
          opacity={0.4}
        />
      </Sphere>
      
      <Sphere args={[0.05, 8, 8]} position={[-5, -3, 2]}>
        <meshStandardMaterial
          color="#60a5fa"
          emissive="#2563eb"
          transparent
          opacity={0.4}
        />
      </Sphere>
    </group>
  );
};

export default AdvancedParticles;