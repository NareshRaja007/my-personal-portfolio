import { Calendar, MapPin, Building } from 'lucide-react';
import { getExperienceText } from '../utils/dateUtils';

const Experience = () => {
  const experienceYears = getExperienceText();

  const experiences = [
    {
      company: "iNube Software Solutions",
      position: "Senior Software Engineer",
      duration: "March 2026 - Present",
      location: "Current Position",
      responsibilities: [
        "Built an AI voice-calling platform for outbound insurance campaigns with live English and Tamil conversations over a real-time STT, LLM and TTS pipeline (Pipecat, Sarvam, Gemini), with about 0.5-0.8s to first audio",
        "Built an AI underwriting automation pipeline that extracts data from 12 underwriting document types with Gemini, adds human review, and runs rule-based underwriting analysis",
        "Designed and developed an end-to-end AI document extraction pipeline integrating Google Gemini LLM with structured validation rules across ingestion, extraction, normalization, and output stages",
        "Built RESTful APIs using FastAPI for file validation, async extraction, master file management, and address verification",
        "Implemented class code assignment using sentence-transformer embeddings and cosine similarity (pgvector) with fuzzy fallback matching against class code databases and US address masters",
        "Developed multi-sheet Excel output with per-record quality flags, severity scoring, and data quality metrics for insurance exposure workbooks",
        "Integrated OCR preprocessing for rotated, skewed, and watermarked documents with confidence-based correction and non-Latin character detection",
        "Built React frontend with real-time extraction status tracking, flag visualization, and Excel/JSON result download",
        "Managed AWS S3 storage with presigned URL generation for secure file access and reference data management",
        "Deployed services on AWS (EC2, RDS, S3) with Docker Compose, Nginx and TLS, and fixed production incidents through log-based root-cause analysis",
        "Delivered multiple internal AI proofs of concept and feature additions across projects, taking validated ideas through to production"
      ]
    },
    {
      company: "Shyena Solutions Pvt Ltd",
      position: "Software Engineer",
      duration: "June 2024 - March 2026",
      location: "1 year 9 months",
      responsibilities: [
        "Architected and deployed Django REST APIs for enterprise Lab Management System serving government clients, handling 100K+ daily transactions with 99.9% uptime",
        "Optimized PostgreSQL queries reducing response time by 60% through strategic indexing, query tuning, and normalized database design for high-volume laboratory data",
        "Integrated Keycloak SSO with OAuth2 and JWT for multi-tenant authentication, implementing granular RBAC across 15+ user roles",
        "Integrated Razorpay and PayPhi with secure webhooks, transaction audits, and reconciliation pipelines",
        "Built real-time notification system using WhatsApp API, Email and SMS reducing communication latency by 80% and improving stakeholder engagement",
        "Designed scalable file storage architecture using MinIO for managing 50GB+ monthly document uploads with versioning and access control",
        "Implemented asynchronous job processing using Celery + Redis for report generation, scheduled tasks, and background data sync",
        "Containerized microservices and deployed to Red Hat OpenShift with CI/CD, ensuring zero-downtime rollouts and high availability",
        "Maintained 95%+ test coverage and documented APIs using Swagger/OpenAPI; followed Agile/Scrum practices"
      ]
    },
    {
      company: "Pantech ProEd Pvt Ltd",
      position: "Software Developer",
      duration: "Oct 2022 - May 2024",
      location: "1 year 8 months",
      responsibilities: [
        "Developed and deployed production ML models using Scikit-learn, TensorFlow, and PyTorch for predictive analytics, achieving 85–92%+ accuracy",
        "Built Flask-based ML inference APIs serving 1,000+ daily predictions with sub-200ms latency through model optimization and caching strategies",
        "Processed and analyzed large datasets (10M+ records) using Pandas and NumPy, extracting actionable business insights and building ETL pipelines",
        "Delivered 20+ technical workshops on Python, ML, and data science to 500+ students, creating hands-on curriculum and projects"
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
            <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-5 sm:p-8 shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white mb-2">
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