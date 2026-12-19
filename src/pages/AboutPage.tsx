import {
  Award,
  CheckCircle2,
  Lightbulb,
  Shield,
  Target,
  Users,
} from 'lucide-react';
import {
  COMPANY_INFO,
  COMPLIANCE_ITEMS,
  CORE_VALUES,
  KEY_DIFFERENTIATORS,
  type CoreValue,
} from '@/src/data/wcrData';
import { Reveal } from '@/src/components/Reveal';
import { SafeImage } from '@/src/components/SafeImage';
import { ConversionBand } from '@/src/components/ConversionBand';

const VALUE_ICONS: Record<CoreValue['iconKey'], typeof Shield> = {
  shield: Shield,
  award: Award,
  target: Target,
  lightbulb: Lightbulb,
  users: Users,
};

export function AboutPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#102B49] wcr-hero-grid text-white py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-[#9CCB45] mb-3">About Us</p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] max-w-3xl">
            Evidence-based research rooted in Africa, executed to international standards.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            World-Class Research Limited (WCR) brings together local context,
            rigorous methodology, and modern digital systems to support policy,
            programming, and institutional decisions.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#247EAD] mb-3">
                Company Overview
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#102B49] leading-[1.12] tracking-tight">
                Full-service research and consulting since 2017.
              </h2>
              <p className="mt-5 text-base text-[#516274] leading-relaxed">
                {COMPANY_INFO.overview}
              </p>
              <p className="mt-4 text-base text-[#516274] leading-relaxed">
                Recognized for excellence, WCR delivers insights that are not
                only high-quality and timely, but also practical for
                decision-making across healthcare, finance, agriculture,
                environment, migration, digital safety, and consumer sectors.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-6 pt-6 border-t border-[#DCE6EE]">
                <div>
                  <div className="text-2xl font-bold text-[#102B49] tabular-nums">
                    2017
                  </div>
                  <p className="text-xs text-[#516274] mt-1">
                    Year established in Nairobi
                  </p>
                </div>
                <div>
                  <div className="font-bold text-[#102B49] font-mono text-lg sm:text-xl mt-0.5">
                    {COMPANY_INFO.registrationNumber}
                  </div>
                  <p className="text-xs text-[#516274] mt-1">
                    Registrar of Companies, Kenya
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="h-full min-h-[340px] rounded-3xl overflow-hidden bg-[#F2F7FA] shadow-[0_24px_60px_-28px_rgba(16,43,73,0.28)]">
                <SafeImage
                  src="/images/photos/about-women.jpg"
                  alt="WCR research consultants reviewing project findings on a digital tablet"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-20 bg-[#F2F7FA] border-y border-[#DCE6EE]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal>
              <div className="wcr-card h-full p-8 sm:p-10 rounded-3xl">
                <p className="text-sm font-semibold text-[#567919] mb-3">
                  Our Mission
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#102B49] leading-snug">
                  &ldquo;{COMPANY_INFO.mission}&rdquo;
                </h2>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full p-8 sm:p-10 rounded-3xl bg-[#102B49] wcr-hero-grid text-white border border-[#102B49] shadow-[0_18px_44px_-22px_rgba(16,43,73,0.45)]">
                <p className="text-sm font-semibold text-[#9CCB45] mb-3">
                  Our Vision
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                  &ldquo;{COMPANY_INFO.vision}&rdquo;
                </h2>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-semibold text-[#247EAD] mb-3">
                Core Values
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#102B49] tracking-tight">
                Principles that guide every study and partnership.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CORE_VALUES.map((val, idx) => {
              const Icon = VALUE_ICONS[val.iconKey];
              return (
                <Reveal key={val.title} delay={idx * 0.05}>
                  <div className="wcr-card h-full p-6 bg-[#F7FAFC] flex flex-col">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#102B49] text-[#9CCB45] mb-5">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-[#102B49]">
                      {val.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#516274] leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Differentiators */}
      <section className="py-20 sm:py-24 bg-[#F2F7FA] border-y border-[#DCE6EE]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-semibold text-[#247EAD] mb-3">
                Key Differentiators
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#102B49] tracking-tight">
                What sets World-Class Research apart.
              </h2>
            </div>
          </Reveal>

          <div className="divide-y divide-[#DCE6EE] border-t border-b border-[#DCE6EE] bg-white">
            {KEY_DIFFERENTIATORS.map((diff) => (
              <Reveal key={diff.number}>
                <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
                  <div className="md:col-span-4 flex items-baseline gap-4">
                    <span className="text-xs font-mono tabular-nums text-[#567919] font-medium">
                      {diff.number}
                    </span>
                    <h3 className="text-lg font-bold text-[#102B49]">
                      {diff.title}
                    </h3>
                  </div>
                  <p className="md:col-span-8 text-sm sm:text-base text-[#516274] leading-relaxed">
                    {diff.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Legal & Institutional Compliance */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#247EAD] mb-3">
                Legal &amp; Institutional Compliance
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#102B49] leading-[1.15] tracking-tight">
                Accountability, ethics, and data protection.
              </h2>
              <p className="mt-4 text-base text-[#516274] leading-relaxed">
                WCR maintains formal legal registration and research
                authorization in Kenya, institutional association membership, and
                documented adherence statements referencing international
                research and privacy standards.
              </p>
              <div className="mt-8 aspect-[16/10] overflow-hidden bg-[#F2F7FA]">
                <SafeImage
                  src="/images/photos/compliance-justice.jpg"
                  alt="Legal governance and research compliance representation"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 space-y-8">
              {COMPLIANCE_ITEMS.map((section) => (
                <div
                  key={section.group}
                  className="border-t border-[#DCE6EE] pt-6"
                >
                  <h3 className="text-lg font-bold text-[#102B49] mb-4">
                    {section.group}
                  </h3>
                  <ul className="space-y-4">
                    {section.items.map((item) => (
                      <li key={item.title} className="flex items-start gap-3">
                        <CheckCircle2
                          className="w-5 h-5 text-[#567919] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-semibold text-[#102B49]">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-sm text-[#516274] leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="text-xs text-[#516274] leading-relaxed pt-2">
                Clarification: Registration, authorization, membership, and
                adherence statements above are reported strictly as stated in the
                World-Class Research Corporate Profile 2026 and do not represent
                third-party ISO certification awards.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ConversionBand />
    </div>
  );
}
