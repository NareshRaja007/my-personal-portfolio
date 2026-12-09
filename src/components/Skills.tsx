const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "Python", level: 95 },
        { name: "SQL", level: 85 },
        { name: "JavaScript", level: 80 },
        { name: "HTML / CSS", level: 85 }
      ]
    },
    {
      title: "Backend Frameworks",
      skills: [
        { name: "Django REST Framework", level: 90 },
        { name: "FastAPI", level: 88 },
        { name: "Flask", level: 85 },
        { name: "SQLAlchemy (async) / Alembic", level: 82 },
        { name: "Celery", level: 80 },
        { name: "Redis", level: 80 },
        { name: "Microservices", level: 80 }
      ]
    },
    {
      title: "Cloud & DevOps",
      skills: [
        { name: "Docker / Docker Compose", level: 80 },
        { name: "AWS (EC2, RDS, S3)", level: 80 },
        { name: "GitHub Actions / CI/CD", level: 80 },
        { name: "Nginx", level: 75 },
        { name: "MinIO S3", level: 82 },
        { name: "Red Hat OpenShift", level: 72 }
      ]
    },
    {
      title: "Databases",
      skills: [
        { name: "PostgreSQL", level: 88 },
        { name: "MySQL", level: 80 },
        { name: "MongoDB", level: 75 },
        { name: "Apache Cassandra", level: 72 },
        { name: "SQLite", level: 78 }
      ]
    },
    {
      title: "AI / GenAI & ML",
      skills: [
        { name: "Real-time Voice AI (Pipecat, STT/LLM/TTS)", level: 80 },
        { name: "RAG / pgvector / Embeddings", level: 82 },
        { name: "Gemini AI", level: 82 },
        { name: "OLLAMA (Open-source LLMs)", level: 80 },
        { name: "Scikit-learn", level: 85 },
        { name: "TensorFlow", level: 75 },
        { name: "PyTorch", level: 70 },
        { name: "Pandas / NumPy", level: 85 }
      ]
    },
    {
      title: "API & Security",
      skills: [
        { name: "REST / JWT / OAuth2", level: 90 },
        { name: "Keycloak SSO", level: 82 },
        { name: "RBAC", level: 85 },
        { name: "Swagger / OpenAPI", level: 80 },
        { name: "Rate Limiting / CORS", level: 78 },
        { name: "Payment Gateways (Razorpay, PayPhi)", level: 78 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            Technical Skills
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Technologies and tools I use to build scalable, AI-powered, and production-ready software
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-6 text-center">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700 dark:text-gray-300 font-medium text-sm">{skill.name}</span>
                      <span className="text-gray-500 dark:text-gray-400 text-xs">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
