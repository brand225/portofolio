import React, { useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Text, Box, OrbitControls, Float } from '@react-three/drei';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Calendar, 
  Clock, 
  Tag, 
  ChevronRight,
  BookOpen,
  Star
} from 'lucide-react';
import { blogPosts } from '../data/mockData';

gsap.registerPlugin(ScrollTrigger);

// 3D Book Component
const FloatingBook = ({ position }) => {
  const bookRef = useRef();
  
  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
      <group position={position}>
        <Box ref={bookRef} args={[0.8, 1, 0.1]}>
          <meshStandardMaterial 
            color="#00d4ff"
            transparent
            opacity={0.8}
            emissive="#001a33"
          />
        </Box>
        
        <Text
          position={[0, 0, 0.06]}
          fontSize={0.1}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          BLOG
        </Text>
      </group>
    </Float>
  );
};

// 3D Scene for Blog
const BlogScene = () => {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#00d4ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#8b5cf6" />
      
      <FloatingBook position={[0, 0, 0]} />
      <FloatingBook position={[3, 1, -2]} />
      <FloatingBook position={[-3, -1, -1]} />
      
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
    </>
  );
};

// Blog Post Card Component
const BlogCard = ({ post, index }) => {
  const cardRef = useRef();

  useEffect(() => {
    gsap.fromTo(cardRef.current,
      { opacity: 0, y: 50, rotationY: -15 },
      {
        opacity: 1,
        y: 0,
        rotationY: 0,
        duration: 0.8,
        ease: 'power2.out',
        delay: index * 0.2,
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, [index]);

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
  };

  return (
    <article 
      ref={cardRef}
      className="glass-card group cursor-pointer transform transition-all duration-500 hover:scale-105 perspective-1000"
    >
      
      {/* Featured Badge */}
      {post.featured && (
        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-black px-3 py-1 rounded-full text-xs font-bold z-10">
          <Star size={12} className="inline mr-1" />
          Featured
        </div>
      )}

      {/* Article Image */}
      <div className="relative overflow-hidden rounded-lg mb-4">
        <img 
          src={post.image} 
          alt={post.title}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            e.target.src = "data:image/svg+xml,%3Csvg width='400' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='100%25' height='100%25' fill='%23000'/%3E%3Ctext x='50%25' y='50%25' fill='%2300d4ff' text-anchor='middle' dy='.3em' font-family='Arial'%3E" + post.title + "%3C/text%3E%3C/svg%3E";
          }}
        />
        
        {/* Overlay Effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Read Time Badge */}
        <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded text-xs flex items-center">
          <Clock size={12} className="mr-1" />
          {post.readTime}
        </div>
      </div>

      {/* Article Content */}
      <div className="space-y-4">
        
        {/* Meta Info */}
        <div className="flex items-center justify-between text-sm text-white/60">
          <div className="flex items-center">
            <Calendar size={14} className="mr-1" />
            {formatDate(post.publishDate)}
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300 leading-tight">
          {post.title}
        </h2>

        {/* Excerpt */}
        <p className="text-white/70 leading-relaxed line-clamp-3">
          {post.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-2 py-1 bg-white/10 text-white/80 rounded-full text-xs font-medium"
            >
              <Tag size={10} className="mr-1" />
              {tag}
            </span>
          ))}
        </div>

        {/* Read More Button */}
        <div className="pt-4 border-t border-white/10">
          <button className="flex items-center text-cyan-400 font-medium hover:text-white transition-colors duration-300 group">
            <BookOpen size={16} className="mr-2" />
            Lire l'article
            <ChevronRight size={16} className="ml-1 transform group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </article>
  );
};

const Blog = () => {
  const [selectedTag, setSelectedTag] = useState('all');
  const heroRef = useRef();
  const articlesRef = useRef();

  // Get all unique tags
  const allTags = ['all', ...new Set(blogPosts.flatMap(post => post.tags))];
  
  // Filter posts by selected tag
  const filteredPosts = selectedTag === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.tags.includes(selectedTag));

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
  }, []);

  return (
    <div className="min-h-screen pt-20">
      
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div ref={heroRef} className="text-center mb-16">
            <h1 className="text-display text-white mb-6">
              Blog <span className="neon-text">Technique</span>
            </h1>
            <p className="text-subheading text-white/70 max-w-3xl mx-auto">
              Articles et réflexions sur l'intelligence artificielle, le développement et l'innovation technologique
            </p>
          </div>
        </div>
      </section>

      {/* 3D Blog Scene */}
      <section className="py-20 bg-gradient-to-b from-transparent to-black/30">
        <div className="container mx-auto px-4">
          <h2 className="text-heading text-white text-center mb-12">
            Exploration <span className="purple-glow-text">Interactive</span>
          </h2>
          
          <div className="h-[400px] rounded-lg overflow-hidden glass-card mb-8">
            <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
              <BlogScene />
            </Canvas>
          </div>
          
          <p className="text-center text-white/60 text-sm">
            Découvrez mon univers de connaissances techniques en 3D
          </p>
        </div>
      </section>

      {/* Filter Tags */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedTag === tag
                    ? 'bg-cyan-400 text-black'
                    : 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white'
                }`}
              >
                {tag === 'all' ? 'Tous les articles' : tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <div ref={articlesRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {filteredPosts.map((post, index) => (
              <BlogCard
                key={post.id}
                post={post}
                index={index}
              />
            ))}
          </div>

          {/* Empty State */}
          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <div className="glass-card max-w-md mx-auto">
                <BookOpen size={48} className="mx-auto text-white/40 mb-4" />
                <h3 className="text-xl text-white/80 mb-2">Aucun article trouvé</h3>
                <p className="text-white/60">
                  Aucun article ne correspond à ce tag. Essayez un autre filtre.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-20 bg-gradient-to-t from-black/50 to-transparent">
        <div className="container mx-auto px-4 text-center">
          <div className="glass-card max-w-2xl mx-auto">
            <h2 className="text-heading text-white mb-4">
              Restez <span className="neon-text">informé</span>
            </h2>
            <p className="text-white/70 mb-8">
              Recevez les derniers articles directement dans votre boîte mail
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="votre@email.com"
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition-colors"
              />
              <button className="btn-primary whitespace-nowrap">
                S'abonner
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;