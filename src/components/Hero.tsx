import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { getExperienceText } from '../utils/dateUtils';

const resumeUrl = import.meta.env.VITE_RESUME_URL || "#";

const WhatsAppIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
  </svg>
);

const Hero = () => {
  const experienceYears = getExperienceText();

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const systems = [
    { name: 'voice-agent', flow: 'STT → LLM → TTS', meta: 'multilingual outbound calls', status: 'in dev' },
    { name: 'underwriting', flow: '12 doc types → rules → review', meta: 'life insurance', status: 'in dev' },
    { name: 'pii-guard', flow: 'mask → LLM → restore', meta: 'no PII to third-party LLMs', status: 'in dev' },
    { name: 'iems · mppcb', flow: 'consent & authorization portal', meta: '100K+ tx/day · 99.9% uptime', status: 'live' },
  ];

  const socials = [
    { href: 'https://github.com/NareshRaja007', label: 'GitHub', icon: <Github size={20} />, external: true },
    { href: 'https://www.linkedin.com/in/nareshraja7/', label: 'LinkedIn', icon: <Linkedin size={20} />, external: true },
    { href: 'mailto:nandhu.naresh007@gmail.com', label: 'Email', icon: <Mail size={20} />, external: false },
    { href: 'tel:+918675053544', label: 'Phone', icon: <Phone size={20} />, external: false },
    {
      href: 'https://wa.me/918675053544?text=Hi%20Nareshraja%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20potential%20opportunity%20with%20you.',
      label: 'WhatsApp',
      icon: <WhatsAppIcon size={20} />,
      external: true,
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16 bg-white dark:bg-gray-950"
    >
      {/* Background: fine grid fading out, one soft accent glow */}
      <div className="absolute inset-0 bg-grid mask-fade pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[48rem] h-[28rem] rounded-full bg-blue-500/10 dark:bg-blue-500/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: identity and pitch */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur px-3.5 py-1.5 mb-7 font-mono text-xs text-gray-600 dark:text-gray-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Senior Software Engineer @ iNube
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-gray-900 dark:text-white mb-6">
              Nareshraja N K
              <span className="block mt-3 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-gray-500 dark:text-gray-400">
                Backend &amp; <span className="text-blue-600 dark:text-blue-400">Generative AI</span> Engineer
              </span>
            </h1>

            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto lg:mx-0 mb-6 leading-relaxed">
              I build backend and Generative AI platforms: real-time voice agents, LLM document pipelines
              with PII protection, and a state government's live compliance portal. {experienceYears} building with
              Python, FastAPI, Django and Gemini.
            </p>

            <div className="flex items-center justify-center lg:justify-start text-sm text-gray-500 dark:text-gray-400 mb-9">
              <MapPin className="w-4 h-4 mr-1.5 flex-shrink-0" />
              Bangalore / Chennai / Remote
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start items-center mb-9">
              <button
                onClick={() => scrollToSection('projects')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-200 text-white dark:text-gray-900 px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
              >
                View my work
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Nareshraja_Resume.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-gray-300 dark:border-gray-700 hover:border-gray-900 dark:hover:border-gray-300 text-gray-900 dark:text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
              >
                <Download className="w-4 h-4" />
                Download resume
              </a>
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto px-6 py-3 rounded-lg font-semibold text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
              >
                Get in touch
              </button>
            </div>

            <div className="flex justify-center lg:justify-start gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  title={s.label}
                  {...(s.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-300 dark:hover:border-blue-700 transition-colors duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right: a terminal-style card of systems running in production */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/90 dark:bg-gray-900/90 backdrop-blur shadow-2xl shadow-blue-500/5 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200 dark:border-gray-800">
                <span className="w-3 h-3 rounded-full bg-red-400/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
                <span className="w-3 h-3 rounded-full bg-green-400/80" />
                <span className="ml-3 font-mono text-xs text-gray-500 dark:text-gray-400">~/systems</span>
              </div>
              <ul className="divide-y divide-gray-100 dark:divide-gray-800 font-mono text-sm">
                {systems.map((sys) => (
                  <li key={sys.name} className="px-5 py-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-semibold text-gray-900 dark:text-white">{sys.name}</span>
                      <span className={`inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider ${sys.status === 'live' ? 'text-green-600 dark:text-green-400' : 'text-amber-600 dark:text-amber-400'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${sys.status === 'live' ? 'bg-green-500' : 'bg-amber-500'}`} />
                        {sys.status}
                      </span>
                    </div>
                    <div className="mt-1 text-blue-600 dark:text-blue-400">{sys.flow}</div>
                    <div className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{sys.meta}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex justify-center mt-16">
          <button
            onClick={scrollToAbout}
            className="animate-bounce text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
            aria-label="Scroll to About"
          >
            <ArrowDown size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
