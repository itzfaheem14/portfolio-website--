import React from 'react';
import { Play, Film, Instagram, ExternalLink } from 'lucide-react';

const Cinematography = () => {
  const reels = [
    {
      id: "DNKsEE-vARi",
      url: "https://www.instagram.com/reel/DNKsEE-vARi/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      embedUrl: "https://www.instagram.com/p/DNKsEE-vARi/embed",
      title: "Creative Cinematography Reel",
      description: "Professional cinematography showcase featuring dynamic shots and creative storytelling techniques."
    },
    {
      id: "DM5o6t6PLNq",
      url: "https://www.instagram.com/reel/DM5o6t6PLNq/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      embedUrl: "https://www.instagram.com/p/DM5o6t6PLNq/embed",
      title: "Visual Storytelling",
      description: "Capturing moments through the lens with artistic vision and technical precision."
    }
  ];

  return (
    <section id="cinematography" className="py-20 px-6 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 right-20 w-64 h-64 border border-pink-400/20 rounded-full animate-spin-slow" />
        <div className="absolute bottom-20 left-10 w-48 h-48 border border-purple-400/20 rotate-45 animate-bounce" />
        <div className="absolute top-1/2 right-10 w-40 h-40 bg-gradient-to-r from-pink-400/10 to-purple-400/10 blur-2xl animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="relative inline-block">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">Cinematography</span> Works
            </h2>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-pink-400 to-purple-500 animate-pulse" />
            <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-32 h-0.5 bg-gradient-to-r from-pink-400/50 to-purple-500/50 blur-sm" />
          </div>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg mt-6">
            Explore my creative journey through visual storytelling and cinematic artistry.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {reels.map((reel, index) => (
            <div key={reel.id} className="group relative">
              {/* Holographic background effect */}
              <div className="absolute -inset-2 bg-gradient-to-r from-pink-400/20 via-purple-400/20 to-blue-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-2xl" />
              
              <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl overflow-hidden backdrop-blur-sm border border-gray-700/50 group-hover:border-pink-400/50 transition-all duration-300 hover:transform hover:scale-105">
                
                {/* Instagram Embed */}
                <div className="relative aspect-[9/16] max-h-[600px] overflow-hidden">
                  <iframe
                    src={reel.embedUrl}
                    className="w-full h-full border-0"
                    allow="encrypted-media"
                    title={reel.title}
                  />
                  
                  {/* Overlay with play button - only visible on hover */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex items-center space-x-2 text-white">
                      <Play size={24} className="animate-pulse" />
                      <span className="text-sm font-semibold">View on Instagram</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <Film className="text-pink-400" size={20} />
                    <h3 className="text-xl font-bold text-white group-hover:text-pink-400 transition-colors">
                      {reel.title}
                    </h3>
                  </div>
                  <p className="text-gray-300 mb-4 text-sm leading-relaxed">{reel.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-pink-400">
                      <Instagram size={16} />
                      <span className="text-xs font-semibold">Instagram Reel</span>
                    </div>
                    
                    <a 
                      href={reel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 px-3 py-1 bg-pink-500/20 text-pink-400 rounded-full text-xs font-semibold hover:bg-pink-500/30 transition-colors border border-pink-400/30 group/link"
                    >
                      <span>View Original</span>
                      <ExternalLink size={12} className="group-hover/link:rotate-45 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <div className="relative inline-block">
            <div className="absolute -inset-4 bg-gradient-to-r from-pink-400/20 to-purple-400/20 blur-xl animate-pulse" />
            <a 
              href="https://www.instagram.com/_syyedfaheem"
              target="_blank"
              rel="noopener noreferrer"
              className="relative px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg font-semibold hover:from-pink-400 hover:to-purple-500 transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2"
            >
              <Instagram size={20} />
              <span>Follow for More Cinematography</span>
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cinematography;