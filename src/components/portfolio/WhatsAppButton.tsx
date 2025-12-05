import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
  const phoneNumber = '+91XXXXXXXXXX';
  const message = encodeURIComponent('Hi Faheem! I visited your portfolio and would like to discuss a project.');
  const whatsappUrl = `https://wa.me/${phoneNumber.replace(/\+/g, '')}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed top-20 right-6 z-50 group"
      aria-label="Contact via WhatsApp"
    >
      <div className="relative">
        {/* Glow effect */}
        <div className="absolute -inset-2 bg-green-500/30 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Button */}
        <div className="relative flex items-center justify-center w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-full shadow-lg hover:shadow-green-500/50 transition-all duration-300 transform hover:scale-110">
          <MessageCircle className="text-white" size={28} />
        </div>
        
        {/* Tooltip */}
        <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-2 bg-gray-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
          Chat on WhatsApp
          <div className="absolute left-full top-1/2 -translate-y-1/2 border-8 border-transparent border-l-gray-800" />
        </div>
      </div>
      
      {/* Pulse animation */}
      <span className="absolute top-0 right-0 w-3 h-3 bg-green-400 rounded-full animate-ping" />
      <span className="absolute top-0 right-0 w-3 h-3 bg-green-400 rounded-full" />
    </a>
  );
};

export default WhatsAppButton;
