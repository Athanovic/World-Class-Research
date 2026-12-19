import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, MapPin, Search, X } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type CaseStudy,
  type ProjectCategory,
} from '@/src/data/wcrData';
import { Reveal } from '@/src/components/Reveal';
import { SafeImage } from '@/src/components/SafeImage';
import { ConversionBand } from '@/src/components/ConversionBand';

export function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>('All Projects');
  const [query, setQuery] = useState('');

  const selectedId = searchParams.get('project');
  const selectedProject: CaseStudy | null = useMemo(
    () => PROJECTS.find((p) => p.id === selectedId) ?? null,
    [selectedId]
  );

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catMatch =
        activeCategory === 'All Projects' ||
        p.categories.includes(activeCategory);
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.assignment.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.geography.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, query]);

  const openProject = (id: string) => {
    setSearchParams({ project: id });
  };

  const closeProject = () => {
    searchParams.delete('project');
    setSearchParams(searchParams, { replace: true });
  };

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProject();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#102B49] wcr-hero-grid text-white py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-[#9CCB45] mb-3">Our Projects</p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] max-w-3xl">
            Selected research assignments delivered across Africa.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            Case studies drawn strictly from the World-Class Research Corporate
            Profile 2026, covering migration, governance, smallholder
            agriculture, social return on investment, and online child safety.
          </p>
        </div>
      </section>

      {/* Filter Bar & Portfolio Grid */}
      <section className="py-16 sm:py-20 bg-[#F2F7FA] min-h-[600px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          {/* Interactive Search + Category Filter Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-10 border-b border-[#DCE6EE]">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 text-xs sm:text-[13px] font-medium rounded-full transition-all whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#102B49] text-white shadow-[0_6px_16px_-6px_rgba(16,43,73,0.4)]'
                        : 'bg-white text-[#445669] border border-[#DCE6EE] hover:border-[#247EAD] hover:text-[#102B49]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-[#516274] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search client, country, topic…"
                aria-label="Search projects"
                className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#DCE6EE] text-sm text-[#172638] placeholder:text-[#7A8C9E] focus:outline-none focus:ring-2 focus:ring-[#247EAD]"
              />
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#DCE6EE] p-12 text-center">
              <p className="text-base font-semibold text-[#102B49]">
                No assignments match &ldquo;{query}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('All Projects');
                }}
                className="mt-4 wcr-btn-navy px-5 py-2 text-xs"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, idx) => (
                <Reveal key={project.id} delay={idx * 0.04}>
                  <article className="wcr-card h-full flex flex-col overflow-hidden">
                    <div className="aspect-[16/10] overflow-hidden bg-[#E7EFF4] relative">
                      <SafeImage
                        src={project.image}
                        alt={project.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-[#EEF3F7] min-h-[52px]">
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

                    <p className="text-xs text-[#516274] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#247EAD]" aria-hidden="true" />
                      <span>{project.geography}</span>
                    </p>

                    <h2 className="mt-2.5 text-xl font-bold text-[#102B49] leading-snug">
                      {project.assignment}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-[#247EAD]">
                      {project.client}
                    </p>
                    <p className="mt-3 text-sm text-[#516274] leading-relaxed flex-1">
                      {project.summary}
                    </p>

                    {/* Clean unboxed metadata separator */}
                    <p className="mt-5 text-xs text-[#516274]">
                      {project.categories.join(' · ')}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#EEF3F7] flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => openProject(project.id)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#102B49] hover:text-[#247EAD] transition-colors"
                      >
                        <span>View Case Study</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <span className="text-xs font-mono tabular-nums text-[#516274]">
                        Project {project.number}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Case Study Detail Drawer / Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeProject}
              className="absolute inset-0 bg-[#0B1E34]/65 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-2xl bg-white h-full overflow-y-auto shadow-2xl flex flex-col"
            >
              {/* Top Sticky Bar */}
              <div className="sticky top-0 z-10 bg-white border-b border-[#DCE6EE] px-6 sm:px-8 py-4 flex items-center justify-between gap-4">
                <div className="text-xs font-mono tabular-nums text-[#516274]">
                  Case Study {selectedProject.number} · {selectedProject.year}
                </div>
                <button
                  type="button"
                  onClick={closeProject}
                  aria-label="Close case study"
                  className="inline-flex items-center justify-center w-9 h-9 text-[#102B49] border border-[#DCE6EE] rounded-[4px] hover:bg-[#F2F7FA] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="aspect-[16/9] overflow-hidden bg-[#E7EFF4] shrink-0">
                <SafeImage
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#DCE6EE]">
                  <div>
                    {selectedProject.clientLogo && (
                      <img
                        src={selectedProject.clientLogo}
                        alt={selectedProject.client}
                        className="h-9 max-w-[170px] object-contain object-left mb-3"
                      />
                    )}
                    <p className="text-sm font-semibold text-[#247EAD]">
                      {selectedProject.client}
                    </p>
                    <h2
                      id="case-study-title"
                      className="mt-1 text-2xl sm:text-3xl font-bold text-[#102B49] leading-tight"
                    >
                      {selectedProject.assignment}
                    </h2>
                  </div>
                </div>

                {/* Key Verified Facts */}
                <div className="grid grid-cols-3 gap-4 py-6 border-b border-[#DCE6EE]">
                  {selectedProject.keySpecs.map((spec) => (
                    <div key={spec.label}>
                      <p className="text-xs text-[#516274]">{spec.label}</p>
                      <p className="mt-1 text-sm sm:text-base font-bold text-[#102B49] tabular-nums">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Research Overview */}
                <div className="py-6 border-b border-[#DCE6EE] space-y-3">
                  <h3 className="text-base font-bold text-[#102B49]">
                    Assignment Overview
                  </h3>
                  <p className="text-sm sm:text-base text-[#172638] leading-relaxed">
                    {selectedProject.summary}
                  </p>
                  {selectedProject.details.map((paragraph, i) => (
                    <p
                      key={i}
                      className="text-sm text-[#516274] leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Deliverables */}
                <div className="py-6 border-b border-[#DCE6EE]">
                  <h3 className="text-base font-bold text-[#102B49] mb-4">
                    Methodology &amp; Deliverables
                  </h3>
                  <ul className="space-y-2.5">
                    {selectedProject.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#172638]"
                      >
                        <Check
                          className="w-4 h-4 text-[#567919] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 flex flex-wrap items-center gap-4">
                  <Link
                    to="/contact"
                    state={{
                      areaOfInterest: 'Large-scale Survey Design & Implementation',
                      projectContext: `Similar to: ${selectedProject.assignment} (${selectedProject.client})`,
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#102B49] bg-[#9CCB45] hover:bg-[#89B635] transition-colors rounded-[4px]"
                  >
                    <span>Discuss a Similar Project</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={closeProject}
                    className="px-5 py-3 text-sm font-medium text-[#445669] border border-[#DCE6EE] hover:bg-[#F2F7FA] transition-colors rounded-[4px]"
                  >
                    Back to portfolio
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ConversionBand
        headline="Commission Your Next Research Study With Confidence."
        description="Contact our team to discuss scope, methodology, ethical approvals, and timelines for your country or multi-country assignment."
        ctaLabel="Start a Conversation"
      />
    </div>
  );
}
