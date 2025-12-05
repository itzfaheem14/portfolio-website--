
import React, { useState } from 'react';
import { Mail, Linkedin, Github, Send, MessageSquare, Zap, Star, Instagram, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: {
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        },
      });

      if (error) throw error;

      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon!",
      });

      setFormData({ name: '', email: '', message: '' });
    } catch (error: any) {
      console.error('Error sending message:', error);
      toast({
        title: "Failed to send message",
        description: "Please try again or contact me directly via WhatsApp.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 px-6 bg-black/30 relative overflow-hidden">
      {/* AI Background Effects */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-72 h-72 border border-cyan-400/20 rounded-full animate-spin-slow" />
        <div className="absolute bottom-10 left-10 w-48 h-48 border border-purple-400/20 rotate-45 animate-bounce" />
        <svg className="absolute inset-0 w-full h-full">
          {Array.from({ length: 12 }).map((_, i) => (
            <circle
              key={i}
              cx={`${Math.random() * 100}%`}
              cy={`${Math.random() * 100}%`}
              r="2"
              fill="url(#neural-gradient)"
              className="animate-pulse"
              style={{
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="relative inline-block">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let's <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Connect</span>
            </h2>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 animate-pulse" />
            <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-32 h-0.5 bg-gradient-to-r from-cyan-400/50 to-blue-500/50 blur-sm" />
          </div>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg mt-6">
            I'm always open to discussing new opportunities, creative ideas, or potential collaborations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-400/10 to-purple-400/10 blur-xl animate-pulse" />
              <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-8 rounded-2xl backdrop-blur-sm border border-gray-700/50">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                  <MessageSquare className="mr-3 text-cyan-400" size={28} />
                  Get In Touch
                  <Star className="ml-2 text-yellow-400" size={20} />
                </h3>
                <p className="text-gray-300 mb-8 leading-relaxed">
                  Whether you have a project in mind, want to collaborate, or just want to say hello, I'd love to hear from you. Let's create something amazing together!
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {/* LinkedIn */}
              <div className="group relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-400/20 to-blue-600/20 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                <a 
                  href="https://www.linkedin.com/in/faheem-ahamad/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="relative flex items-center space-x-4 p-6 bg-gradient-to-r from-blue-600/20 to-blue-700/20 rounded-xl border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300"
                >
                  <div className="p-3 bg-blue-500/20 rounded-lg group-hover:bg-blue-500/30 transition-colors border border-blue-400/30">
                    <Linkedin className="text-blue-400" size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-semibold mb-1">LinkedIn</h4>
                    <p className="text-gray-400 text-sm">Connect with me professionally</p>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Zap className="text-yellow-400" size={20} />
                  </div>
                </a>
              </div>

              {/* Email */}
              <div className="group relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-gray-600/20 to-gray-700/20 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                <div className="relative flex items-center space-x-4 p-6 bg-gradient-to-r from-gray-700/20 to-gray-800/20 rounded-xl border border-gray-600/30 hover:border-gray-500/50 transition-all duration-300">
                  <div className="p-3 bg-gray-600/20 rounded-lg group-hover:bg-gray-600/30 transition-colors border border-gray-500/30">
                    <Mail className="text-gray-400" size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-semibold mb-1">Email</h4>
                    <p className="text-gray-400 text-sm">faheem.ahamad@example.com</p>
                  </div>
                </div>
              </div>

              {/* Instagram */}
              <div className="group relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-pink-600/20 to-purple-600/20 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                <a 
                  href="https://www.instagram.com/_syyedfaheem?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="relative flex items-center space-x-4 p-6 bg-gradient-to-r from-pink-600/20 to-purple-600/20 rounded-xl border border-pink-500/30 hover:border-pink-400/50 transition-all duration-300"
                >
                  <div className="p-3 bg-pink-500/20 rounded-lg group-hover:bg-pink-500/30 transition-colors border border-pink-400/30">
                    <Instagram className="text-pink-400" size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-semibold mb-1">Instagram</h4>
                    <p className="text-gray-400 text-sm">Follow my cinematography journey</p>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Zap className="text-yellow-400" size={20} />
                  </div>
                </a>
              </div>

              {/* GitHub */}
              <div className="group relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-purple-600/20 to-purple-700/20 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                <div className="relative flex items-center space-x-4 p-6 bg-gradient-to-r from-purple-700/20 to-purple-800/20 rounded-xl border border-purple-600/30 hover:border-purple-500/50 transition-all duration-300">
                  <div className="p-3 bg-purple-600/20 rounded-lg group-hover:bg-purple-600/30 transition-colors border border-purple-500/30">
                    <Github className="text-purple-400" size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-semibold mb-1">GitHub</h4>
                    <p className="text-gray-400 text-sm">Check out my repositories</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-400/10 to-blue-400/10 blur-xl animate-pulse" />
            <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-8 rounded-2xl backdrop-blur-sm border border-gray-700/50">
              <div className="flex items-center mb-6">
                <Send className="text-cyan-400 mr-3" size={24} />
                <h3 className="text-xl font-bold text-white">Send Message</h3>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="relative group">
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none transition-all text-white placeholder-gray-400"
                    placeholder="Enter your name"
                    required
                  />
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-400/10 to-blue-400/10 opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none" />
                </div>

                <div className="relative group">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none transition-all text-white placeholder-gray-400"
                    placeholder="Enter your email"
                    required
                  />
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-400/10 to-blue-400/10 opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none" />
                </div>

                <div className="relative group">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none transition-all text-white placeholder-gray-400 resize-none"
                    placeholder="Tell me about your project or just say hello!"
                    required
                  ></textarea>
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-400/10 to-blue-400/10 opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none" />
                </div>

                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition-opacity" />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="relative w-full flex items-center justify-center space-x-2 py-4 px-6 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={20} className="animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        <span>Send Message</span>
                        <Zap size={16} className="opacity-75" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
