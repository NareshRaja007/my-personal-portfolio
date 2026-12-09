import { Brain, Server, Database, Cloud, Shield, Code, AudioLines, BarChart3 } from 'lucide-react';
import SectionHeader from './SectionHeader';

const Skills = () => {
  const skillCategories = [
    {
      title: "Generative AI",
      icon: <Brain className="w-5 h-5" />,
      skills: ["Google Gemini", "Ollama", "LLM Integration", "Prompt Engineering", "Guardrails", "PII Redaction", "RAG Pipelines", "Embeddings", "pgvector", "OCR", "Human-in-the-Loop"]
    },
    {
      title: "Voice AI",
      icon: <AudioLines className="w-5 h-5" />,
      skills: ["Pipecat", "Real-time STT / LLM / TTS", "Sarvam", "Multilingual Voice Agents", "WebSockets", "EnableX", "Exotel", "FreJun"]
    },
    {
      title: "Backend & Architecture",
      icon: <Server className="w-5 h-5" />,
      skills: ["Python", "FastAPI", "Django REST Framework", "Flask", "SQLAlchemy (async)", "Alembic", "Celery", "Redis", "APScheduler", "MQTT", "Microservices", "Multi-tenant Design"]
    },
    {
      title: "Databases",
      icon: <Database className="w-5 h-5" />,
      skills: ["PostgreSQL", "ScyllaDB", "pgvector", "Redis", "MySQL", "MongoDB", "SQL", "CQL"]
    },
    {
      title: "Cloud & DevOps",
      icon: <Cloud className="w-5 h-5" />,
      skills: ["AWS EC2", "AWS RDS", "AWS S3", "Docker", "Docker Compose", "Nginx", "TLS", "MinIO", "Red Hat OpenShift", "GitHub Actions", "CI/CD"]
    },
    {
      title: "Security & APIs",
      icon: <Shield className="w-5 h-5" />,
      skills: ["REST", "JWT", "OAuth2", "Keycloak SSO", "RBAC", "Audit Logging", "Rate Limiting", "Swagger / OpenAPI", "Razorpay", "PayPhi"]
    },
    {
      title: "Frontend",
      icon: <Code className="w-5 h-5" />,
      skills: ["React", "Vite", "TypeScript", "JavaScript", "TailwindCSS", "HTML / CSS", "Bootstrap"]
    },
    {
      title: "ML & Data",
      icon: <BarChart3 className="w-5 h-5" />,
      skills: ["Scikit-learn", "TensorFlow", "PyTorch", "Pandas", "NumPy", "ETL Pipelines"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Toolbox"
          title="Technical Skills"
          subtitle="Technologies I use to build scalable, AI-powered, production-ready software"
        />

        <div className="reveal grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/70 dark:border-gray-700/70 p-5 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  {category.icon}
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white">
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                  >
                    {skill}
                  </span>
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
