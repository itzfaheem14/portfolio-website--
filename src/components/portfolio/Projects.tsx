
import React from 'react';
import { ExternalLink, Github, Sparkles, Zap, Eye } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Portfolio Website",
      description: "A responsive personal portfolio built with HTML and CSS, showcasing clean design principles and modern web development practices.",
      tech: ["HTML", "CSS", "JavaScript"],
      status: "Completed",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
      featured: true
    },
    {
      title: "Landing Page",
      description: "Professional landing page created as part of internship tasks, focusing on user experience and responsive design.",
      tech: ["HTML", "CSS", "Responsive Design"],
      status: "Completed",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&h=300&fit=crop",
      featured: false
    },
    {
      title: "Slytherbot",
      description: "Smart surveillance bot developed during Lakecity Hackathon with advanced monitoring and alert capabilities.",
      tech: ["IoT", "Python", "Machine Learning"],
      status: "Completed",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&h=300&fit=crop",
      featured: true
    },
    {
      title: "Carousel UI Component",
      description: "Interactive carousel component built with pure JavaScript, demonstrating advanced DOM manipulation skills.",
      tech: ["JavaScript", "CSS", "HTML"],
      status: "Completed",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=500&h=300&fit=crop",
      featured: false
    },
    {
      title: "Parallax Website",
      description: "Scroll-effect based website with unlockable content, featuring smooth animations and modern design patterns.",
      tech: ["JavaScript", "CSS", "Scroll Animations"],
      status: "In Progress",
      image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500&h=300&fit=crop",
      featured: true
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 relative overflow-hidden">
      {/* AI Background Effects */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-56 h-56 border border-purple-400/20 rounded-full animate-spin-slow" />
        <div className="absolute bottom-10 right-10 w-40 h-40 border border-cyan-400/20 rotate-45 animate-bounce" />
        <div className="absolute top-1/2 left-10 w-32 h-32 bg-gradient-to-r from-cyan-400/10 to-purple-400/10 blur-2xl animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="relative inline-block">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Featured <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Projects</span>
            </h2>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 animate-pulse" />
            <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-32 h-0.5 bg-gradient-to-r from-cyan-400/50 to-blue-500/50 blur-sm" />
          </div>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg mt-6">
            A collection of projects showcasing my skills in frontend development, creative problem-solving, and innovative thinking.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className={`group relative ${project.featured ? 'lg:col-span-1' : ''}`}>
              {/* Holographic background effect */}
              <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400/20 via-purple-400/20 to-blue-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-2xl" />
              
              <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl overflow-hidden backdrop-blur-sm border border-gray-700/50 group-hover:border-cyan-400/50 transition-all duration-300 hover:transform hover:scale-105">
                {/* Featured badge */}
                {project.featured && (
                  <div className="absolute top-4 left-4 z-20">
                    <div className="flex items-center space-x-1 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full text-black text-xs font-bold">
                      <Sparkles size={12} />
                      <span>Featured</span>
                    </div>
                  </div>
                )}
                
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  
                  {/* Status badge */}
                  <div className="absolute top-4 right-4">
                    <span className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold ${
                      project.status === 'Completed' 
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                        : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                    }`}>
                      {project.status === 'Completed' ? <Eye size={12} /> : <Zap size={12} />}
                      <span>{project.status}</span>
                    </span>
                  </div>
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-cyan-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 mb-4 text-sm leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, techIndex) => (
                      <span key={techIndex} className="px-3 py-1 bg-cyan-400/20 text-cyan-400 text-xs rounded-full border border-cyan-400/30 hover:bg-cyan-400/30 transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex space-x-3">
                    <button className="flex-1 flex items-center justify-center space-x-2 py-3 px-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 rounded-lg hover:from-cyan-500/30 hover:to-blue-500/30 transition-all duration-300 border border-cyan-500/30 group/btn">
                      <ExternalLink size={16} className="group-hover/btn:rotate-45 transition-transform" />
                      <span className="text-sm font-semibold">Live Demo</span>
                    </button>
                    <button className="flex items-center justify-center py-3 px-4 bg-gray-700/50 text-gray-300 rounded-lg hover:bg-gray-600/50 hover:text-white transition-all duration-300 border border-gray-600/30 group/btn">
                      <Github size={16} className="group-hover/btn:scale-110 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <div className="relative inline-block">
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-400/20 to-purple-400/20 blur-xl animate-pulse" />
            <button className="relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 transform hover:scale-105">
              <span className="flex items-center space-x-2">
                <Github size={20} />
                <span>View All Projects on GitHub</span>
                <ExternalLink size={16} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
