import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface ConversionBandProps {
  headline?: string;
  description?: string;
  ctaLabel?: string;
  ctaTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function ConversionBand({
  headline = "Let's Turn Your Research Challenges Into Actionable Insights.",
  description = 'Partner with World-Class Research to generate credible evidence, strengthen decisions and create meaningful impact.',
  ctaLabel = 'Start a Conversation',
  ctaTo = '/contact',
  secondaryLabel = 'Explore Our Work',
  secondaryTo = '/projects',
}: ConversionBandProps) {
  return (
    <section className="relative overflow-hidden bg-[#102B49] wcr-hero-grid text-white py-20 sm:py-24">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="rounded-3xl bg-white/[0.04] backdrop-blur-md border border-white/10 p-8 sm:p-14 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#9CCB45] mb-3">
                Partner with WCR
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.1] tracking-tight text-white">
                {headline}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                {description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to={ctaTo}
                className="wcr-btn-primary px-6 py-3.5 text-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to={secondaryTo}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white border border-white/25 hover:border-white/60 hover:bg-white/10 transition-all whitespace-nowrap active:scale-[0.98]"
              >
                <span>{secondaryLabel}</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
