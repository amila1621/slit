'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Particles from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import type { Engine } from '@tsparticles/engine';
import { NeuralNetwork3D } from '@/components/effects/NeuralNetwork3D';

interface AnimatedHeroSectionProps {
  language?: any;
}

const ParticlesBackground = ({ isConnecting }: { isConnecting: boolean }) => {

  const particlesConfig = {
    background: {
      color: {
        value: "transparent",
      },
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onClick: {
          enable: true,
          mode: "push",
        },
        onHover: {
          enable: true,
          mode: "repulse",
        },
        resize: {
          enable: true,
        },
      },
      modes: {
        push: {
          quantity: 4,
        },
        repulse: {
          distance: 200,
          duration: 0.4,
        },
      },
    },
    particles: {
      color: {
        value: ["#1E3A8A", "#3B82F6", "#60A5FA", "#93C5FD"],
      },
      links: {
        color: "#1E3A8A",
        distance: 150,
        enable: true,
        opacity: isConnecting ? 0.4 : 0.15,
        width: isConnecting ? 1 : 0.5,
        triangles: {
          enable: isConnecting,
          opacity: 0.1,
        },
      },
      collisions: {
        enable: false,
      },
      move: {
        direction: "none" as const,
        enable: true,
        outModes: {
          default: "bounce" as const,
        },
        random: false,
        speed: isConnecting ? 3 : 1,
        straight: false,
      },
      number: {
        density: {
          enable: true,
          area: 800,
        },
        value: isConnecting ? 60 : 40,
      },
      opacity: {
        value: isConnecting ? 0.4 : 0.2,
        animation: {
          enable: true,
          speed: 1,
          minimumValue: 0.1,
        },
      },
      shape: {
        type: "circle",
      },
      size: {
        value: { min: 1, max: isConnecting ? 4 : 3 },
        animation: {
          enable: isConnecting,
          speed: 2,
          minimumValue: 1,
        },
      },
    },
    detectRetina: true,
  };

  return (
    <div className="absolute inset-0">
      <Particles
        id="tsparticles"
        options={particlesConfig}
        className="absolute inset-0"
      />
      {/* Gradient overlay to maintain readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white/70 to-indigo-50/50 pointer-events-none" />
    </div>
  );
};


const BusinessPersonIllustration = ({ isConnecting }: { isConnecting: boolean }) => {
  return (
    <motion.div
      className="relative"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      {/* Main business person illustration */}
      <div className="relative w-64 h-64 mx-auto">
        {/* Person silhouette with gradient */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center shadow-2xl"
          animate={isConnecting ? {
            boxShadow: [
              "0 25px 50px -12px rgba(59, 130, 246, 0.25)",
              "0 25px 50px -12px rgba(59, 130, 246, 0.5)",
              "0 25px 50px -12px rgba(59, 130, 246, 0.25)",
            ]
          } : {}}
          transition={{
            duration: 2,
            repeat: isConnecting ? Infinity : 0,
            ease: "easeInOut"
          }}
        >
          <svg className="w-32 h-32 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 7.05V8.7L21 9ZM3 7V9L9 8.7V7.05L3 7ZM15 10.55V12H21V10L15 10.55ZM9 10.55L3 10V12H9V10.55ZM11 14V22H13V14H11ZM7.91 16H2L3 18H7.91V16ZM16.09 16V18H21L22 16H16.09Z"/>
          </svg>
        </motion.div>
        
        {/* Pulsing ring around person */}
        <motion.div
          className="absolute inset-0 border-4 border-blue-400 rounded-full"
          animate={{
            scale: isConnecting ? [1, 1.5, 1.2] : [1, 1.2, 1],
            opacity: isConnecting ? [0.3, 0.8, 0.5] : [0.5, 0, 0.5],
          }}
          transition={{
            duration: isConnecting ? 1.5 : 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Enhanced connection nodes around the person */}
        {[...Array(8)].map((_, i) => {
          const angle = (i * 45) * (Math.PI / 180);
          const radius = 140;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          
          return (
            <motion.div
              key={i}
              className="absolute w-3 h-3 bg-orange-500 rounded-full"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: 'translate(-50%, -50%)',
              }}
              animate={isConnecting ? {
                scale: [1, 2, 1.5],
                opacity: [0.6, 1, 0.8],
                boxShadow: [
                  "0 0 0px rgba(249, 115, 22, 0.5)",
                  "0 0 20px rgba(249, 115, 22, 0.8)",
                  "0 0 10px rgba(249, 115, 22, 0.6)",
                ]
              } : {
                scale: [1, 1.5, 1],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: isConnecting ? 1 : 2,
                repeat: Infinity,
                delay: i * 0.125,
                ease: "easeInOut"
              }}
            />
          );
        })}
      </div>
    </motion.div>
  );
};

const ConnectingForm = ({ onClose }: { onClose: () => void }) => {
  return (
    <motion.div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative"
        initial={{ scale: 0, rotateY: 90 }}
        animate={{ scale: 1, rotateY: 0 }}
        exit={{ scale: 0, rotateY: -90 }}
        transition={{ 
          type: "spring", 
          damping: 20, 
          stiffness: 300,
          duration: 0.6 
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Form header */}
        <div className="text-center mb-6">
          <motion.div
            className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
          </motion.div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Let's Connect!</h3>
          <p className="text-gray-600">Start your digital transformation journey</p>
        </div>

        {/* Form */}
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <motion.input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Your full name"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <motion.input
              type="email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="your@email.com"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
            <motion.input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Your company name"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Project Type</label>
            <motion.select
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <option>Digital Foundation</option>
              <option>Digital Growth</option>
              <option>Digital Leadership</option>
              <option>Custom Project</option>
            </motion.select>
          </div>
          
          <motion.button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Start Your Story
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export function AnimatedHeroSection({ }: AnimatedHeroSectionProps) {
  const [showForm, setShowForm] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleConnect = () => {
    setIsConnecting(true);
    
    // Delay form appearance to let network animation play
    setTimeout(() => {
      setShowForm(true);
    }, 1500);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    // Reset network animation after form closes
    setTimeout(() => {
      setIsConnecting(false);
    }, 300);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Particles Background */}
      <div className={`transition-all duration-1000 ${isConnecting ? 'blur-sm opacity-30' : ''}`}>
        <ParticlesBackground isConnecting={isConnecting} />
      </div>
      
      {/* 3D Neural Network Overlay - Only show when connecting */}
      <AnimatePresence>
        {isConnecting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0 z-20"
          >
            <NeuralNetwork3D isConnecting={isConnecting} />
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Main Content */}
      <div className="relative z-30 text-center px-4 max-w-4xl mx-auto" ref={containerRef}>
        {/* Animated Title */}
        <motion.h1
          className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          We build more than websites
          <br />
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            we build connections
          </span>
        </motion.h1>
        
        {/* Animated Subtitle */}
        <motion.p
          className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          The Finnish digital agency where software engineering meets storytelling
        </motion.p>

        {/* Business Person Illustration */}
        <div className="mb-12 relative">
          <BusinessPersonIllustration isConnecting={isConnecting} />
        </div>

        {/* Connect Button */}
        <motion.button
          className="group relative bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 px-12 rounded-full text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 disabled:opacity-50"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          onClick={handleConnect}
          disabled={isConnecting}
          whileHover={!isConnecting ? { 
            scale: 1.05,
            boxShadow: "0 20px 40px rgba(59, 130, 246, 0.4)"
          } : {}}
          whileTap={!isConnecting ? { scale: 0.95 } : {}}
        >
          <span className="relative z-10 flex items-center space-x-2">
            <span>{isConnecting ? 'Connecting...' : 'Connect'}</span>
            <motion.svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              animate={isConnecting ? { 
                rotate: 360 
              } : { 
                x: [0, 5, 0] 
              }}
              transition={isConnecting ? {
                duration: 1,
                repeat: Infinity,
                ease: "linear"
              } : {
                duration: 2, 
                repeat: Infinity, 
                ease: "easeInOut"
              }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </motion.svg>
          </span>
          
          {/* Enhanced button ripple effect */}
          <motion.div
            className="absolute inset-0 bg-white rounded-full opacity-20"
            animate={{
              scale: isConnecting ? [1, 1.5, 1] : [0, 2],
              opacity: isConnecting ? [0.3, 0.1, 0.3] : [0.2, 0],
            }}
            transition={{
              duration: isConnecting ? 1 : 2,
              repeat: Infinity,
              ease: "easeOut"
            }}
          />
        </motion.button>
      </div>

      {/* Connecting Form Modal */}
      <AnimatePresence>
        {showForm && (
          <ConnectingForm onClose={handleCloseForm} />
        )}
      </AnimatePresence>
    </section>
  );
}