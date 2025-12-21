import React from 'react';
import { Code, Database, Globe, Brain } from 'lucide-react';
import { getExperienceText } from '../utils/dateUtils';

const About = () => {
  const experienceYears = getExperienceText();

  const highlights = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "Full Stack Development",
      description: "Expert in Django REST APIs and React frontend integration"
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "Database Design",
      description: "Scalable database models with PostgreSQL and MySQL"
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "Machine Learning",
      description: "ML models with TensorFlow, PyTorch, and Scikit-learn"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "API Development",
      description: "RESTful APIs with authentication and real-time features"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            About Me
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Passionate about creating innovative software solutions that make a difference
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              Python Software Developer
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              I'm a highly skilled and motivated Python Software Developer with {experienceYears} of experience 
              in designing, developing, and implementing innovative software solutions. I specialize in 
              backend development with Django REST Framework, frontend integration with React, and 
              machine learning applications.
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              Currently working at Shyena Solutions Pvt Ltd, where I develop scalable web applications, 
              optimize database queries, and implement secure payment processing systems. I'm passionate 
              about leveraging technology to solve real-world problems and continuously learning new 
              technologies.
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              My experience includes working with modern tools like Keycloak for authentication, 
              MinIO for file storage, and conducting comprehensive API testing with Postman. 
              I follow Agile development practices and collaborate effectively with cross-functional teams.
            </p>
            
            <div className="flex flex-wrap gap-3">
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-4 py-2 rounded-full text-sm font-medium">Python</span>
              <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-4 py-2 rounded-full text-sm font-medium">Django</span>
              <span className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-4 py-2 rounded-full text-sm font-medium">Flask</span>
              <span className="bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-4 py-2 rounded-full text-sm font-medium">ReactJS</span>
              <span className="bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 px-4 py-2 rounded-full text-sm font-medium">PostgreSQL</span>
              <span className="bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 px-4 py-2 rounded-full text-sm font-medium">Machine Learning</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg hover:shadow-md transition-shadow duration-300">
                <div className="text-blue-600 dark:text-blue-400 mb-4">
                  {highlight.icon}
                </div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  {highlight.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;