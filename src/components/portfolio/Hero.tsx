
import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* AI Neural Network Background */}
      <div className="absolute inset-0">
        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="grid grid-cols-20 grid-rows-20 h-full w-full">
            {Array.from({ length: 400 }).map((_, i) => (
              <div
                key={i}
                className="border border-cyan-400/10 animate-pulse"
                style={{
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${2 + Math.random() * 3}s`
                }}
              />
            ))}
          </div>
        </div>
        
        {/* Floating AI Particles */}
        <div className="absolute inset-0">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-60 animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${1 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
        
        {/* Geometric AI Shapes */}
        <div className="absolute top-20 left-10 w-32 h-32 border border-cyan-400/30 rotate-45 animate-spin-slow opacity-40" />
        <div className="absolute bottom-20 right-10 w-24 h-24 border-2 border-purple-400/30 rotate-12 animate-bounce opacity-50" />
        <div className="absolute top-1/2 left-20 w-16 h-16 bg-gradient-to-r from-cyan-400/20 to-purple-400/20 rotate-45 animate-ping" />
        
        {/* Neural Network Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          <defs>
            <linearGradient id="neural-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00f5ff" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          {Array.from({ length: 15 }).map((_, i) => (
            <line
              key={i}
              x1={`${Math.random() * 100}%`}
              y1={`${Math.random() * 100}%`}
              x2={`${Math.random() * 100}%`}
              y2={`${Math.random() * 100}%`}
              stroke="url(#neural-gradient)"
              strokeWidth="1"
              className="animate-pulse"
              style={{
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </svg>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8 animate-fade-in">
          <div className="space-y-4">
            {/* AI-Inspired Glitch Effect on Name */}
            <div className="relative">
              <h1 className="text-5xl md:text-7xl font-bold relative">
                <span className="relative z-10">
                  Faheem <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent animate-pulse">Ahamad</span>
                </span>
                {/* Glitch effect layers */}
                <span className="absolute top-0 left-0 text-5xl md:text-7xl font-bold text-cyan-400/30 animate-pulse" style={{ animationDelay: '0.1s' }}>
                  Faheem Ahamad
                </span>
                <span className="absolute top-0 left-0 text-5xl md:text-7xl font-bold text-purple-400/20 animate-pulse" style={{ animationDelay: '0.2s' }}>
                  Faheem Ahamad
                </span>
              </h1>
            </div>
            
            {/* Typewriter Effect for Title */}
            <div className="text-2xl md:text-3xl text-gray-300 font-light">
              <div className="overflow-hidden border-r-2 border-cyan-400 animate-pulse">
                <span className="inline-block animate-fade-in">Frontend Developer &</span>
              </div>
            </div>
            <div className="text-2xl md:text-3xl bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent font-light">
              <span className="inline-block animate-fade-in" style={{ animationDelay: '0.5s' }}>Cinematographer</span>
            </div>
          </div>
          
          {/* AI-Enhanced Description */}
          <div className="relative">
            <p className="text-xl text-gray-400 max-w-2xl leading-relaxed animate-fade-in" style={{ animationDelay: '1s' }}>
              Passionate about crafting modern web experiences and constantly exploring new technologies to build better, more interactive solutions.
            </p>
            {/* Holographic border effect */}
            <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400/10 to-purple-400/10 blur-sm animate-pulse opacity-50" />
          </div>
          
          <div className="flex space-x-4 animate-fade-in" style={{ animationDelay: '1.5s' }}>
            <button 
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 transform hover:scale-105 relative overflow-hidden group"
            >
              <span className="relative z-10">View My Work</span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300" />
            </button>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 border border-cyan-400 text-cyan-400 rounded-lg font-semibold hover:bg-cyan-400 hover:text-black transition-all duration-300 relative overflow-hidden group"
            >
              <span className="relative z-10">Get In Touch</span>
              <div className="absolute inset-0 bg-cyan-400/10 scale-0 group-hover:scale-100 transition-transform duration-300 origin-center" />
            </button>
          </div>
        </div>
        
        {/* AI-Enhanced Avatar Section */}
        <div className="relative flex justify-center">
          <div className="relative">
            {/* Rotating AI Rings */}
            <div className="absolute -inset-8 rounded-full border border-cyan-400/30 animate-spin opacity-60" style={{ animationDuration: '20s' }} />
            <div className="absolute -inset-12 rounded-full border border-purple-400/20 animate-spin opacity-40" style={{ animationDuration: '30s', animationDirection: 'reverse' }} />
            <div className="absolute -inset-16 rounded-full border border-blue-400/10 animate-spin opacity-30" style={{ animationDuration: '40s' }} />
            
            {/* Central Avatar with AI Glow */}
            <div className="w-80 h-80 rounded-full bg-gradient-to-br from-cyan-400/20 to-purple-600/20 flex items-center justify-center relative">
              <div className="w-72 h-72 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative overflow-hidden">
                <img 
                  src="/lovable-uploads/8bcce9bc-0a4a-4c66-a3bc-f7de40386b4c.png" 
                  alt="Faheem Ahamad - Frontend Developer" 
                  className="w-full h-full object-cover rounded-full relative z-10"
                />
                {/* Scanning line effect */}
                <div className="absolute top-0 left-0 w-full h-1 bg-cyan-400 animate-pulse opacity-60" style={{ animationDuration: '2s' }} />
                <div className="absolute bottom-0 left-0 w-full h-1 bg-purple-400 animate-pulse opacity-60" style={{ animationDuration: '2s', animationDelay: '1s' }} />
                {/* AI overlay effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 to-purple-400/10 rounded-full animate-pulse" style={{ animationDuration: '3s' }} />
              </div>
              
              {/* Orbiting AI Elements */}
              <div className="absolute top-4 right-4 w-4 h-4 bg-cyan-400 rounded-full animate-ping" />
              <div className="absolute bottom-4 left-4 w-3 h-3 bg-purple-400 rounded-full animate-bounce" />
              <div className="absolute top-1/2 left-2 w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
            </div>
            
            {/* Holographic Base Effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full opacity-20 blur-xl animate-pulse" />
            <div className="absolute -inset-8 bg-gradient-to-r from-purple-400 to-cyan-600 rounded-full opacity-10 blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
          </div>
        </div>
      </div>
      
      {/* Enhanced Scroll Indicator */}
      <button 
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-cyan-400 hover:text-white transition-colors group"
      >
        <div className="flex flex-col items-center space-y-2">
          <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2 animate-bounce" />
          </div>
          <ChevronDown size={24} className="animate-bounce group-hover:animate-pulse" />
        </div>
      </button>
    </section>
  );
};

export default Hero;
