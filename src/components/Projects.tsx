import { useState } from 'react';
import { ExternalLink, Lock, Calendar, Code, Database, Globe, Shield, Video, Brain, Mic, FileCheck } from 'lucide-react';
import SectionHeader from './SectionHeader';

type Category = 'Generative AI' | 'Enterprise & Data' | 'Early Work';
const FILTERS: ('All' | Category)[] = ['All', 'Generative AI', 'Enterprise & Data', 'Early Work'];

const statusStyle = (status: string) => {
  if (status === 'In Production') return 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200';
  if (status === 'Proof of Concept') return 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200';
  if (status === 'Completed') return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200';
  return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200';
};

const Projects = () => {
  const [filter, setFilter] = useState<'All' | Category>('All');

  const projects: { title: string; category: Category; description: string; duration: string; status: string; technologies: string[]; features: string[]; icon: JSX.Element; liveUrl: string }[] = [
    {
      title: "AI Voice Agent Platform for Outbound Insurance Calls",
      category: "Generative AI",
      description: "Multi-tenant platform that runs AI-driven outbound voice campaigns in English and Indian languages: campaign management, live telephony, real-time speech AI, and post-call reporting.",
      duration: "Sep 2026 - Present",
      status: "In Development",
      technologies: ["FastAPI", "PostgreSQL", "Pipecat", "Sarvam STT/TTS", "Google Gemini", "EnableX", "React", "Docker", "AWS"],
      features: [
        "Real-time STT, LLM and TTS pipeline (Pipecat, Sarvam, Gemini) for multilingual conversations",
        "Three-service architecture: FastAPI/PostgreSQL backend, React admin UI, and a stateless telephony orchestrator",
        "Multi-tenant campaign engine with scripts, personas, guardrails, scheduling, retries, callbacks and role-based access",
        "PII masking in transcripts and LLM context, plus hard guardrails that block requests for OTPs and passwords",
        "Automatic language switching and TTS failover to keep calls running when a provider fails",
        "Pluggable telephony layer (Exotel, FreJun, EnableX) with WebSocket media streaming and recordings in S3",
        "Post-call transcripts, outcome classification, human-handoff routing, cost tracking and reports"
      ],
      icon: <Mic className="w-6 h-6" />,
      liveUrl: "#"
    },
    {
      title: "AI Life Insurance Underwriting Automation",
      category: "Generative AI",
      description: "Document-to-decision pipeline that classifies and extracts data from underwriting documents with generative AI, validates it against rules, and produces an underwriting analysis for human review.",
      duration: "Jun 2026 - Present",
      status: "Proof of Concept",
      technologies: ["FastAPI", "PostgreSQL", "Google Gemini", "AWS S3", "APScheduler", "React", "Docker", "Nginx"],
      features: [
        "Extracts structured data from 12 underwriting document types (proposal form, Aadhaar, PAN, ITR, salary slip, lab reports and more), redacting PII before every LLM call",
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
      category: "Generative AI",
      description: "AI-powered platform that ingests insurance exposure workbooks (PDF, Excel, Word, scanned images) and extracts structured data using Google Gemini LLM with multi-stage validation, normalization, and quality scoring.",
      duration: "March 2026 - Present",
      status: "In Development",
      technologies: ["FastAPI", "React", "Google Gemini LLM", "PostgreSQL (pgvector)", "AWS S3", "OCR", "sentence-transformers"],
      features: [
        "End-to-end LLM extraction pipeline (Gemini) with ingestion, normalization, and quality-flagged Excel output",
        "Class code assignment via sentence-transformer embeddings + cosine similarity (pgvector) with fuzzy fallback",
        "OCR preprocessing for rotated/skewed/watermarked documents, with PII masking before LLM calls",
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
      category: "Enterprise & Data",
      description: "Full-stack telecom-grade CDR management system enabling large-scale processing of millions of records/day across distributed environments with advanced analytics and intelligence modules.",
      duration: "June 2025 - March 2026",
      status: "In Production",
      technologies: ["Django REST", "ReactJS", "ScyllaDB", "PostgreSQL", "Redis", "Cron Jobs"],
      features: [
        "High-throughput ingestion engine processing millions of CDR records/day into ScyllaDB with batching and validation",
        "ScyllaDB partition and clustering key design with CQL for IP trace lookup, MSISDN/IMEI tracking, and tower trajectory",
        "Sub-second responses with Redis caching and PostgreSQL index tuning",
        "React dashboards with charts, dynamic tables, and telecom investigation workflows"
      ],
      icon: <Shield className="w-6 h-6" />,
      liveUrl: "#"
    },
    {
      title: "Video Management System (VMS)",
      category: "Enterprise & Data",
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
      title: "IEMS – MP Pollution Control Board (Government, Live)",
      category: "Enterprise & Data",
      description: "Integrated Environment Management System: the Madhya Pradesh Pollution Control Board's state-wide online compliance portal for industries, handling 100K+ daily transactions.",
      duration: "June 2024 - March 2026",
      status: "In Production",
      technologies: ["Django REST", "React", "PostgreSQL", "Keycloak", "Celery", "Redis", "MinIO", "OpenShift"],
      features: [
        "Consent to Establish / Operate and authorization workflows with multi-level officer review, tracking, and certificate issuance",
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
      category: "Early Work",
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
      category: "Early Work",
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

  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Work"
          title="Featured Projects"
          subtitle="Generative AI platforms and proofs of concept, a live government portal, and enterprise systems"
        />

        <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => {
            const count = f === 'All' ? projects.length : projects.filter((p) => p.category === f).length;
            const active = filter === f;
            return (
              <button
                key={f}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 border ${
                  active
                    ? 'bg-blue-600 border-blue-600 text-white dark:bg-blue-500 dark:border-blue-500'
                    : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-blue-400 dark:hover:border-blue-500'
                }`}
              >
                {f} <span className={active ? 'text-blue-100' : 'text-gray-400'}>({count})</span>
              </button>
            );
          })}
        </div>

        <div className="reveal grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {visible.map((project) => (
            <article
              key={project.title}
              className="flex flex-col bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/70 dark:border-gray-700/70 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden group"
            >
              <div className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-80" />
              <div className="flex flex-col flex-1 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    {project.icon}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyle(project.status)}`}>
                    {project.status}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>

                <div className="flex items-center text-gray-500 dark:text-gray-400 text-xs mb-3">
                  <Calendar className="w-3.5 h-3.5 mr-1.5 flex-shrink-0" />
                  {project.duration}
                  <span className="mx-2">·</span>
                  {project.category}
                </div>

                <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                <ul className="space-y-1.5 mb-5">
                  {project.features.slice(0, 3).map((feature) => (
                    <li key={feature} className="flex items-start text-sm">
                      <div className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                      <span className="text-gray-600 dark:text-gray-400">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto">
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-md text-xs font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
                    {project.liveUrl !== '#' ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors text-sm font-semibold"
                      >
                        <ExternalLink className="w-4 h-4 mr-1.5" />
                        View Live Portal
                      </a>
                    ) : (
                      <span className="inline-flex items-center text-gray-400 dark:text-gray-500 text-sm font-medium">
                        <Lock className="w-4 h-4 mr-1.5" />
                        Private client work (NDA)
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
