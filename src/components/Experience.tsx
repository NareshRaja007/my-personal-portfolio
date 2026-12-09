import { useState } from 'react';
import { Calendar, MapPin, ChevronDown } from 'lucide-react';
import { getExperienceText } from '../utils/dateUtils';
import SectionHeader from './SectionHeader';

const VISIBLE_POINTS = 5;

const Experience = () => {
  const experienceYears = getExperienceText();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const experiences = [
    {
      company: "iNube Software Solutions",
      position: "Senior Software Engineer",
      duration: "March 2026 - Present",
      location: "Bangalore, India",
      responsibilities: [
        "Built an AI voice-calling platform for outbound insurance campaigns with live English and Indian-language conversations over a real-time STT, LLM and TTS pipeline (Pipecat, Sarvam, Gemini), with about 0.5-0.8s to first audio",
        "Built an AI underwriting automation pipeline that extracts data from 12 underwriting document types with Gemini, adds human review, and runs rule-based underwriting analysis",
        "Designed a PII protection layer that detects and masks personal data (Aadhaar, PAN, phone, address, bank details) before any third-party LLM call, keeping customer data out of external model providers",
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
      location: "Bangalore, India",
      responsibilities: [
        "Core backend engineer on IEMS, the Madhya Pradesh Pollution Control Board's live environmental compliance portal, owning it from design through go-live and support",
        "Architected and deployed Django REST APIs handling 100K+ daily transactions with 99.9% uptime",
        "Optimized PostgreSQL queries reducing response time by 60% through strategic indexing, query tuning, and schema redesign",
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
      location: "Chennai, India",
      responsibilities: [
        "Developed and deployed production ML models using Scikit-learn, TensorFlow, and PyTorch for predictive analytics, achieving 85–92%+ accuracy",
        "Built Flask-based ML inference APIs serving 1,000+ daily predictions with sub-200ms latency through model optimization and caching strategies",
        "Processed and analyzed large datasets (10M+ records) using Pandas and NumPy, extracting actionable business insights and building ETL pipelines",
        "Delivered 20+ technical workshops on Python, ML, and data science to 500+ students, creating hands-on curriculum and projects"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Career"
          title="Professional Experience"
          subtitle={`${experienceYears} of experience in backend engineering, Generative AI, and machine learning`}
        />

        <ol className="reveal relative border-l-2 border-gray-200 dark:border-gray-800 ml-3 sm:ml-4 space-y-10">
          {experiences.map((experience, index) => {
            const isOpen = expanded[experience.company];
            const points = isOpen ? experience.responsibilities : experience.responsibilities.slice(0, VISIBLE_POINTS);
            const hidden = experience.responsibilities.length - VISIBLE_POINTS;
            return (
              <li key={experience.company} className="pl-6 sm:pl-10">
                <span
                  className={`absolute -left-[9px] mt-1.5 w-4 h-4 rounded-full border-4 border-white dark:border-gray-950 ${
                    index === 0 ? 'bg-green-500' : 'bg-blue-600 dark:bg-blue-400'
                  }`}
                  aria-hidden="true"
                />
                <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-200/70 dark:border-gray-800 p-5 sm:p-7 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                        {experience.position}
                      </h3>
                      <p className="text-blue-600 dark:text-blue-400 text-lg font-semibold mt-1">
                        {experience.company}
                      </p>
                    </div>
                    <div className="flex flex-wrap md:flex-col md:items-end gap-2 text-sm">
                      <span className="inline-flex items-center rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-3 py-1 text-gray-700 dark:text-gray-300">
                        <Calendar className="w-3.5 h-3.5 mr-1.5" />
                        {experience.duration}
                      </span>
                      <span className="inline-flex items-center text-gray-500 dark:text-gray-400">
                        <MapPin className="w-3.5 h-3.5 mr-1.5" />
                        {experience.location}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {points.map((responsibility) => (
                      <li key={responsibility} className="flex items-start">
                        <div className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-700 dark:text-gray-300 leading-relaxed">{responsibility}</span>
                      </li>
                    ))}
                  </ul>

                  {hidden > 0 && (
                    <button
                      onClick={() => setExpanded({ ...expanded, [experience.company]: !isOpen })}
                      aria-expanded={!!isOpen}
                      className="mt-4 inline-flex items-center text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
                    >
                      {isOpen ? 'Show less' : `Show ${hidden} more`}
                      <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
