import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  FileCheck2,
  MapPin,
  Pause,
  Play,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import {
  FIELD_ROLES,
  REACH_COUNTRIES,
  type CountryReach,
} from '@/src/data/wcrData';
import { AfricaMap } from '@/src/components/AfricaMap';
import { Reveal } from '@/src/components/Reveal';
import { SafeImage } from '@/src/components/SafeImage';
import { ConversionBand } from '@/src/components/ConversionBand';

const PARTNER_STANDARDS = [
  {
    icon: FileCheck2,
    title: 'Thorough Partner Vetting',
    description:
      'Every local research partner undergoes capability assessments, data protection evaluations, and pilot testing where applicable.',
  },
  {
    icon: Users,
    title: 'WCR Training & Methodological Protocols',
    description:
      'Selected partners receive WCR’s in-house training and are required to follow detailed field supervision and methodological protocols.',
  },
  {
    icon: ShieldCheck,
    title: 'Formal Agreements & NDAs',
    description:
      'All cross-market collaborations are governed by formal partnership agreements and non-disclosure agreements (NDAs) defining roles, accountability, and data protection standards.',
  },
];

export function OurReachPage() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [autoTour, setAutoTour] = useState(!prefersReducedMotion);

  const selectedCountry: CountryReach = REACH_COUNTRIES[selectedIndex];

  useEffect(() => {
    if (!autoTour || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setSelectedIndex((prev) => (prev + 1) % REACH_COUNTRIES.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [autoTour, prefersReducedMotion]);

  const handleSelectCountry = (country: CountryReach) => {
    const idx = REACH_COUNTRIES.findIndex(
      (c) => c.isoNumeric === country.isoNumeric
    );
    if (idx !== -1) {
      setSelectedIndex(idx);
      setAutoTour(false);
    }
  };

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#102B49] wcr-hero-grid text-white py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-[#9CCB45] mb-3">Our Reach</p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] max-w-3xl">
            Rooted across all 47 counties in Kenya. Active in 15+ African countries.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            WCR combines direct nationwide field teams in Kenya with a vetted
            network of reputable local research partners across sub-Saharan
            Africa—delivering cultural relevance and operational efficiency.
          </p>
        </div>
      </section>

      {/* Interactive Africa Map & Directory */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-6">
              <div className="p-5 sm:p-7 rounded-3xl bg-[#F7FAFC] border border-[#DCE6EE] shadow-[0_18px_44px_-24px_rgba(16,43,73,0.16)]">
                <AfricaMap
                  selectedIso={selectedCountry.isoNumeric}
                  onSelectCountry={(c) => {
                    if (c) handleSelectCountry(c);
                  }}
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                <p className="text-sm font-semibold text-[#247EAD]">
                  African Research Footprint
                </p>
                <button
                  type="button"
                  onClick={() => setAutoTour((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#F2F7FA] border border-[#DCE6EE] text-[#102B49] hover:border-[#247EAD] transition-colors"
                >
                  {autoTour ? (
                    <>
                      <Pause className="w-3 h-3" aria-hidden="true" />
                      <span>Auto-tour on</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3" aria-hidden="true" />
                      <span>Start auto-tour</span>
                    </>
                  )}
                </button>
              </div>
              <h2 className="text-3xl font-bold text-[#102B49] tracking-tight">
                Select a market to inspect WCR&apos;s footprint.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#516274] leading-relaxed">
                WCR has conducted research in over 15 African countries. The 12
                countries below are explicitly named in the Corporate Profile
                2026. In markets where WCR does not maintain a permanent
                physical office, assignments are delivered through vetted local
                research partnerships.
              </p>

              {/* Interactive Country Selector Grid */}
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {REACH_COUNTRIES.map((country) => {
                  const isActive =
                    selectedCountry.isoNumeric === country.isoNumeric;
                  return (
                    <button
                      key={country.isoNumeric}
                      type="button"
                      onClick={() => handleSelectCountry(country)}
                      className={`text-left px-3.5 py-3 rounded-xl border transition-all duration-200 text-sm ${
                        isActive
                          ? 'bg-[#102B49] border-[#102B49] text-white shadow-[0_8px_20px_-8px_rgba(16,43,73,0.4)] -translate-y-0.5'
                          : 'bg-white border-[#DCE6EE] text-[#172638] hover:border-[#247EAD] hover:bg-[#F7FAFC]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold truncate">
                          {country.name}
                        </span>
                        {country.status === 'hq' && (
                          <span
                            className={`text-[11px] font-medium shrink-0 ${
                              isActive ? 'text-[#9CCB45]' : 'text-[#567919]'
                            }`}
                          >
                            HQ
                          </span>
                        )}
                      </div>
                      <p
                        className={`text-[11px] mt-0.5 truncate ${
                          isActive ? 'text-slate-300' : 'text-[#516274]'
                        }`}
                      >
                        {country.region}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="relative overflow-hidden mt-6 p-5 rounded-2xl bg-[#F2F7FA] border border-[#DCE6EE]">
                <div className="flex items-center gap-2 text-sm font-bold text-[#102B49]">
                  <MapPin className="w-4 h-4 text-[#247EAD]" aria-hidden="true" />
                  <span>{selectedCountry.name}</span>
                  <span className="text-xs font-normal text-[#516274]">
                    ·{' '}
                    {selectedCountry.status === 'hq'
                      ? 'Headquarters & Nationwide Coverage'
                      : 'Named Research Market'}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#516274] leading-relaxed">
                  {selectedCountry.note}
                </p>
                {autoTour && !prefersReducedMotion && (
                  <span
                    key={selectedIndex}
                    style={{ animationDuration: '3800ms' }}
                    className="block absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#9CCB45] wcr-progress-fill"
                    aria-hidden="true"
                  />
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Kenya Nationwide Coverage */}
      <section className="py-20 sm:py-24 bg-[#F2F7FA] border-y border-[#DCE6EE]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#567919] mb-2">
                Kenya · Headquarters
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#102B49] leading-[1.15] tracking-tight">
                Nationwide coverage across all 47 counties.
              </h2>
              <p className="mt-4 text-base text-[#516274] leading-relaxed">
                WCR maintains experienced field teams deployed across every
                county in Kenya. This nationwide reach enables rapid
                mobilization, cultural relevance, and consistent supervision for
                urban, peri-urban, and remote rural data collection.
              </p>

              <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 pt-6 border-t border-[#DCE6EE]">
                {FIELD_ROLES.map((role) => (
                  <div
                    key={role}
                    className="flex items-center gap-2 text-sm font-medium text-[#102B49]"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#247EAD] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{role}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="h-full min-h-[320px] overflow-hidden bg-white border border-[#DCE6EE]">
                <SafeImage
                  src="/images/photos/office-research.jpg"
                  alt="WCR research team coordinating nationwide field data operations"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Regional Partnership Governance */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-semibold text-[#247EAD] mb-2">
                Cross-Market Quality Governance
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#102B49] tracking-tight">
                Consistent standards across every operational region.
              </h2>
              <p className="mt-3 text-base text-[#516274] leading-relaxed">
                Where WCR operates through local partners rather than a permanent
                office, strict governance ensures identical methodological rigor,
                cultural sensitivity, and data protection.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PARTNER_STANDARDS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="h-full p-7 bg-[#F7FAFC] border border-[#DCE6EE]">
                    <Icon
                      className="w-6 h-6 text-[#247EAD] mb-5"
                      aria-hidden="true"
                    />
                    <h3 className="text-lg font-bold text-[#102B49]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#516274] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <ConversionBand
        headline="Planning a Multi-Country or County-Wide Study?"
        description="Speak with WCR’s operations team about mobilization timelines, field authorization, and regional partnership coverage."
        ctaLabel="Discuss Your Coverage Needs"
      />
    </div>
  );
}
