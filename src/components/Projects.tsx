import { ExternalLink, Github, Calendar, Code, Database, Globe, Shield, Video, Brain, Mic, FileCheck } from 'lucide-react';

const statusStyle = (status: string) => {
  if (status === 'In Production') return 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200';
  if (status === 'Completed') return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200';
  return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200';
};

const Projects = () => {
  const projects = [
    {
      title: "AI Voice Agent Platform for Outbound Insurance Calls",
      description: "Multi-tenant platform that runs AI-driven outbound voice campaigns in English and Tamil: campaign management, live telephony, real-time speech AI, and post-call reporting.",
      duration: "2026 - Present",
      status: "In Production",
      technologies: ["FastAPI", "PostgreSQL", "Pipecat", "Sarvam STT/TTS", "Google Gemini", "EnableX", "React", "Docker", "AWS"],
      features: [
        "Real-time STT, LLM and TTS pipeline (Pipecat, Sarvam, Gemini) with about 0.5-0.8s to first audio on the greeting",
        "Three-service architecture: FastAPI/PostgreSQL backend, React admin UI, and a stateless telephony orchestrator",
        "Multi-tenant campaign engine with scripts, personas, guardrails, scheduling, retries, callbacks and role-based access",
        "Automatic language switching and TTS failover to keep calls running when a provider fails",
        "Pluggable telephony layer (Exotel, FreJun, EnableX) with WebSocket media streaming and recordings in S3",
        "Post-call transcripts, outcome classification, human-handoff routing, cost tracking and reports"
      ],
      icon: <Mic className="w-6 h-6" />,
      liveUrl: "#"
    },
    {
      title: "AI Life Insurance Underwriting Automation",
      description: "Document-to-decision pipeline that classifies and extracts data from underwriting documents with generative AI, validates it against rules, and produces an underwriting analysis for human review.",
      duration: "2026 - Present",
      status: "In Production",
      technologies: ["FastAPI", "PostgreSQL", "Google Gemini", "AWS S3", "APScheduler", "React", "Docker", "Nginx"],
      features: [
        "Extracts structured data from 12 underwriting document types (proposal form, Aadhaar, PAN, ITR, salary slip, lab reports and more)",
        "Rule interpreter that turns Excel rule books into machine-checkable rules, with a daily scheduler that activates and expires them",
        "AI underwriting analysis returning rule-by-rule reasons, insights and a summary for the underwriter",
        "Staged workflow with human-in-the-loop review, audit trail and a derived case status",
        "Retry with backoff on model calls and validation layers to cut failed extractions"
      ],
      icon: <FileCheck className="w-6 h-6" />,
      liveUrl: "#"
    },
    {
      title: "AI Document Extraction Platform",
      description: "AI-powered platform that ingests insurance exposure workbooks (PDF, Excel, Word, scanned images) and extracts structured data using Google Gemini LLM with multi-stage validation, normalization, and quality scoring.",
      duration: "March 2026 - Present",
      status: "In Development",
      technologies: ["FastAPI", "React", "Google Gemini LLM", "PostgreSQL (pgvector)", "AWS S3", "OCR", "sentence-transformers"],
      features: [
        "End-to-end LLM extraction pipeline (Gemini) with ingestion, normalization, and quality-flagged Excel output",
        "Class code assignment via sentence-transformer embeddings + cosine similarity (pgvector) with fuzzy fallback",
        "OCR preprocessing for rotated/skewed/watermarked documents with confidence-based correction",
        "Multi-sheet Excel output with per-record quality flags, severity scoring, and confidence scores",
        "FastAPI async APIs for file validation, extraction, master file management, and address verification",
        "React UI with real-time extraction status, flag visualization, and Excel/JSON result download",
        "S3 presigned URL generation for secure file access and reference data management"
      ],
      icon: <Brain className="w-6 h-6" />,
      liveUrl: "#"
    },
    {
      title: "AutoData – Nigeria CDR Records Management System",
      description: "Full-stack telecom-grade CDR management system enabling large-scale processing of millions of records/day across distributed environments with advanced analytics and intelligence modules.",
      duration: "June 2025 - Present",
      status: "In Production",
      technologies: ["Django REST", "ReactJS", "Apache Cassandra", "PostgreSQL", "Redis", "Cron Jobs"],
      features: [
        "High-throughput ingestion engine processing millions of CDR records/day with batching and validation",
        "IP trace lookup, MSISDN/IMEI tracking, tower trajectory history, and routing-path reconstruction",
        "PostgreSQL query plan optimization and Cassandra partition tuning for sub-second response times",
        "Redis caching for repeated heavy queries under high load",
        "React dashboards with charts, dynamic tables, and telecom investigation workflows"
      ],
      icon: <Shield className="w-6 h-6" />,
      liveUrl: "#"
    },
    {
      title: "Video Management System (VMS)",
      description: "Real-time AI-based object detection system monitoring multiple CCTV feeds for security and surveillance using computer vision, MQTT streaming, and intelligent alerting.",
      duration: "March 2025 - March 2026",
      status: "In Production",
      technologies: ["Django REST", "ReactJS", "TailwindCSS", "MQTT", "Computer Vision", "ML"],
      features: [
        "Real-time AI object detection across multiple CCTV feeds (person, cellphone, knife, bottle)",
        "Low-latency MQTT streaming pipeline from edge devices to backend servers",
        "Scalable computer vision inference pipeline with Django REST APIs for event processing",
        "Role-based dashboards with live alerts, event logs, camera analytics, and snapshot previews",
        "System-wide logging, error tracking, and modular API structure for future AI model integrations"
      ],
      icon: <Video className="w-6 h-6" />,
      liveUrl: "#"
    },
    {
      title: "Integrated Environment Management System (IEMS)",
      description: "Enterprise-grade LIMS platform streamlining laboratory workflows for government clients, handling 100K+ daily transactions with multi-site deployment, async processing, and predictive analytics.",
      duration: "June 2024 - March 2026",
      status: "In Production",
      technologies: ["Django REST", "React", "PostgreSQL", "Keycloak", "Celery", "Redis", "MinIO", "OpenShift"],
      features: [
        "Secured REST APIs with Keycloak SSO, OAuth2, JWT, and fine-grained RBAC across 15+ user roles",
        "Async job processing with Celery + Redis for report generation, notifications, and background sync",
        "Razorpay and PayPhi payment gateways with webhooks, reconciliation, and settlement pipelines",
        "MinIO S3 storage for 50GB+ monthly uploads with versioning and access control",
        "Containerized on Red Hat OpenShift with CI/CD for zero-downtime rollouts"
      ],
      icon: <Database className="w-6 h-6" />,
      liveUrl: "https://uatiems.mppcb.mp.gov.in/"
    },
    {
      title: "Blood Bank Management System",
      description: "Full-stack role-based platform for donors, receivers, hospitals, and admin with real-time blood stock management, OTP verification, and automated threshold alerts.",
      duration: "Feb 2024 - Apr 2024",
      status: "Completed",
      technologies: ["Django", "PostgreSQL", "JavaScript", "HTML/CSS", "Bootstrap"],
      features: [
        "Real-time blood stock management with automated threshold alerts and expiry tracking",
        "Secure authentication with OTP-based verification and complete CRUD flows",
        "Donor activity logs, blood grouping validation, and request approval workflows",
        "SQL schema enabling fast querying of inventory, requests, and donor history"
      ],
      icon: <Globe className="w-6 h-6" />,
      liveUrl: "#"
    },
    {
      title: "Bitcoin Price Prediction",
      description: "End-to-end ML web application using time-series prediction models with feature engineering, auto-refresh predictions, chart visualization, and REST API endpoints for model inference.",
      duration: "Oct 2022 - Jan 2023",
      status: "Completed",
      technologies: ["Flask", "Python", "Scikit-learn", "Pandas", "NumPy", "JavaScript"],
      features: [
        "Time-series prediction models with feature engineering and auto-refresh updates",
        "Flask-based ML inference API serving predictions with sub-200ms latency",
        "User authentication, chart visualization, and REST API endpoints for model inference",
        "Model optimization for latency and improved prediction stability"
      ],
      icon: <Code className="w-6 h-6" />,
      liveUrl: "#"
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
            Enterprise systems, AI-powered platforms, and full-stack solutions built for production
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
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyle(project.status)}`}>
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
                  <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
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
                  {project.liveUrl !== '#' ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors text-sm font-medium"
                    >
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Live Demo
                    </a>
                  ) : (
                    <span className="flex items-center text-gray-400 dark:text-gray-500 text-sm font-medium cursor-not-allowed">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Private / NDA
                    </span>
                  )}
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
