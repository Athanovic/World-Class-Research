import { CheckCircle2 } from 'lucide-react';
import { FIELD_ROLES, TEAM_MEMBERS } from '@/src/data/wcrData';
import { Reveal } from '@/src/components/Reveal';
import { SafeImage } from '@/src/components/SafeImage';
import { ConversionBand } from '@/src/components/ConversionBand';

export function TeamPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#102B49] wcr-hero-grid text-white py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-[#9CCB45] mb-3">Our Team</p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] max-w-3xl">
            Experienced professionals behind every dataset and insight.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            Our core team brings together senior researchers, statisticians, M&amp;E
            experts, and field operations managers supported by over 500 trained
            field personnel and 50 call centre agents.
          </p>
        </div>
      </section>

      {/* Core Team Directory */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl mb-14">
              <p className="text-sm font-semibold text-[#247EAD] mb-2">
                Core Leadership &amp; Technical Specialists
              </p>
              <h2 className="text-3xl font-bold text-[#102B49] tracking-tight">
                Six core team members profiled in WCR 2026.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 0.05}>
                <article className="wcr-card group h-full p-7 bg-[#F7FAFC] flex flex-col">
                  <div className="flex items-center gap-5">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white shadow-[0_0_0_1px_#DCE6EE] bg-[#E7EFF4] shrink-0">
                      <SafeImage
                        src={member.photo}
                        alt={`Portrait of ${member.name}`}
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold text-[#102B49] leading-snug">
                        {member.name}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[#247EAD]">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#DCE6EE] flex-1 flex flex-col">
                    <p className="text-xs font-medium text-[#567919]">
                      Qualification
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#102B49]">
                      {member.qualification}
                    </p>
                    <p className="mt-4 text-sm text-[#516274] leading-relaxed">
                      {member.focus}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Wider Operational Capacity */}
      <section className="py-20 sm:py-24 bg-[#F2F7FA] border-t border-[#DCE6EE]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#247EAD] mb-2">
                Wider Operational Capacity
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#102B49] leading-[1.15] tracking-tight">
                Scalable field and analytical capacity ready to mobilize.
              </h2>
              <p className="mt-4 text-base text-[#516274] leading-relaxed">
                Beyond our core leadership team, WCR maintains an active roster
                of trained research personnel and dedicated support units built
                for rapid deployment across Kenya and regional partner markets.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5 py-6 border-y border-[#DCE6EE]">
                <div>
                  <div className="text-3xl font-bold text-[#102B49] tabular-nums font-[var(--font-display)]">
                    500+
                  </div>
                  <p className="mt-1 text-xs text-[#516274]">
                    Trained field personnel
                  </p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#102B49] tabular-nums font-[var(--font-display)]">
                    50
                  </div>
                  <p className="mt-1 text-xs text-[#516274]">
                    Call centre agents (CATI)
                  </p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#567919] font-[var(--font-display)]">
                    In-House
                  </div>
                  <p className="mt-1 text-xs text-[#516274]">
                    QA &amp; data analysis unit
                  </p>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {FIELD_ROLES.map((role) => (
                  <div
                    key={role}
                    className="flex items-center gap-2 text-sm text-[#172638]"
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
              <div className="h-full min-h-[340px] overflow-hidden bg-white border border-[#DCE6EE]">
                <SafeImage
                  src="/images/photos/team-studio.jpg"
                  alt="World-Class Research team members collaborating during project preparation"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ConversionBand
        headline="Work Directly With Our Senior Research Team."
        description="Reach out to connect with WCR’s project management, M&E, field operations, and data science specialists."
        ctaLabel="Contact Our Team"
      />
    </div>
  );
}
