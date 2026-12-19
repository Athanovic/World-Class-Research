import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  ClipboardList,
  FlaskConical,
  GraduationCap,
  Headphones,
  Layers,
  LineChart,
  Lock,
  MonitorCheck,
  Pause,
  Play,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {
  COMPANY_INFO,
  CORE_CAPABILITIES,
  KEY_DIFFERENTIATORS,
  PROJECTS,
  TEAM_MEMBERS,
  TECH_INFRASTRUCTURE,
  TECH_PLATFORMS,
  VERIFIED_METRICS,
  type CoreCapability,
} from '@/src/data/wcrData';
import { Counter } from '@/src/components/Counter';
import { Reveal } from '@/src/components/Reveal';
import { SafeImage } from '@/src/components/SafeImage';
import { AfricaMap } from '@/src/components/AfricaMap';
import { ConversionBand } from '@/src/components/ConversionBand';

const CAPABILITY_ICONS: Record<CoreCapability['iconKey'], typeof ClipboardList> = {
  clipboard: ClipboardList,
  chart: LineChart,
  flask: FlaskConical,
  layers: Layers,
  bar: BarChart3,
  headset: Headphones,
  graduation: GraduationCap,
};

const INFRA_ICONS = [Smartphone, Lock, MonitorCheck, ShieldCheck];

const HERO_HIGHLIGHTS = [
  {
    eyebrow: 'Kenya Coverage',
    value: '47 Counties',
    detail: 'Direct nationwide field teams covering urban, peri-urban, and rural communities.',
  },
  {
    eyebrow: 'Continental Reach',
    value: '15+ Countries',
    detail: 'Direct deployment and vetted local research partnerships across Africa.',
  },
  {
    eyebrow: 'Digital Fleet',
    value: '350+ Devices',
    detail: 'Offline-ready tablets synchronized to encrypted cloud servers with live QA.',
  },
  {
    eyebrow: 'Field Operations',
    value: '500+ Personnel',
    detail: 'Trained enumerators, supervisors, moderators, and 50 CATI call centre agents.',
  },
];

const CLIENT_LOGOS = [
  { name: 'IOM', src: '/images/clients/iom.png' },
  { name: 'IFC', src: '/images/clients/ifc.png' },
  { name: 'Safaricom Foundation', src: '/images/clients/safaricom.png' },
  { name: 'MTN', src: '/images/clients/mtn.png' },
];

export function HomePage() {
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  // Automated hero spotlight rotation
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || heroPaused) return;
    const timer = window.setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_HIGHLIGHTS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, heroPaused]);

  // Automated "Why WCR?" interactive showcase rotation
  const [diffIdx, setDiffIdx] = useState(0);
  const [diffPaused, setDiffPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || diffPaused) return;
    const timer = window.setInterval(() => {
      setDiffIdx((prev) => (prev + 1) % KEY_DIFFERENTIATORS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, diffPaused]);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const previewTeam = TEAM_MEMBERS.slice(0, 4);
  const activeDiff = KEY_DIFFERENTIATORS[diffIdx];
  const activeHero = HERO_HIGHLIGHTS[heroIdx];

  return (
    <div>
      {/* HERO SECTION */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-[#102B49] text-white min-h-[600px] lg:min-h-[660px] flex items-center"
      >
        <motion.div
          style={prefersReducedMotion ? undefined : { y: bgY }}
          className="absolute inset-0 -top-6 -bottom-6"
          aria-hidden="true"
        >
          <SafeImage
            src="/images/photos/hero-team.jpg"
            alt=""
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E34]/95 via-[#102B49]/84 to-[#102B49]/48" />
          <div className="absolute inset-0 wcr-hero-grid" />
        </motion.div>

        <div className="relative z-10 max-w-[1320px] w-full mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-8"
            >
              <p className="text-sm font-medium text-[#9CCB45] mb-4">
                World-Class Research Limited · Nairobi, Kenya
              </p>
              <h1 className="text-[clamp(2.35rem,5vw,4.1rem)] font-bold leading-[1.06] tracking-[-0.035em] text-white">
                Turning Data Into Decisions That Drive Africa Forward.
              </h1>
              <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                World-Class Research delivers credible data, rigorous research
                and actionable insights that empower organizations, inform
                policy and drive meaningful change across Africa.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/services"
                  className="wcr-btn-primary px-6 py-3.5 text-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Explore Our Capabilities</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-white/10 backdrop-blur-md border border-white/25 hover:bg-white/18 hover:border-white/50 transition-all whitespace-nowrap active:scale-[0.98]"
                >
                  <span>Discover Our Work</span>
                </Link>
              </div>
            </motion.div>

            {/* Automated Spotlight Card */}
            <div
              className="lg:col-span-4"
              onMouseEnter={() => setHeroPaused(true)}
              onMouseLeave={() => setHeroPaused(false)}
            >
              <div className="rounded-2xl wcr-glass-dark border border-white/15 p-6 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.45)]">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-medium text-[#9CCB45]">
                    {activeHero.eyebrow}
                  </span>
                  <button
                    type="button"
                    onClick={() => setHeroPaused((p) => !p)}
                    aria-label={heroPaused ? 'Resume auto-rotation' : 'Pause auto-rotation'}
                    className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                  >
                    {heroPaused ? (
                      <Play className="w-3 h-3" aria-hidden="true" />
                    ) : (
                      <Pause className="w-3 h-3" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="min-h-[104px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={heroIdx}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="text-3xl font-bold text-white tabular-nums tracking-tight">
                        {activeHero.value}
                      </div>
                      <p className="mt-2 text-sm text-slate-200/90 leading-relaxed">
                        {activeHero.detail}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Progress Indicator Bars */}
                <div className="mt-5 grid grid-cols-4 gap-2">
                  {HERO_HIGHLIGHTS.map((item, i) => {
                    const isCurrent = i === heroIdx;
                    return (
                      <button
                        key={item.eyebrow}
                        type="button"
                        onClick={() => setHeroIdx(i)}
                        aria-label={`Show ${item.eyebrow}`}
                        className="h-1 rounded-full bg-white/20 overflow-hidden"
                      >
                        {isCurrent ? (
                          <span
                            key={`${heroIdx}-${heroPaused}`}
                            style={{
                              animationDuration: '4500ms',
                              animationPlayState: heroPaused ? 'paused' : 'running',
                            }}
                            className="block h-full w-full bg-[#9CCB45] wcr-progress-fill"
                          />
                        ) : (
                          <span
                            className={`block h-full ${
                              i < heroIdx ? 'w-full bg-white/55' : 'w-0'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* A. TRUST & CREDIBILITY STRIP */}
      <section
        aria-label="Verified operational metrics"
        className="relative z-20 max-w-[1320px] mx-auto px-5 sm:px-8 -mt-6 sm:-mt-8"
      >
        <div className="rounded-2xl bg-white border border-[#DCE6EE] shadow-[0_18px_44px_-22px_rgba(16,43,73,0.18)] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 lg:divide-x divide-[#EEF3F7] overflow-hidden">
          {VERIFIED_METRICS.map((metric) => (
            <div key={metric.label} className="py-6 px-5 text-left">
              <div className="text-2xl sm:text-[30px] font-bold text-[#102B49] leading-none tracking-tight">
                <Counter
                  value={metric.value}
                  suffix={metric.suffix}
                  isYear={metric.isYear}
                />
              </div>
              <p className="mt-2 text-xs font-semibold text-[#172638]">
                {metric.label}
              </p>
              <p className="mt-0.5 text-[11.5px] text-[#516274]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* AUTOMATED CLIENT & PLATFORM MARQUEE */}
      <section
        aria-label="Trusted clients and platforms"
        className="py-12 border-b border-[#EEF3F7] bg-white overflow-hidden"
      >
        <div className="wcr-marquee-wrap wcr-marquee-mask max-w-[1320px] mx-auto">
          <div className="wcr-marquee-track items-center gap-12 px-6">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1 ? 'true' : undefined}
                className="flex items-center gap-12 shrink-0"
              >
                {CLIENT_LOGOS.map((client) => (
                  <div
                    key={`${dup}-${client.name}`}
                    className="h-10 flex items-center opacity-80 hover:opacity-100 transition-opacity"
                  >
                    <img
                      src={client.src}
                      alt={client.name}
                      className="h-8 w-auto max-w-[130px] object-contain"
                    />
                  </div>
                ))}
                <span className="text-[#CBD8E3] select-none" aria-hidden="true">
                  |
                </span>
                {TECH_PLATFORMS.map((platform) => (
                  <span
                    key={`${dup}-${platform.name}`}
                    className="text-sm font-semibold text-[#516274] hover:text-[#102B49] transition-colors whitespace-nowrap"
                  >
                    {platform.name}
                  </span>
                ))}
                <span className="text-[#CBD8E3] select-none" aria-hidden="true">
                  |
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B. SIMPLE EDITORIAL INTRO */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#247EAD] mb-3">
                About World-Class Research
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#102B49] leading-[1.1] tracking-tight">
                Field precision and analytical depth across Africa.
              </h2>
              <p className="mt-5 text-base sm:text-[17px] text-[#516274] leading-relaxed">
                {COMPANY_INFO.overview}
              </p>
              <p className="mt-6 text-xs text-[#516274] leading-relaxed">
                <strong className="text-[#102B49]">Compliance:</strong> Reg. No.{' '}
                {COMPANY_INFO.registrationNumber} · NACOSTI Authorized · ODPC
                Registered · MSRA Member
              </p>
              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#102B49] hover:text-[#247EAD] transition-colors"
                >
                  <span>Read our corporate profile</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden bg-[#F2F7FA] aspect-[4/3] shadow-[0_24px_60px_-28px_rgba(16,43,73,0.28)]">
                <SafeImage
                  src="/images/photos/about-women.jpg"
                  alt="Senior WCR research specialists reviewing survey findings on a tablet"
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* C. CORE CAPABILITIES — MODERN BENTO */}
      <section className="py-20 sm:py-24 bg-[#F2F7FA] wcr-dot-surface border-y border-[#DCE6EE]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#247EAD] mb-2">
                  Core Capabilities
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#102B49] leading-[1.12] tracking-tight">
                  Seven capabilities built for confident decisions.
                </h2>
              </div>
              <Link
                to="/services"
                className="wcr-btn-navy px-5 py-2.5 text-sm whitespace-nowrap shrink-0"
              >
                <span>All Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_CAPABILITIES.map((cap, idx) => {
              const Icon = CAPABILITY_ICONS[cap.iconKey];
              const isMarquee = idx === 0;
              return (
                <Reveal
                  key={cap.number}
                  delay={Math.min(idx * 0.04, 0.2)}
                  className={isMarquee ? 'md:col-span-2' : ''}
                >
                  <Link
                    to={`/services#${cap.serviceId}`}
                    className={`group h-full flex flex-col justify-between p-7 rounded-2xl transition-all duration-300 ${
                      isMarquee
                        ? 'bg-[#102B49] text-white border border-[#102B49] hover:-translate-y-1 hover:shadow-[0_24px_48px_-18px_rgba(16,43,73,0.45)] wcr-hero-grid'
                        : 'wcr-card'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                            isMarquee
                              ? 'bg-white/10 text-[#9CCB45]'
                              : 'bg-[#F2F7FA] text-[#247EAD] group-hover:bg-[#102B49] group-hover:text-[#9CCB45]'
                          }`}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span
                          className={`text-xs font-mono tabular-nums ${
                            isMarquee ? 'text-slate-300' : 'text-[#516274]'
                          }`}
                        >
                          {cap.number}
                        </span>
                      </div>
                      <h3
                        className={`text-lg sm:text-[19px] font-bold leading-snug ${
                          isMarquee ? 'text-white max-w-md' : 'text-[#102B49]'
                        }`}
                      >
                        {cap.title}
                      </h3>
                      <p
                        className={`mt-2.5 text-sm leading-relaxed ${
                          isMarquee ? 'text-slate-300 max-w-lg' : 'text-[#516274]'
                        }`}
                      >
                        {cap.shortDescription}
                      </p>
                    </div>
                    <div
                      className={`mt-6 inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isMarquee
                          ? 'text-[#9CCB45]'
                          : 'text-[#247EAD] group-hover:text-[#102B49]'
                      }`}
                    >
                      <span>Explore</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. AUTOMATED INTERACTIVE DIFFERENTIATOR SHOWCASE */}
      <section
        className="py-20 sm:py-24 bg-white"
        onMouseEnter={() => setDiffPaused(true)}
        onMouseLeave={() => setDiffPaused(false)}
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#247EAD] mb-2">
                  Why World-Class Research
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#102B49] tracking-tight">
                  Five reasons institutions trust WCR.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDiffPaused((p) => !p)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-[#102B49] bg-[#F2F7FA] border border-[#DCE6EE] hover:border-[#247EAD] transition-colors shrink-0 self-start sm:self-auto"
              >
                {diffPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Resume tour</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Auto-playing</span>
                  </>
                )}
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Selector Tabs */}
            <div className="lg:col-span-5 flex flex-col gap-2.5">
              {KEY_DIFFERENTIATORS.map((item, idx) => {
                const isActive = idx === diffIdx;
                return (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() => setDiffIdx(idx)}
                    className={`relative text-left p-5 rounded-2xl border overflow-hidden transition-all duration-200 ${
                      isActive
                        ? 'bg-[#F2F7FA] border-[#247EAD]/50 shadow-[0_8px_24px_-14px_rgba(16,43,73,0.18)]'
                        : 'bg-white border-[#EEF3F7] hover:border-[#DCE6EE] hover:bg-[#F7FAFC]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs font-mono tabular-nums font-semibold ${
                          isActive ? 'text-[#567919]' : 'text-[#516274]'
                        }`}
                      >
                        {item.number}
                      </span>
                      <span
                        className={`text-[15.5px] font-bold ${
                          isActive ? 'text-[#102B49]' : 'text-[#445669]'
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>
                    {isActive && (
                      <p className="mt-2.5 pl-7 text-sm text-[#516274] leading-relaxed">
                        {item.description}
                      </p>
                    )}
                    {isActive && (
                      <span
                        key={`${diffIdx}-${diffPaused}`}
                        style={{
                          animationDuration: '5500ms',
                          animationPlayState: diffPaused ? 'paused' : 'running',
                        }}
                        className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#9CCB45] wcr-progress-fill"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Crossfading Media Stage */}
            <div className="lg:col-span-7">
              <div className="relative h-full min-h-[320px] lg:min-h-[430px] rounded-3xl overflow-hidden bg-[#102B49] shadow-[0_24px_60px_-28px_rgba(16,43,73,0.3)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDiff.number}
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <SafeImage
                      src={activeDiff.image}
                      alt={activeDiff.imageAlt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E34]/85 via-[#0B1E34]/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9 text-white">
                      <span className="text-xs font-mono text-[#9CCB45]">
                        {activeDiff.number} / 05
                      </span>
                      <h3 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
                        {activeDiff.title}
                      </h3>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. FEATURED PROJECTS */}
      <section className="py-20 sm:py-24 bg-[#F2F7FA] border-y border-[#DCE6EE]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#247EAD] mb-2">
                  Featured Projects
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#102B49] tracking-tight">
                  Work delivered for global and regional partners.
                </h2>
              </div>
              <Link
                to="/projects"
                className="wcr-btn-navy px-5 py-2.5 text-sm whitespace-nowrap shrink-0"
              >
                <span>View All Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.04}>
                <Link
                  to={`/projects?project=${project.id}`}
                  className="wcr-card group h-full flex flex-col p-6"
                >
                  <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-[#EEF3F7] min-h-[56px]">
                    {project.clientLogo ? (
                      <img
                        src={project.clientLogo}
                        alt={project.client}
                        className="h-8 max-w-[140px] object-contain object-left"
                      />
                    ) : (
                      <span className="text-sm font-bold text-[#102B49]">
                        {project.clientShort}
                      </span>
                    )}
                    <span className="text-xs font-mono tabular-nums text-[#516274]">
                      {project.year}
                    </span>
                  </div>

                  <p className="text-xs text-[#516274]">{project.geography}</p>
                  <h3 className="mt-2 text-lg font-bold text-[#102B49] leading-snug group-hover:text-[#247EAD] transition-colors">
                    {project.assignment}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#516274] leading-relaxed flex-1">
                    {project.summary}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[#EEF3F7] flex items-center justify-between text-xs font-semibold text-[#102B49]">
                    <span>Read case study</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#247EAD] transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* F. GEOGRAPHIC PRESENCE */}
      <section className="py-20 sm:py-24 bg-[#102B49] wcr-hero-grid text-white">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#9CCB45] mb-3">
                Geographic Presence
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-[1.12] tracking-tight">
                Nationwide in Kenya. Connected across Africa.
              </h2>
              <p className="mt-5 text-base text-slate-300 leading-relaxed">
                From our Nairobi headquarters, WCR deploys trained teams across
                all 47 counties in Kenya and executes regional studies across
                15+ African countries with vetted local partners.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 pt-6 border-t border-white/15">
                <div>
                  <div className="text-3xl font-bold text-white tabular-nums">
                    47
                  </div>
                  <p className="mt-1 text-xs text-slate-300">
                    Kenyan counties covered
                  </p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#9CCB45] tabular-nums">
                    15+
                  </div>
                  <p className="mt-1 text-xs text-slate-300">
                    African countries reached
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  to="/our-reach"
                  className="wcr-btn-primary px-6 py-3.5 text-sm"
                >
                  <span>Explore Our Reach</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="max-w-[540px] mx-auto rounded-3xl bg-white/[0.04] border border-white/10 p-6 sm:p-8 backdrop-blur-sm">
                <AfricaMap darkSurface compact />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* G. TECHNOLOGY & INFRASTRUCTURE */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#247EAD] mb-2">
                Technology &amp; Infrastructure
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#102B49] tracking-tight">
                Digital systems engineered for accuracy.
              </h2>
              <div className="mt-8 rounded-3xl overflow-hidden aspect-[16/10] bg-[#F2F7FA] shadow-[0_24px_56px_-28px_rgba(16,43,73,0.28)]">
                <SafeImage
                  src="/images/photos/tech-device.jpg"
                  alt="Researcher operating a digital data collection device"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TECH_INFRASTRUCTURE.map((item, idx) => {
                  const Icon = INFRA_ICONS[idx % INFRA_ICONS.length];
                  return (
                    <div
                      key={item.title}
                      className="wcr-card p-6 bg-[#F7FAFC]"
                    >
                      <div className="w-9 h-9 rounded-xl bg-white border border-[#DCE6EE] flex items-center justify-center text-[#247EAD] mb-4">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <h3 className="text-sm font-bold text-[#102B49]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#516274] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                {TECH_PLATFORMS.map((platform) => (
                  <span
                    key={platform.name}
                    className="px-3 py-1.5 rounded-full bg-[#F2F7FA] border border-[#DCE6EE] text-xs font-semibold text-[#102B49]"
                  >
                    {platform.name}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs text-[#516274]">
                &ldquo;Strata&rdquo; is listed as written in the WCR Corporate
                Profile 2026 pending confirmation.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* H. TEAM PREVIEW */}
      <section className="py-20 sm:py-24 bg-[#F2F7FA] border-t border-[#DCE6EE]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#247EAD] mb-2">
                  Our Team
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#102B49] tracking-tight">
                  Researchers, statisticians, and field leaders.
                </h2>
              </div>
              <Link
                to="/team"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#102B49] hover:text-[#247EAD] transition-colors shrink-0"
              >
                <span>Meet Our Team</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {previewTeam.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 0.04}>
                <div className="wcr-card h-full p-6 flex flex-col">
                  <div className="w-20 h-20 rounded-full overflow-hidden ring-2 ring-[#EEF3F7] bg-[#F2F7FA] shrink-0">
                    <SafeImage
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <h3 className="mt-5 text-base font-bold text-[#102B49]">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-[#247EAD]">
                    {member.role}
                  </p>
                  <p className="mt-2 text-xs text-[#516274] leading-relaxed">
                    {member.qualification}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ConversionBand />
    </div>
  );
}
