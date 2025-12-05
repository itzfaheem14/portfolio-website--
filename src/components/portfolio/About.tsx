
import React from 'react';
import { Code, Palette, Video, Brain } from 'lucide-react';

const About = () => {
  const skills = [
    { name: 'HTML', level: 90, category: 'frontend' },
    { name: 'CSS', level: 85, category: 'frontend' },
    { name: 'JavaScript', level: 80, category: 'frontend' },
    { name: 'Java', level: 75, category: 'backend' },
    { name: 'Figma', level: 85, category: 'design' },
    { name: 'Canva', level: 90, category: 'design' },
    { name: 'CapCut', level: 80, category: 'video' },
    { name: 'Premiere Pro', level: 75, category: 'video' },
    { name: 'VN Editor', level: 85, category: 'video' }
  ];

  const skillCategories = [
    { name: 'Frontend Development', icon: Code, color: 'cyan' },
    { name: 'Design Tools', icon: Palette, color: 'purple' },
    { name: 'Video Editing', icon: Video, color: 'blue' },
    { name: 'Problem Solving', icon: Brain, color: 'green' }
  ];

  return (
    <section id="about" className="py-20 px-6 relative overflow-hidden">
      {/* AI Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-40 h-40 border border-cyan-400/20 rounded-full animate-spin-slow" />
        <div className="absolute bottom-20 right-20 w-32 h-32 border border-purple-400/20 rotate-45 animate-bounce" />
        <div className="absolute top-1/2 right-10 w-24 h-24 bg-gradient-to-r from-cyan-400/10 to-purple-400/10 blur-xl animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="relative inline-block">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Me</span>
            </h2>
            {/* Holographic underline */}
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 animate-pulse" />
            <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-32 h-0.5 bg-gradient-to-r from-cyan-400/50 to-blue-500/50 blur-sm" />
          </div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Bio Section */}
          <div className="space-y-8">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-400/10 to-purple-400/10 blur-xl animate-pulse" />
            <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-8 rounded-2xl backdrop-blur-sm border border-gray-700/50">
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  I'm <span className="text-cyan-400 font-semibold">Faheem Ahamad</span> — I help businesses grow with <span className="text-cyan-400 font-semibold">stunning websites</span> and <span className="text-cyan-400 font-semibold">compelling video content</span>. Whether you need a modern, responsive website to establish your online presence or professional cinematography to tell your brand's story, I deliver results that convert visitors into customers.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed mb-8">
                  From custom web development using the latest technologies to high-quality video production for social media, ads, and brand storytelling — I bring a unique combination of technical expertise and creative vision to every project. Let's build something that sets your business apart.
                </p>
                
                {/* Stats */}
                <div className="grid grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-cyan-400/10 rounded-lg border border-cyan-400/20">
                    <div className="text-3xl font-bold text-cyan-400 mb-1">10+</div>
                    <div className="text-sm text-gray-400">Projects Delivered</div>
                  </div>
                  <div className="text-center p-4 bg-purple-400/10 rounded-lg border border-purple-400/20">
                    <div className="text-3xl font-bold text-purple-400 mb-1">100%</div>
                    <div className="text-sm text-gray-400">Client Satisfaction</div>
                  </div>
                  <div className="text-center p-4 bg-blue-400/10 rounded-lg border border-blue-400/20">
                    <div className="text-3xl font-bold text-blue-400 mb-1">Fast</div>
                    <div className="text-sm text-gray-400">Turnaround</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Skill Categories */}
            <div className="grid grid-cols-2 gap-4">
              {skillCategories.map((category, index) => (
                <div key={category.name} className="group">
                  <div className={`p-4 bg-gradient-to-br from-${category.color}-400/10 to-${category.color}-600/10 rounded-xl border border-${category.color}-400/20 hover:border-${category.color}-400/40 transition-all duration-300`}>
                    <category.icon className={`text-${category.color}-400 mb-2`} size={24} />
                    <h4 className="text-white font-semibold text-sm">{category.name}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Skills Section */}
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-to-r from-purple-400/10 to-cyan-400/10 blur-2xl animate-pulse" />
            <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-8 rounded-2xl backdrop-blur-sm border border-gray-700/50">
              <h3 className="text-2xl font-bold text-cyan-400 mb-8 flex items-center">
                <Brain className="mr-3" size={28} />
                Skills & Technologies
              </h3>
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <div key={skill.name} className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300 font-medium flex items-center">
                        <div className={`w-2 h-2 rounded-full mr-3 ${
                          skill.category === 'frontend' ? 'bg-cyan-400' :
                          skill.category === 'design' ? 'bg-purple-400' :
                          skill.category === 'video' ? 'bg-blue-400' : 'bg-green-400'
                        }`} />
                        {skill.name}
                      </span>
                      <span className="text-cyan-400 text-sm font-semibold">{skill.level}%</span>
                    </div>
                    <div className="relative">
                      <div className="w-full bg-gray-700/50 rounded-full h-2 overflow-hidden">
                        <div 
                          className={`h-2 rounded-full transition-all duration-1000 ease-out ${
                            skill.category === 'frontend' ? 'bg-gradient-to-r from-cyan-400 to-cyan-500' :
                            skill.category === 'design' ? 'bg-gradient-to-r from-purple-400 to-purple-500' :
                            skill.category === 'video' ? 'bg-gradient-to-r from-blue-400 to-blue-500' : 'bg-gradient-to-r from-green-400 to-green-500'
                          }`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                      {/* Glow effect */}
                      <div 
                        className={`absolute top-0 h-2 rounded-full blur-sm opacity-50 transition-all duration-1000 ease-out ${
                          skill.category === 'frontend' ? 'bg-gradient-to-r from-cyan-400 to-cyan-500' :
                          skill.category === 'design' ? 'bg-gradient-to-r from-purple-400 to-purple-500' :
                          skill.category === 'video' ? 'bg-gradient-to-r from-blue-400 to-blue-500' : 'bg-gradient-to-r from-green-400 to-green-500'
                        }`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
