import React from 'react';
import { ExternalLink, Github, Database, Globe, Shield } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: "Library Management System",
      description: "A comprehensive web-based application for managing library operations including book issuance, returns, and member management with separate admin and student login systems.",
      technologies: ["PHP", "MySQL", "HTML", "CSS"],
      features: [
        "Web-based application for library operations",
        "Separate admin and student logins",
        "Efficient inventory and user record handling",
        "Clean user-interface design",
        "Improved data organization and accessibility"
      ],
      icon: <Database className="text-blue-600" size={32} />,
      gradient: "from-blue-500 to-cyan-500",
      github: "https://github.com/sowbagya-049/libraya_management_system",
      live: "https://your-live-demo-link.com"
    },
    {
      title: "Freelancer Management System",
      description: "A Java-based platform for managing freelancer-client interactions, project assignments, and work tracking with database-driven profile management.",
      technologies: ["Java", "HTML", "CSS", "MySQL"],
      features: [
        "Freelancer-client interaction management",
        "Project assignments and work tracking",
        "User registration/login and project status updates",
        "Database-driven profile management",
        "Improved collaboration and workflow",
        "Enhanced skills in Java development and web technologies"
      ],
      icon: <Globe className="text-purple-600" size={32} />,
      gradient: "from-purple-500 to-pink-500",
      github: "https://github.com/sowbagya-049/Freelancer-Management-System-Using-java",
      live: ""
    },
    {
      title: "Spam Call Detection and Blocker System",
      description: "A Python desktop application with advanced spam detection using AVL Trees, Min Heap, and Graphs with multistage evaluation to detect and manage spam calls.",
      technologies: ["Python", "Tkinter", "AVL Trees", "Min Heap", "Graphs"],
      features: [
        "Desktop app with multistage evaluation",
        "Advanced data structures implementation",
        "Spam call detection and management",
        "Reporting and blocking/unblocking features",
        "Keyword-based spam scoring system",
        "Interactive GUI with visual representation"
      ],
      icon: <Shield className="text-green-600" size={32} />,
      gradient: "from-green-500 to-teal-500",
      github: "https://github.com/Sumetha30/Spam-call-Detection-And-Blocker",
      live: ""
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A showcase of my technical skills and problem-solving abilities through various 
            software development projects spanning web applications and desktop solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
              {/* Header */}
              <div className={`bg-gradient-to-r ${project.gradient} p-6 text-white`}>
                <div className="flex items-center justify-between mb-4">
                  {project.icon}
                  <div className="flex gap-2">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Live Demo"
                        className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="View Code"
                        className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                      >
                        <Github size={16} />
                      </a>
                    )}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-white/90 text-sm leading-relaxed">{project.description}</p>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Key Features</h4>
                  <ul className="space-y-2">
                    {project.features.slice(0, 4).map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  {project.features.length > 4 && (
                    <p className="text-xs text-gray-500 mt-2">
                      +{project.features.length - 4} more features
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
