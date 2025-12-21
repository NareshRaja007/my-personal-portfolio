import React from 'react';
import { ExternalLink, Github, Calendar, Code, Database, Globe } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Integrated Environment Management System (IEMS)",
      description: "A comprehensive Lab Information and Management Portal (LIMS) to streamline laboratory workflows, manage data efficiently, and integrate predictive analytics for enhanced decision-making.",
      duration: "Jun 2024 - Present",
      status: "In Development",
      technologies: ["Django REST", "React", "PostgreSQL", "Machine Learning", "Keycloak", "MinIO"],
      features: [
        "Secure, scalable APIs for laboratory data management",
        "Advanced data management solutions",
        "Machine learning capabilities for predictive analytics",
        "Role-based access control and authentication",
        "Real-time data processing and analytics"
      ],
      icon: <Database className="w-6 h-6" />
    },
    {
      title: "Blood Bank Management System",
      description: "A comprehensive web application for real-time blood stock management at hospitals, featuring donor, admin, and receiver modules for efficient blood inventory tracking.",
      duration: "Feb 2024 - Apr 2024",
      status: "Completed",
      technologies: ["Django", "Python", "SQLite", "HTML/CSS", "Bootstrap"],
      features: [
        "Real-time blood stock management system",
        "Donor registration and management",
        "Admin panel for inventory control",
        "Receiver module for blood requests",
        "Automated stock alerts and notifications"
      ],
      icon: <Globe className="w-6 h-6" />
    },
    {
      title: "Bitcoin Price Prediction",
      description: "A machine learning web application that predicts Bitcoin prices using historical data and advanced ML algorithms, built with Flask framework and featuring user authentication.",
      duration: "Oct 2022 - Jan 2023",
      status: "Completed",
      technologies: ["Flask", "Python", "Scikit-learn", "Pandas", "NumPy", "JavaScript"],
      features: [
        "Machine learning model for price prediction",
        "User authentication system (login/signup)",
        "Interactive web interface with charts",
        "Historical data analysis and visualization",
        "RESTful API for price predictions"
      ],
      icon: <Code className="w-6 h-6" />
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Innovative software solutions showcasing my expertise in full-stack development and machine learning
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-blue-600 dark:text-blue-400">
                    {project.icon}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    project.status === 'Completed' 
                      ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200' 
                      : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                  }`}>
                    {project.status}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mb-4">
                  <Calendar className="w-4 h-4 mr-2" />
                  {project.duration}
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-800 dark:text-white mb-2 text-sm">Key Features:</h4>
                  <ul className="space-y-1">
                    {project.features.slice(0, 3).map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start text-sm">
                        <div className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                        <span className="text-gray-600 dark:text-gray-400">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 dark:text-white mb-2 text-sm">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded text-xs font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-4">
                  <a 
                    href={project.title === "Integrated Environment Management System (IEMS)" ? "https://uatiems.mppcb.mp.gov.in/" : "#"} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors text-sm font-medium"
                  >
                    <ExternalLink className="w-4 h-4 mr-1" />
                    Live Demo
                  </a>
                  <button className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors text-sm font-medium">
                    <Github className="w-4 h-4 mr-1" />
                    Code
                  </button>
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