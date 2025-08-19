import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Float } from '@react-three/drei';
import { gsap } from 'gsap';

// Scène 3D douce et immersive (particules et sphères lumineuses)
const ImmersiveScene = () => {
	const groupRef = useRef();

	useFrame((state) => {
		if (groupRef.current) {
			const t = state.clock.getElapsedTime();
			groupRef.current.rotation.y = t * 0.05;
			groupRef.current.rotation.x = Math.sin(t * 0.1) * 0.05;
		}
	});

	return (
		<group ref={groupRef}>
			{[...Array(30)].map((_, i) => (
				<Float key={i} speed={0.6} rotationIntensity={0.2} floatIntensity={0.2}>
					<Sphere
						args={[0.06 + Math.random() * 0.08, 16, 16]}
						position={[
							(Math.random() - 0.5) * 8,
							(Math.random() - 0.5) * 5,
							(Math.random() - 0.5) * 6
						]}
					>
						<meshStandardMaterial
							color={i % 3 === 0 ? '#60a5fa' : i % 3 === 1 ? '#3b82f6' : '#93c5fd'}
							emissive={i % 3 === 0 ? '#1e3a8a' : '#1e40af'}
							emissiveIntensity={0.4}
							transparent
							opacity={0.8}
						/>
					</Sphere>
				</Float>
			))}

			{/* Halo central très doux */}
			<Sphere args={[0.5, 32, 32]} position={[0, 0, -2]}>
				<meshStandardMaterial color="#1e3a8a" emissive="#1e40af" emissiveIntensity={0.6} opacity={0.3} transparent />
			</Sphere>
		</group>
	);
};

// Progression circulaire élégante
const CircularProgress = ({ progress }) => {
	const radius = 64;
	const circumference = 2 * Math.PI * radius;
	const dashOffset = circumference - (progress / 100) * circumference;

	return (
		<svg width="180" height="180" viewBox="0 0 180 180" className="drop-shadow-xl">
			<defs>
				<linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
					<stop offset="0%" stopColor="#60a5fa" />
					<stop offset="100%" stopColor="#3b82f6" />
				</linearGradient>
			</defs>
			<circle cx="90" cy="90" r={radius} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="8" />
			<circle
				cx="90"
				cy="90"
				r={radius}
				fill="none"
				stroke="url(#grad)"
				strokeWidth="8"
				strokeLinecap="round"
				strokeDasharray={circumference}
				strokeDashoffset={dashOffset}
				style={{ transition: 'stroke-dashoffset 0.6s ease' }}
			/>
			<text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" fill="#e5f0ff" fontSize="16" fontWeight="600">
				{Math.round(progress)}%
			</text>
		</svg>
	);
};

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

const Loader3D = ({ onComplete }) => {
	const [progress, setProgress] = useState(0);
	const [visible, setVisible] = useState(true);
	const containerRef = useRef(null);
	const contentRef = useRef(null);

	useEffect(() => {
		// Entrée douce
		gsap.fromTo(
			containerRef.current,
			{ opacity: 0 },
			{ opacity: 1, duration: 1.2, ease: 'power2.out' }
		);
		gsap.fromTo(
			contentRef.current,
			{ y: 20, opacity: 0 },
			{ y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.2 }
		);

		// Progression contrôlée par le temps (3 à 4 secondes max)
		const durationMs = 3000 + Math.random() * 800; // 3.0s à 3.8s
		const start = performance.now();
		let rafId;
		const tick = (now) => {
			const t = Math.min(1, (now - start) / durationMs);
			setProgress(easeOutCubic(t) * 100);
			if (t < 1) {
				rafId = requestAnimationFrame(tick);
			}
		};
		rafId = requestAnimationFrame(tick);

		return () => cancelAnimationFrame(rafId);
	}, []);

	useEffect(() => {
		if (progress >= 100) {
			// Sortie très douce puis fin
			gsap.to(contentRef.current, { y: -10, opacity: 0, duration: 0.8, ease: 'power2.in' });
			gsap.to(containerRef.current, {
				opacity: 0,
				duration: 1.0,
				ease: 'power2.inOut',
				delay: 0.15,
				onComplete: () => {
					setVisible(false);
					onComplete && onComplete();
				}
			});
		}
	}, [progress, onComplete]);

	if (!visible) return null;

	return (
		<div
			ref={containerRef}
			className="fixed inset-0 z-50 flex items-center justify-center"
			style={{
				background:
					'radial-gradient(circle at 20% 30%, rgba(59,130,246,0.25) 0%, transparent 45%), radial-gradient(circle at 80% 70%, rgba(96,165,250,0.18) 0%, transparent 45%), linear-gradient(135deg, #0b1220 0%, #0f172a 50%, #0b1220 100%)'
			}}
		>
			{/* Overlays futuristes */}
			<div className="absolute inset-0 overflow-hidden pointer-events-none">
				<div className="aurora-blob" style={{ left: '-10%', top: '10%' }} />
				<div className="aurora-blob" style={{ right: '-15%', bottom: '-10%' }} />
				<div className="aurora-blob" style={{ left: '30%', bottom: '-20%' }} />
				<div className="scanlines" />
				<div className="grid-glow" />
			</div>

			{/* Scène 3D subtile */}
			<div className="absolute inset-0 -z-10 opacity-70">
				<Canvas camera={{ position: [0, 0, 6], fov: 70 }}>
					<ambientLight intensity={0.45} />
					<pointLight position={[5, 5, 5]} intensity={0.7} color="#60a5fa" />
					<ImmersiveScene />
				</Canvas>
			</div>

			{/* Contenu principal */}
			<div ref={contentRef} className="relative z-10 flex flex-col items-center gap-8 text-center">
				<div className="space-y-3">
					<h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
						Bienvenue dans mon <span className="neon-text">portfolio</span>
					</h1>
					<p className="text-white/70 max-w-xl mx-auto">
						Préparation de l'expérience immersive. Merci de patienter quelques instants.
					</p>
				</div>

				<CircularProgress progress={progress} />

				<p className="text-sm text-white/60">Chargement des ressources…</p>
			</div>
		</div>
	);
};

export default Loader3D;