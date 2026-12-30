import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  ASSISTANCE_OPTIONS,
  CREDENTIALS,
  DEMO_WORKFLOWS,
  EXPERIENCE_RESPONSIBILITIES,
  FEATURED_CASE_STUDIES,
  IMAGES,
  NAV_ITEMS,
  SERVICES,
  STRENGTHS,
  TOOL_CATEGORIES,
  WORKFLOW_FILTERS,
  type DemoWorkflow,
  type FeaturedCaseStudy,
  type WorkflowCategory,
} from './data/portfolioData';
import { Header } from './components/Header';
import { SafeImage } from './components/SafeImage';
import { IconGlyph } from './components/IconGlyph';
import { FeaturedCaseStudyModal } from './components/FeaturedCaseStudyModal';
import { WorkflowModal } from './components/WorkflowModal';
import { ContactSection } from './components/ContactSection';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [selectedFeatured, setSelectedFeatured] = useState<FeaturedCaseStudy | null>(null);
  const [selectedWorkflow, setSelectedWorkflow] = useState<DemoWorkflow | null>(null);
  const [workflowFilter, setWorkflowFilter] = useState<WorkflowCategory>('all');
  const [selectedAssistance, setSelectedAssistance] = useState<string>(ASSISTANCE_OPTIONS[0]);

  useEffect(() => {
    const sectionIds = [...NAV_ITEMS.map((item) => item.id), 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const filteredWorkflows =
    workflowFilter === 'all'
      ? DEMO_WORKFLOWS
      : DEMO_WORKFLOWS.filter((item) => item.category === workflowFilter);

  const navigateToContactWithService = (assistanceType: string) => {
    setSelectedFeatured(null);
    setSelectedWorkflow(null);
    setSelectedAssistance(assistanceType);
    requestAnimationFrame(() => {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-light-surface text-light-on-surface">
      <Header activeSection={activeSection} />

      <main id="top" className="flex-1">
        {/* 1. HERO SECTION */}
        <section className="border-b border-light-primary-container bg-light-primary py-12 text-light-on-primary lg:py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-7">
              <span className="text-[14px] font-semibold tracking-wider text-light-inverse-primary uppercase">
                Property Management Operations Specialist
              </span>

              <h1 className="font-display text-[32px] font-bold leading-[1.18] tracking-[-0.5px] text-light-on-primary text-balance md:text-[48px] md:leading-[1.16] md:tracking-[-0.75px]">
                Smarter Property Operations. Better Guest Experiences.
              </h1>

              <p className="max-w-prose text-[18px] font-normal leading-relaxed text-light-on-primary-container text-pretty">
                I partner with short-term rental operators and property management companies to
                strengthen property management operations, elevate guest experience management, lead
                remote teams, and build AI-assisted workflow improvements.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded bg-light-surface-container-lowest px-8 py-3.5 text-[14px] font-semibold text-light-primary transition-colors duration-150 hover:bg-accent-soft hover:text-on-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-inverse-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-primary"
                >
                  <span>Let&apos;s Work Together</span>
                  <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>

                <a
                  href="#services"
                  className="inline-flex items-center justify-center rounded border border-accent bg-light-primary-container px-8 py-3.5 text-[14px] font-semibold text-light-on-primary transition-colors duration-150 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-inverse-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-primary"
                >
                  Explore My Services
                </a>
              </div>
            </div>

            {/* Executive Portrait Column */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <div className="flex w-full max-w-md flex-col gap-4 rounded-lg border border-accent bg-light-primary-container p-4">
                <div className="overflow-hidden rounded-md bg-light-primary">
                  <SafeImage
                    src={IMAGES.profile}
                    alt="Portrait of Marvin Linatoc, Property Management Operations Specialist"
                    fallbackTitle="Marvin Linatoc — Executive Portrait"
                    darkSurface
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-col gap-1 px-1 pt-1">
                  <span className="font-headline text-[18px] font-semibold leading-snug text-light-on-primary">
                    Marvin Linatoc
                  </span>
                  <span className="text-[15px] text-light-on-primary-container">
                    Property Management Operations Specialist
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CREDIBILITY STRIP */}
        <section
          aria-label="Operational Credentials"
          className="border-b border-light-outline-variant bg-light-surface-container-lowest py-8"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 md:grid-cols-3">
            {CREDENTIALS.map((cred, index) => (
              <div
                key={cred.metric}
                className={`flex items-start gap-4 ${
                  index < CREDENTIALS.length - 1
                    ? 'md:border-r md:border-light-outline-variant md:pr-6'
                    : ''
                }`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-accent-soft text-on-accent-soft">
                  <IconGlyph name={cred.icon} className="h-5 w-5" />
                </div>
                <div className="flex flex-col gap-1">
                  <span
                    className={`font-headline text-[24px] font-semibold leading-snug tracking-[-0.2px] text-light-primary ${
                      cred.tabular ? 'tabular-nums' : ''
                    }`}
                  >
                    {cred.metric}
                  </span>
                  <span className="text-[15px] leading-snug text-light-on-surface-variant">
                    {cred.description}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. ABOUT ME */}
        <section
          id="about"
          className="border-b border-light-outline-variant bg-light-surface py-12 lg:py-20"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-6 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="flex flex-col gap-2">
                <span className="text-[12px] font-semibold tracking-wider text-accent uppercase">
                  About Me
                </span>
                <h2 className="font-headline text-[28px] font-bold leading-tight tracking-[-0.25px] text-light-primary text-balance md:text-[36px] md:tracking-[-0.5px]">
                  Operational Rigor Backed by Management Accounting
                </h2>
              </div>

              <div className="overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest">
                <SafeImage
                  src={IMAGES.hospitality}
                  alt="Modern short-term rental living space and property operations workspace"
                  fallbackTitle="Short-Term Rental Operations Workspace"
                  className="aspect-video w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="flex max-w-prose flex-col gap-4">
                <p className="text-[17px] leading-relaxed text-light-on-surface text-pretty">
                  I am an experienced operations professional with a background in Management
                  Accounting and hands-on leadership working remotely for a US-based property
                  management company.
                </p>
                <p className="text-[15px] leading-relaxed text-light-on-surface-variant text-pretty">
                  In my current role, I oversee daily operations associated with more than 600
                  listings across the United States and Canada. Transitioning into independent
                  Virtual Assistant and remote operations consulting, I bring that same executive
                  structure directly to Airbnb hosts, short-term rental operators, and international
                  property management teams.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                {STRENGTHS.map((strength) => (
                  <div
                    key={strength.title}
                    className="flex items-start gap-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-4"
                  >
                    <IconGlyph
                      name={strength.icon}
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    />
                    <div className="flex flex-col gap-1">
                      <span className="text-[14px] font-semibold leading-snug text-light-on-surface">
                        {strength.title}
                      </span>
                      <span className="text-[15px] leading-relaxed text-light-on-surface-variant">
                        {strength.description}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. SERVICES */}
        <section
          id="services"
          className="border-b border-light-outline-variant bg-light-surface-container-low py-12 lg:py-20"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6">
            <div className="flex max-w-2xl flex-col gap-2">
              <span className="text-[12px] font-semibold tracking-wider text-accent uppercase">
                Services
              </span>
              <h2 className="font-headline text-[28px] font-bold leading-tight tracking-[-0.25px] text-light-primary text-balance md:text-[36px] md:tracking-[-0.5px]">
                Focused Operational Support for Short-Term Rental Teams
              </h2>
              <p className="text-[15px] leading-relaxed text-light-on-surface-variant text-pretty">
                Structured remote services designed for Airbnb hosts, growing property management
                companies, and international operators.
              </p>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="flex h-full flex-col gap-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 transition-colors duration-150 hover:border-accent/60"
                >
                  <header className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-accent-soft text-on-accent-soft">
                      <IconGlyph name={service.icon} className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[12px] font-medium tracking-wide text-accent uppercase">
                      {service.code}
                    </span>
                  </header>
                  <div className="flex flex-1 flex-col gap-2">
                    <h3 className="font-title text-[18px] font-semibold leading-snug text-light-on-surface">
                      {service.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-light-on-surface-variant text-pretty">
                      {service.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SKILLS AND TOOLS */}
        <section
          id="tools"
          className="border-b border-light-outline-variant bg-light-surface-container-lowest py-12 lg:py-20"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6">
            <div className="flex max-w-2xl flex-col gap-2">
              <span className="text-[12px] font-semibold tracking-wider text-accent uppercase">
                Skills &amp; Tools
              </span>
              <h2 className="font-headline text-[28px] font-bold leading-tight tracking-[-0.25px] text-light-primary text-balance md:text-[36px] md:tracking-[-0.5px]">
                Operational Stack &amp; Platform Proficiency
              </h2>
              <p className="text-[15px] leading-relaxed text-light-on-surface-variant text-pretty">
                Day-to-day command of the property management, communication, smart-lock, and AI
                tools used by modern hospitality teams.
              </p>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-4">
              {TOOL_CATEGORIES.map((category) => (
                <div
                  key={category.title}
                  className={`flex flex-col gap-4 rounded-md border border-light-outline-variant bg-light-surface p-6 ${
                    category.colSpan ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <IconGlyph name={category.icon} className="h-5 w-5 shrink-0 text-accent" />
                    <h3 className="font-title text-[18px] font-semibold leading-snug text-light-on-surface">
                      {category.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-1 text-[12px] font-semibold tracking-wide text-light-on-surface"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. PORTFOLIO AND CASE STUDIES */}
        <section
          id="case-studies"
          className="border-b border-light-outline-variant bg-light-surface-container-low py-12 lg:py-20"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="flex max-w-2xl flex-col gap-2">
                <span className="text-[12px] font-semibold tracking-wider text-accent uppercase">
                  Portfolio &amp; Case Studies
                </span>
                <h2 className="font-headline text-[28px] font-bold leading-tight tracking-[-0.25px] text-light-primary text-balance md:text-[36px] md:tracking-[-0.5px]">
                  Operational Workflows &amp; Sample Projects
                </h2>
                <p className="text-[15px] leading-relaxed text-light-on-surface-variant text-pretty">
                  Fictional demonstration projects illustrating how I structure escalations,
                  disputes, risk tracking, and team SOPs while respecting client confidentiality.
                </p>
              </div>
              <span className="inline-flex shrink-0 self-start font-mono text-[12px] font-medium tracking-wide text-light-on-surface-variant md:self-auto">
                Sample Demonstration Projects
              </span>
            </div>

            {/* Featured Case Study Spotlights */}
            <div className="flex flex-col gap-8">
              {FEATURED_CASE_STUDIES.map((study, idx) => (
                <article
                  key={study.id}
                  className="grid grid-cols-1 items-stretch overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest lg:grid-cols-12"
                >
                  <div className="flex flex-col justify-between gap-6 bg-light-primary p-6 text-light-on-primary md:p-8 lg:col-span-5">
                    <div className="flex flex-col gap-4">
                      <span className="font-mono text-[12px] font-medium tracking-wide text-light-inverse-primary uppercase">
                        {study.label}
                      </span>
                      <div className="flex flex-col gap-1.5 rounded-md border border-accent bg-light-primary-container p-6">
                        <span
                          className={`font-display font-bold leading-tight text-light-on-primary ${
                            idx === 0
                              ? 'text-[32px] tabular-nums md:text-[42px]'
                              : 'text-[28px] md:text-[34px]'
                          }`}
                        >
                          {study.heroMetric}
                        </span>
                        <span className="text-[15px] leading-relaxed text-light-on-primary-container">
                          {study.heroSubtext}
                        </span>
                      </div>
                    </div>
                    <div className="overflow-hidden rounded-md border border-accent">
                      <SafeImage
                        src={study.image}
                        alt={study.imageAlt}
                        fallbackTitle={study.imageFallbackTitle}
                        darkSurface
                        className="aspect-video w-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-6 p-6 md:p-8 lg:col-span-7">
                    <div className="flex flex-col gap-4">
                      <p className="text-[12px] font-semibold tracking-wider text-accent uppercase">
                        {study.disciplines.join(' · ')}
                      </p>
                      <h3 className="font-headline text-[24px] font-semibold leading-snug tracking-[-0.2px] text-light-primary text-balance">
                        {study.title}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-light-on-surface-variant text-pretty">
                        {study.summary}
                      </p>
                      <p className="pt-1 text-[13px] font-medium text-light-on-surface-variant">
                        {study.tags.join(' · ')}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-light-outline-variant pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedFeatured(study)}
                        className="inline-flex items-center justify-center gap-2 rounded bg-light-primary px-6 py-3 text-[14px] font-semibold text-light-on-primary transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                      >
                        <span>Read Full Case Study</span>
                        <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                      </button>
                      <span className="text-[14px] text-light-on-surface-variant">
                        {study.note}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Interactive Filter Tabs for Sample Workflows */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span className="text-[14px] font-semibold text-light-on-surface">
                Interactive Workflow Library ({filteredWorkflows.length})
              </span>
              <div
                role="tablist"
                aria-label="Filter sample workflows"
                className="flex flex-wrap items-center gap-1 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-1"
              >
                {WORKFLOW_FILTERS.map((filter) => {
                  const isActive = workflowFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setWorkflowFilter(filter.id)}
                      className={`shrink-0 whitespace-nowrap rounded px-3 py-1.5 text-[12px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        isActive
                          ? 'bg-light-primary text-light-on-primary'
                          : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 6 Sample Demonstration Workflow Cards */}
            <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredWorkflows.map((workflow) => (
                <article
                  key={workflow.id}
                  className="flex h-full flex-col justify-between gap-6 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 transition-colors duration-150 hover:border-accent/60"
                >
                  <div className="flex flex-col gap-3">
                    <header className="flex flex-col gap-1">
                      <span className="font-mono text-[12px] font-medium tracking-wide text-accent uppercase">
                        {workflow.code} · {workflow.categoryLabel}
                      </span>
                      <h3 className="font-title text-[18px] font-semibold leading-snug text-light-on-surface">
                        {workflow.title}
                      </h3>
                    </header>
                    <p className="text-[15px] leading-relaxed text-light-on-surface-variant text-pretty">
                      {workflow.summary}
                    </p>
                  </div>
                  <footer className="flex items-center justify-between border-t border-light-outline-variant pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedWorkflow(workflow)}
                      className="inline-flex items-center gap-1.5 rounded text-[14px] font-semibold text-light-primary transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>Inspect Sample Workflow</span>
                      <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. PROFESSIONAL EXPERIENCE */}
        <section
          id="experience"
          className="border-b border-light-outline-variant bg-light-surface-container-lowest py-12 lg:py-20"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 lg:grid-cols-12">
            <div className="flex flex-col gap-2 lg:col-span-4">
              <span className="text-[12px] font-semibold tracking-wider text-accent uppercase">
                Professional Experience
              </span>
              <h2 className="font-headline text-[28px] font-bold leading-tight tracking-[-0.25px] text-light-primary text-balance md:text-[36px] md:tracking-[-0.5px]">
                Leadership in North American Property Operations
              </h2>
              <p className="text-[15px] leading-relaxed text-light-on-surface-variant text-pretty">
                Direct, hands-on operational management across high-volume short-term rental
                portfolios.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="relative flex flex-col gap-6 border-l border-light-outline-variant pl-8">
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[39px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-light-surface-container-lowest bg-light-primary"
                  />
                  <div className="flex flex-col gap-5 rounded-md border border-light-outline-variant bg-light-surface p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex flex-col gap-1">
                        <span className="font-mono text-[12px] font-medium tracking-wide text-accent uppercase">
                          Current Role
                        </span>
                        <h3 className="font-headline text-[20px] font-semibold leading-snug text-light-primary">
                          Operations Manager
                        </h3>
                        <p className="font-title text-[18px] font-semibold text-light-on-surface-variant">
                          US-Based Property Management Company
                        </p>
                      </div>
                      <span className="text-[13px] font-semibold text-accent">
                        US &amp; Canada
                      </span>
                    </div>

                    <ul className="grid grid-cols-1 gap-4 border-t border-light-outline-variant pt-4 sm:grid-cols-2">
                      {EXPERIENCE_RESPONSIBILITIES.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <span className="text-[15px] leading-relaxed text-light-on-surface">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. CONTACT SECTION */}
        <ContactSection
          selectedAssistance={selectedAssistance}
          onAssistanceChange={setSelectedAssistance}
        />
      </main>

      {/* 8. PROFESSIONAL FOOTER */}
      <footer className="border-t border-light-primary-container bg-light-primary py-12 text-light-on-primary">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="flex flex-col gap-2 md:col-span-6">
              <span className="font-headline text-[18px] font-semibold text-light-on-primary">
                Marvin Linatoc
              </span>
              <p className="max-w-prose text-[15px] leading-relaxed text-light-on-primary-container">
                Property Management Operations Specialist supporting US-based Airbnb hosts,
                short-term rental management companies, and international property operators.
              </p>
            </div>

            <div className="flex flex-col gap-2 md:col-span-3">
              <span className="text-[12px] font-semibold tracking-wider text-light-inverse-primary uppercase">
                Navigation
              </span>
              <a
                href="#about"
                className="text-[15px] text-light-on-primary-container transition-colors hover:text-light-on-primary"
              >
                About
              </a>
              <a
                href="#services"
                className="text-[15px] text-light-on-primary-container transition-colors hover:text-light-on-primary"
              >
                Services
              </a>
              <a
                href="#tools"
                className="text-[15px] text-light-on-primary-container transition-colors hover:text-light-on-primary"
              >
                Skills &amp; Tools
              </a>
            </div>

            <div className="flex flex-col gap-2 md:col-span-3">
              <span className="text-[12px] font-semibold tracking-wider text-light-inverse-primary uppercase">
                Portfolio
              </span>
              <a
                href="#case-studies"
                className="text-[15px] text-light-on-primary-container transition-colors hover:text-light-on-primary"
              >
                Case Studies
              </a>
              <a
                href="#experience"
                className="text-[15px] text-light-on-primary-container transition-colors hover:text-light-on-primary"
              >
                Experience
              </a>
              <a
                href="#contact"
                className="text-[15px] text-light-on-primary-container transition-colors hover:text-light-on-primary"
              >
                Contact
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-2 border-t border-light-primary-container pt-6 sm:flex-row sm:items-center">
            <span className="text-[14px] text-light-on-primary-container">
              Marvin Linatoc — Property Management Operations Consulting
            </span>
            <span className="text-[14px] text-light-on-primary-container">
              Remote Operations · United States, Canada &amp; International
            </span>
          </div>
        </div>
      </footer>

      {/* Full Featured Case Study Reader Modal */}
      <FeaturedCaseStudyModal
        caseStudy={selectedFeatured}
        onClose={() => setSelectedFeatured(null)}
        onInquire={navigateToContactWithService}
      />

      {/* Sample Workflow Detail Modal */}
      <WorkflowModal
        workflow={selectedWorkflow}
        onClose={() => setSelectedWorkflow(null)}
        onDiscuss={navigateToContactWithService}
      />
    </div>
  );
}
