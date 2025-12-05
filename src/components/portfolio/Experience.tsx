
import React from 'react';
import { Calendar, Award, Code, Bot, Zap, Trophy } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Frontend Developer Intern",
      company: "TechnoHacks EduTech",
      duration: "1 month",
      description: "Built responsive pages and a portfolio website using HTML and CSS under expert mentorship.",
      icon: Code,
      type: "internship",
      technologies: ["HTML", "CSS", "Responsive Design"]
    }
  ];

  const hackathons = [
    {
      title: "Smart India Hackathon",
      achievement: "Internal round finalist",
      description: "Government internship/job platform",
      icon: Award,
      type: "hackathon",
      color: "cyan"
    },
    {
      title: "Namovesh Hackathon",
      achievement: "Finalist",
      description: "Competitive programming and innovation challenge",
      icon: Trophy,
      type: "hackathon",
      color: "purple"
    },
    {
      title: "Lakecity Hackathon",
      achievement: "Developed 'Slytherbot'",
      description: "Smart surveillance bot with advanced monitoring capabilities",
      icon: Bot,
      type: "hackathon",
      color: "blue"
    }
  ];

  return (
    <section id="experience" className="py-20 px-6 bg-black/30 relative overflow-hidden">
      {/* AI Background Effects */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 right-20 w-64 h-64 border border-cyan-400/20 rounded-full animate-spin-slow" />
        <div className="absolute bottom-20 left-10 w-48 h-48 border border-purple-400/20 rotate-45" />
        <svg className="absolute inset-0 w-full h-full">
          {Array.from({ length: 8 }).map((_, i) => (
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

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="relative inline-block">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              My <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Journey</span>
            </h2>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 animate-pulse" />
            <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-32 h-0.5 bg-gradient-to-r from-cyan-400/50 to-blue-500/50 blur-sm" />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience Section */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-400/10 to-blue-400/10 blur-xl animate-pulse" />
            <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-8 rounded-2xl backdrop-blur-sm border border-gray-700/50">
              <h3 className="text-2xl font-bold text-cyan-400 mb-8 flex items-center">
                <Calendar className="mr-3" size={28} />
                Experience
                <Zap className="ml-2 text-yellow-400" size={20} />
              </h3>
              <div className="space-y-6">
                {experiences.map((exp, index) => (
                  <div key={index} className="group relative">
                    <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                    <div className="relative bg-gradient-to-br from-gray-700/50 to-gray-800/50 p-6 rounded-xl border border-gray-600/50 group-hover:border-cyan-400/50 transition-all duration-300">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-cyan-400/20 rounded-lg border border-cyan-400/30">
                          <exp.icon className="text-cyan-400" size={24} />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl font-bold text-white mb-1">{exp.title}</h4>
                          <p className="text-cyan-400 font-semibold mb-2">{exp.company}</p>
                          <p className="text-gray-400 text-sm mb-3 flex items-center">
                            <Calendar size={14} className="mr-1" />
                            {exp.duration}
                          </p>
                          <p className="text-gray-300 mb-4">{exp.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {exp.technologies.map((tech, techIndex) => (
                              <span key={techIndex} className="px-2 py-1 bg-cyan-400/20 text-cyan-400 text-xs rounded-full border border-cyan-400/30">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Hackathons Section */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-400/10 to-blue-400/10 blur-xl animate-pulse" />
            <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-8 rounded-2xl backdrop-blur-sm border border-gray-700/50">
              <h3 className="text-2xl font-bold text-purple-400 mb-8 flex items-center">
                <Award className="mr-3" size={28} />
                Hackathons & Achievements
                <Bot className="ml-2 text-cyan-400" size={20} />
              </h3>
              <div className="space-y-6">
                {hackathons.map((hackathon, index) => (
                  <div key={index} className="group relative">
                    <div className={`absolute -inset-2 bg-gradient-to-r from-${hackathon.color}-400/20 to-purple-400/20 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl`} />
                    <div className="relative bg-gradient-to-br from-gray-700/50 to-gray-800/50 p-6 rounded-xl border border-gray-600/50 group-hover:border-purple-400/50 transition-all duration-300">
                      <div className="flex items-start space-x-4">
                        <div className={`p-3 bg-${hackathon.color}-400/20 rounded-lg border border-${hackathon.color}-400/30`}>
                          <hackathon.icon className={`text-${hackathon.color}-400`} size={24} />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl font-bold text-white mb-1">{hackathon.title}</h4>
                          <p className={`text-${hackathon.color}-400 font-semibold mb-2 flex items-center`}>
                            <Trophy size={14} className="mr-1" />
                            {hackathon.achievement}
                          </p>
                          <p className="text-gray-300">{hackathon.description}</p>
                        </div>
                      </div>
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

export default Experience;
