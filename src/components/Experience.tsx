import React from 'react';
import { Calendar, MapPin, Building } from 'lucide-react';
import { getExperienceText } from '../utils/dateUtils';

const Experience = () => {
  const experienceYears = getExperienceText();

  const experiences = [
    {
      company: "Shyena Solutions Pvt Ltd",
      position: "Software Engineer",
      duration: "June 2024 - Present",
      location: "Current Position",
      responsibilities: [
        "Developed and maintained Django REST backend APIs, optimizing database queries and ensuring fast, reliable communication with PostgreSQL",
        "Designed and implemented scalable database models for improved performance and data integrity",
        "Integrated backend services with React frontend, ensuring seamless and responsive user experience",
        "Integrated Razorpay for secure, streamlined payment processing of lab fees",
        "Utilized Keycloak for managing authentication and authorization, implementing role-based access control (RBAC)",
        "Set up real-time notifications using WhatsApp API for industry updates between stakeholders",
        "Conducted comprehensive API testing using Postman, ensuring robustness and reliability of endpoints",
        "Managed and optimized file storage solutions with MinIO for scalable data management",
        "Followed Agile development practices and collaborated with cross-functional teams using Git for version control"
      ]
    },
    {
      company: "Pantech ProEd Pvt Ltd",
      position: "Software Developer",
      duration: "Oct 2022 - May 2024",
      location: "1 year 8 months",
      responsibilities: [
        "Developed and deployed machine learning models using Scikit-learn, TensorFlow, and PyTorch to solve research-driven business problems",
        "Utilized Flask to build and integrate Python-based web applications for research projects, enabling seamless interaction with ML models",
        "Worked with large datasets, both structured and unstructured, to extract meaningful insights",
        "Led workshops at institutions, teaching machine learning fundamentals and practical applications using Scikit-learn, TensorFlow, and Pandas"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            Professional Experience
          </h2>
          <div className="flex items-center justify-center text-gray-600 dark:text-gray-400">
            <MapPin className="w-5 h-5 mr-2" />
            <span>{experienceYears} of experience in software development and machine learning</span>
          </div>
        </div>

        <div className="space-y-12">
          {experiences.map((experience, index) => (
            <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                    {experience.position}
                  </h3>
                  <div className="flex items-center text-blue-600 dark:text-blue-400 mb-2">
                    <Building className="w-5 h-5 mr-2" />
                    <span className="text-lg font-semibold">{experience.company}</span>
                  </div>
                </div>
                <div className="flex flex-col md:items-end">
                  <div className="flex items-center text-gray-600 dark:text-gray-400 mb-2">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{experience.duration}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{experience.location}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Key Responsibilities:</h4>
                <ul className="space-y-2">
                  {experience.responsibilities.map((responsibility, respIndex) => (
                    <li key={respIndex} className="flex items-start">
                      <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700 dark:text-gray-300">{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;