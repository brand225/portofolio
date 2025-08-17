import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import Navigation from './components/Navigation/Navigation';
import ParticleBackground from './components/3D/ParticleBackground';
import LoadingScreen from './components/UI/LoadingScreen';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Blog from './pages/Blog';
import Contact from './pages/Contact';

import './styles/App.css';

function App() {
  return (
    <div className="App">
      <Router>
        {/* 3D Background Canvas - Fixed position */}
        <div className="fixed inset-0 -z-10">
          <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
            <Suspense fallback={null}>
              <ParticleBackground />
            </Suspense>
          </Canvas>
        </div>

        {/* Navigation */}
        <Navigation />

        {/* Main Content */}
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={
              <Suspense fallback={<LoadingScreen />}>
                <Home />
              </Suspense>
            } />
            <Route path="/about" element={
              <Suspense fallback={<LoadingScreen />}>
                <About />
              </Suspense>
            } />
            <Route path="/skills" element={
              <Suspense fallback={<LoadingScreen />}>
                <Skills />
              </Suspense>
            } />
            <Route path="/projects" element={
              <Suspense fallback={<LoadingScreen />}>
                <Projects />
              </Suspense>
            } />
            <Route path="/blog" element={
              <Suspense fallback={<LoadingScreen />}>
                <Blog />
              </Suspense>
            } />
            <Route path="/contact" element={
              <Suspense fallback={<LoadingScreen />}>
                <Contact />
              </Suspense>
            } />
          </Routes>
        </main>
      </Router>
    </div>
  );
}

export default App;