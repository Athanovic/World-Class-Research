import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Check,
  ClipboardList,
  FlaskConical,
  GraduationCap,
  LineChart,
  Smartphone,
} from 'lucide-react';
import {
  SERVICES_DETAILED,
  TECH_INFRASTRUCTURE,
  TECH_PLATFORMS,
  type ServiceDetail,
} from '@/src/data/wcrData';
import { Reveal } from '@/src/components/Reveal';
import { ConversionBand } from '@/src/components/ConversionBand';

const SERVICE_ICONS: Record<ServiceDetail['iconKey'], typeof ClipboardList> = {
  clipboard: ClipboardList,
  chart: LineChart,
  flask: FlaskConical,
  bar: BarChart3,
  smartphone: Smartphone,
  graduation: GraduationCap,
};

export function ServicesPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#102B49] wcr-hero-grid text-white py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-[#9CCB45] mb-3">Our Services</p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] max-w-3xl">
            Full-lifecycle research, evaluation, and digital data capabilities.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            From large-scale household surveys and MERL frameworks to encrypted
            mobile data collection and partner training, every service is
            grounded in field precision and methodological rigor.
          </p>

          {/* In-page quick jump pills */}
          <nav
            aria-label="Service sections"
            className="mt-9 flex flex-wrap gap-2 text-xs sm:text-[13px]"
          >
            {SERVICES_DETAILED.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="px-3.5 py-2 rounded-full bg-white/10 border border-white/15 text-slate-100 hover:bg-white/20 hover:border-[#9CCB45]/60 transition-all whitespace-nowrap"
              >
                <span className="font-mono text-[#9CCB45] mr-1.5">
                  {s.number}
                </span>
                {s.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="bg-white">
        <div className="divide-y divide-[#DCE6EE]">
          {SERVICES_DETAILED.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconKey];
            const isAlt = idx % 2 === 1;
            return (
              <article
                id={service.id}
                key={service.id}
                className={`scroll-mt-24 py-16 sm:py-20 ${
                  isAlt ? 'bg-[#F2F7FA]' : 'bg-white'
                }`}
              >
                <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
                  <Reveal>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                      {/* Left Column: Heading + Summary + Methodology */}
                      <div className="lg:col-span-5">
                        <div className="flex items-center gap-3 mb-5">
                          <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[#102B49] text-[#9CCB45] shrink-0">
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <span className="text-xs font-mono tabular-nums text-[#516274]">
                            Service {service.number}
                          </span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#102B49] leading-snug tracking-tight">
                          {service.title}
                        </h2>
                        <p className="mt-4 text-base text-[#516274] leading-relaxed">
                          {service.summary}
                        </p>

                        <div className="mt-7 pt-6 border-t border-[#DCE6EE]">
                          <h3 className="text-sm font-semibold text-[#102B49] mb-2">
                            Methodology &amp; Execution
                          </h3>
                          <p className="text-sm text-[#516274] leading-relaxed">
                            {service.methodology}
                          </p>
                        </div>

                        <div className="mt-7">
                          <Link
                            to="/contact"
                            state={{ areaOfInterest: service.title }}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-[#102B49] hover:text-[#247EAD] transition-colors"
                          >
                            <span>Discuss a {service.title.toLowerCase()} engagement</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>

                      {/* Right Column: Capabilities & Applications */}
                      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div
                          className={`p-7 border border-[#DCE6EE] ${
                            isAlt ? 'bg-white' : 'bg-[#F7FAFC]'
                          }`}
                        >
                          <h3 className="text-sm font-semibold text-[#102B49] pb-3 border-b border-[#DCE6EE]">
                            Core Capabilities
                          </h3>
                          <ul className="mt-4 space-y-3">
                            {service.capabilities.map((cap) => (
                              <li
                                key={cap}
                                className="flex items-start gap-2.5 text-sm text-[#172638]"
                              >
                                <Check
                                  className="w-4 h-4 text-[#567919] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{cap}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div
                          className={`p-7 border border-[#DCE6EE] ${
                            isAlt ? 'bg-white' : 'bg-[#F7FAFC]'
                          }`}
                        >
                          <h3 className="text-sm font-semibold text-[#102B49] pb-3 border-b border-[#DCE6EE]">
                            Potential Applications
                          </h3>
                          <ul className="mt-4 space-y-3">
                            {service.applications.map((app) => (
                              <li
                                key={app}
                                className="flex items-start gap-2.5 text-sm text-[#516274]"
                              >
                                <span
                                  className="w-1.5 h-1.5 rounded-full bg-[#247EAD] shrink-0 mt-2"
                                  aria-hidden="true"
                                />
                                <span>{app}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Platforms & Infrastructure Summary */}
      <section className="py-16 sm:py-20 bg-white border-t border-[#DCE6EE]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-sm font-semibold text-[#247EAD] mb-2">
                  Supporting Technology
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#102B49]">
                  Standardized platforms &amp; secure field infrastructure
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#516274] leading-relaxed">
                  Every assignment is supported by WCR&apos;s digital devices,
                  cloud encryption, audio validation, and live quality checks.
                </p>
              </div>
              <div className="lg:col-span-7 space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {TECH_PLATFORMS.map((p) => (
                    <div
                      key={p.name}
                      className="p-4 bg-[#F2F7FA] border border-[#DCE6EE]"
                    >
                      <p className="text-sm font-bold text-[#102B49]">{p.name}</p>
                      <p className="text-xs text-[#516274] mt-0.5">{p.category}</p>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {TECH_INFRASTRUCTURE.map((item) => (
                    <div
                      key={item.title}
                      className="p-4 border border-[#DCE6EE] bg-white"
                    >
                      <p className="text-sm font-semibold text-[#102B49]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs text-[#516274] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ConversionBand
        headline="Need a Tailored Research Methodology?"
        description="Share your assignment objectives, target geography, and timeline. Our team will recommend an appropriate survey, MERL, or analytical design."
        ctaLabel="Request a Consultation"
      />
    </div>
  );
}
