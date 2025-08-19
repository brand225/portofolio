import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ParticleBackground = () => {
  const ref = useRef();
  
  // Generate particle positions
  const particleCount = 1500;
  const positions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount; i++) {
      // Create a more realistic 3D distribution
      positions[i * 3] = (Math.random() - 0.5) * 20; // x
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20; // y  
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15; // z
    }
    
    return positions;
  }, []);

  // Generate connection lines between nearby particles
  const connections = useMemo(() => {
    const connectionPositions = [];
    const maxDistance = 2.5;
    
    for (let i = 0; i < particleCount; i += 3) {
      const x1 = positions[i * 3];
      const y1 = positions[i * 3 + 1];
      const z1 = positions[i * 3 + 2];
      
      for (let j = i + 3; j < Math.min(i + 30, particleCount); j += 3) {
        const x2 = positions[j * 3];
        const y2 = positions[j * 3 + 1];
        const z2 = positions[j * 3 + 2];
        
        const distance = Math.sqrt(
          Math.pow(x2 - x1, 2) + 
          Math.pow(y2 - y1, 2) + 
          Math.pow(z2 - z1, 2)
        );
        
        if (distance < maxDistance) {
          connectionPositions.push(x1, y1, z1, x2, y2, z2);
        }
      }
    }
    
    return new Float32Array(connectionPositions);
  }, [positions]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (ref.current) {
      // Slow rotation for the entire particle system
      ref.current.rotation.x = Math.sin(time * 0.1) * 0.1;
      ref.current.rotation.y = time * 0.05;
      
      // Update individual particle positions for floating effect
      const positions = ref.current.geometry.attributes.position.array;
      
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] += Math.sin(time + positions[i]) * 0.001; // y movement
        positions[i] += Math.cos(time + positions[i + 1]) * 0.0005; // x movement
      }
      
      ref.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Main particle system */}
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#00d4ff"
          size={0.02}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.8}
        />
      </Points>

      {/* Neural network style connections */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={connections}
            count={connections.length / 3}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#00d4ff"
          transparent
          opacity={0.1}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {/* Ambient lighting for the scene */}
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#00d4ff" />
    </group>
        camera={{ position: [0, 0, 20], fov: 75 }}
        gl={{ 
          antialias: true,
          alpha: true,
          powerPreference: "high-performance"
        }}
      >
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={0.5} />
        <ParticleField />
      </Canvas>
    </div>
  );
};

export default ParticleBackground;