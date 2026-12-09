import { Code, Database, Globe, Brain } from 'lucide-react';
import { getExperienceText } from '../utils/dateUtils';
import SectionHeader from './SectionHeader';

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
      title: "Generative AI",
      description: "LLM pipelines with Gemini AI, Ollama, and pgvector for intelligent extraction"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "API Development",
      description: "FastAPI & Django REST with async processing, JWT, OAuth2, and Swagger docs"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Profile"
          title="About Me"
          subtitle="Passionate about creating innovative software solutions that make a difference"
        />

        <div className="reveal grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              Senior Software Engineer
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              I'm a results-driven Senior Software Engineer with {experienceYears} of experience building scalable
              backend systems, REST APIs, microservices, and high-performance databases. I specialize in
              Python, FastAPI, Django, and Generative AI — integrating Gemini AI and open-source LLMs via
              Ollama to build intelligent, production-ready applications.
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              Currently working at iNube Software Solutions as a Senior Software Engineer, building
              AI platforms for insurance: a multilingual voice agent, underwriting automation, and document
              extraction, with PII masked before any third-party LLM call. Previously at Shyena Solutions, I was a
              core backend engineer on IEMS, the Madhya Pradesh Pollution Control Board's live compliance portal
              handling 100K+ daily transactions with 99.9% uptime.
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              My experience includes working with modern tools like Keycloak for authentication, 
              MinIO for file storage, and conducting comprehensive API testing with Postman. 
              I follow Agile development practices and collaborate effectively with cross-functional teams.
            </p>
            
            <div className="flex flex-wrap gap-3">
              <span className="font-mono text-xs px-3 py-1.5 rounded-md border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900">Python</span>
              <span className="font-mono text-xs px-3 py-1.5 rounded-md border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900">FastAPI</span>
              <span className="font-mono text-xs px-3 py-1.5 rounded-md border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900">Django REST</span>
              <span className="font-mono text-xs px-3 py-1.5 rounded-md border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900">GenAI / LLM</span>
              <span className="font-mono text-xs px-3 py-1.5 rounded-md border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900">PostgreSQL</span>
              <span className="font-mono text-xs px-3 py-1.5 rounded-md border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900">AWS / Docker</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-900 border border-gray-200/70 dark:border-gray-800 p-6 rounded-2xl hover:border-blue-300 dark:hover:border-blue-700 transition-colors duration-300">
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