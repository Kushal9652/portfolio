import { ExternalLink, Github } from 'lucide-react';

const ProjectsSection = () => {
  const projects = [
    {
      title: "Leak Hawk",
      description: "ML-based GitHub leak detection tool that automatically identifies and flags sensitive data leaks in repositories using advanced machine learning algorithms.",
      tech: ["Python", "Machine Learning", "GitHub API", "Security"],
      color: "green-400",
      gradient: "from-green-400 to-white",
      github: "https://github.com/Kushal9652/leak-hawk.git",
      demo: null
    },
    {
      title: "MediConnect",
      description: "Full-stack healthcare platform built with MEAN stack, connecting patients with healthcare providers through secure digital channels.",
      tech: ["MongoDB", "Express.js", "Angular", "Node.js"],
      color: "green-400", 
      gradient: "from-green-400 to-gray-300",
      github: null,
      demo: "http://mediconnect-liart.vercel.app/"
    },
    {
      title: "Building Sniper",
      description: "Autonomous AI penetration testing tool that automatically discovers, analyzes, and exploits vulnerabilities in web applications.",
      tech: ["Python", "AI/ML", "Security", "Automation"],
      color: "green-400",
      gradient: "from-green-400 to-white",
      github: "https://github.com/Kushal9652/sniper-v2.git",
      demo: "https://sniper-v2.vercel.app"
    },
    {
      title: "Skill Bridge Backend",
      description: "Robust backend for Skill Bridge, providing RESTful APIs, authentication, and project/user management. Built with Express.js and MongoDB.",
      tech: ["Node.js", "Express.js", "MongoDB", "JWT", "REST API"],
      color: "green-400",
      gradient: "from-green-400 to-white",
      github: "https://github.com/Kushal9652/skill-bridge-backend.git",
      demo: null
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-white">
            Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-white mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`cyber-border p-6 group hover:scale-105 transition-all duration-500 animate-fadeInUp`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="mb-4">
                <h3 className={`text-2xl font-bold text-${project.color} mb-2`}>
                  {project.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-sm border border-gray-600 rounded text-gray-300 hover:border-green-400 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                {project.github && (
                  <button 
                    onClick={() => window.open(project.github, '_blank')}
                    className="flex items-center gap-2 px-4 py-2 border border-green-400/50 text-green-400 hover:bg-green-400 hover:text-black transition-all duration-300"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </button>
                )}
                {project.demo && (
                  <button 
                    onClick={() => window.open(project.demo, '_blank')}
                    className={`flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${project.gradient} text-black hover:scale-105 transition-all duration-300`}
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
