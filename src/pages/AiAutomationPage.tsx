import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { PAGE_HERO_ASSETS, SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { usePageSeo, type FaqEntry } from '../hooks/usePageSeo';
import { ComicPanelReveal, HeroComicFrame, MascotGuideBanner } from '../components/LobryxArtwork';
import { AiGrowthIndustryScene, type AiGrowthIndustrySceneId } from '../components/scenes/AiGrowthIndustryScenes';
import { SeoFaqSection } from '../components/SeoFaqSection';

interface AiSolutionItem {
  id: string;
  scene: AiGrowthIndustrySceneId;
  category: string;
  title: string;
  description: string;
  highlights: string;
  alt: string;
}

const AI_SOLUTIONS: AiSolutionItem[] = [
  {
    id: 'ai-business',
    scene: 'ai-business',
    category: 'Applied Intelligence',
    title: 'AI-Powered Business Solutions',
    description:
      'Practical artificial intelligence tailored to everyday operational realities—helping teams summarize dense documents, surface insights from internal records, and speed up routine decisions.',
    highlights: 'Knowledge Assistants · Document Intelligence · Decision Support',
    alt: 'Graphic-novel illustration of a hexagonal executive AI decision core connected to live intelligence panels',
  },
  {
    id: 'ai-chatbots',
    scene: 'ai-chatbots',
    category: 'Conversational Systems',
    title: 'AI Chatbots & Virtual Assistants',
    description:
      'Context-aware assistants deployed across websites, WhatsApp, and internal portals to answer structured enquiries, capture lead details, and route complex conversations cleanly to human staff.',
    highlights: 'Web & WhatsApp Assistants · Lead Qualification · Guided Handoff',
    alt: 'Graphic-novel illustration of a futuristic AI virtual assistant conversing through clean structured dialogue panels',
  },
  {
    id: 'ai-automation',
    scene: 'ai-automation',
    category: 'Operations',
    title: 'Business Process Automation',
    description:
      'Eliminate repetitive manual entry across sales, finance, and operations by automating enquiry routing, follow-up reminders, invoice handoffs, and multi-step approval queues.',
    highlights: 'Automated Triggers · Queue Orchestration · Error Reduction',
    alt: 'Graphic-novel illustration of an automated digital pipeline moving tasks cleanly between synchronized nodes',
  },
  {
    id: 'ai-integrations',
    scene: 'ai-integrations',
    category: 'Systems Architecture',
    title: 'AI Integrations',
    description:
      'Embed modern AI capabilities directly into your existing CRM, ERP, helpdesk, or custom software via secure APIs—without forcing your team to abandon working tools.',
    highlights: 'REST & Webhook APIs · CRM/ERP Bridges · Guardrailed Prompts',
    alt: 'Graphic-novel illustration of a central AI integration hub securely linking four external business platforms',
  },
  {
    id: 'ai-workflows',
    scene: 'ai-workflows',
    category: 'Orchestration',
    title: 'Intelligent Workflows',
    description:
      'Multi-branch conditional workflows that classify incoming data, enrich records automatically, notify the right owner, and log outcomes for full operational traceability.',
    highlights: 'Smart Classification · Conditional Routing · Audit Logs',
    alt: 'Graphic-novel illustration of an intelligent branching workflow decision tree converging on verified execution',
  },
  {
    id: 'ai-custom-apps',
    scene: 'ai-custom-apps',
    category: 'Bespoke Engineering',
    title: 'Custom AI Applications',
    description:
      'Full-stack software products built around domain-specific AI capabilities—from internal copilot dashboards and proposal builders to structured analysis utilities.',
    highlights: 'Custom Copilots · Private Knowledge Bases · Role Access',
    alt: 'Graphic-novel illustration of a custom AI copilot application workspace displaying modular intelligence panels',
  },
  {
    id: 'ai-recruitment',
    scene: 'ai-recruitment',
    category: 'Talent Technology',
    title: 'Recruitment Technology',
    description:
      'Modern hiring systems combining structured resume parsing, role-specific screening workflows, interview coordination, and technical assessment pipelines for faster recruitment teams.',
    highlights: 'Candidate Pipelines · Screening Workflows · Technical Hiring Support',
    alt: 'Graphic-novel illustration of an intelligent recruitment radar matching structured candidate profiles',
  },
  {
    id: 'ai-enterprise-suite',
    scene: 'ai-enterprise-suite',
    category: 'Enterprise Platforms',
    title: 'ATS, HRMS & LMS Solutions',
    description:
      'Dedicated business software platforms covering Applicant Tracking Systems (ATS), Human Resource Management Systems (HRMS), and Learning Management Systems (LMS) customized to your policies.',
    highlights: 'ATS Hiring · HRMS People Ops · LMS Learning Portals',
    alt: 'Graphic-novel illustration of three interlocked enterprise software pillars labeled ATS, HRMS, and LMS',
  },
];

const AI_FAQS: FaqEntry[] = [
  {
    question: 'Can Lobryx integrate AI chatbots with WhatsApp and our existing CRM?',
    answer:
      'Yes. We design AI virtual assistants that connect cleanly with website widgets, WhatsApp Business workflows, and existing CRM or helpdesk APIs while keeping smooth handoff paths to your team.',
  },
  {
    question: 'Do you customize ATS, HRMS, and LMS software to match our internal company policies?',
    answer:
      'Yes. Every Applicant Tracking System, Human Resource Management System, and Learning Management System can be configured around your approval flows, role permissions, and reporting structure.',
  },
  {
    question: 'How does Lobryx handle data boundaries in business AI workflows?',
    answer:
      'We implement role-based access, scoped prompts, structured validation, and clear human-in-the-loop review points so internal records stay governed responsibly.',
  },
];

export function AiAutomationPage() {
  usePageSeo({
    title: 'AI & Automation Solutions, Chatbots & ATS/HRMS/LMS — Lobryx Technologies',
    description:
      'AI chatbots, business process automation, intelligent workflows, custom AI applications, recruitment technology, and ATS, HRMS, and LMS software by Lobryx Technologies.',
    path: '/ai-automation',
    keywords:
      'AI automation solutions India, AI chatbots WhatsApp, business process automation, AI integrations, custom AI applications, recruitment technology, ATS software, HRMS software, LMS platform Gurgaon',
    ogImage: PAGE_HERO_ASSETS.aiAutomation,
    ogImageAlt: 'Lobryx Technologies AI and Business Automation Observatory',
    breadcrumbName: 'AI & Automation Solutions',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'AI and Automation Solutions',
      provider: { '@type': 'Organization', name: SITE_CONFIG.brandName, url: SITE_CONFIG.domain },
      serviceType: 'AI Chatbots, Business Automation, Custom AI Apps, Recruitment Technology, ATS, HRMS, LMS',
    },
    faqs: AI_FAQS,
  });

  const whatsappHref = buildWhatsAppUrl(
    'Hello Lobryx team, I would like to explore AI automation, chatbots, or ATS/HRMS/LMS solutions for our organization.'
  );

  return (
    <>
      {/* FUTURISTIC AI HERO */}
      <section className="border-b border-[#182963] bg-[#040A24] pt-12 pb-16 lg:pt-16 lg:pb-24 halftone-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-mono text-[#2BD4FF]">
                Intelligent Systems · Automation &amp; Enterprise Platforms
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
                AI &amp; Automation engineered for{' '}
                <span className="text-[#2BD4FF]">connected, intelligent operations</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Artificial intelligence delivers value only when wired into real business
                processes. Lobryx designs grounded AI assistants, automated workflows, recruitment
                technology, and ATS, HRMS, and LMS platforms that save teams hours every week.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FF6B00] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#E55A00] transition-colors whitespace-nowrap"
                >
                  <span>Map Your AI Workflow</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#1E3275] bg-[#0A1642] px-5 py-3.5 text-sm font-semibold text-slate-100 hover:border-[#2BD4FF] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#2BD4FF]" aria-hidden="true" />
                  <span>Discuss on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroComicFrame
                src={PAGE_HERO_ASSETS.aiAutomation}
                alt="Cinematic graphic-novel illustration of a futuristic AI observatory connecting automated workflows, talent systems, and intelligent terminals"
                caption="Connected intelligence — linking assistants, internal databases, and operational pipelines."
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* AI & ENTERPRISE AUTOMATION SCENES */}
      <section className="bg-[#060E2B] py-20 lg:py-24 border-b border-[#182963]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ComicPanelReveal className="max-w-3xl mb-14">
            <p className="text-xs font-mono text-[#FF8533] mb-2">
              Focused AI &amp; Business Software Modules
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              From conversational assistants to complete people &amp; learning suites
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Every module can be deployed standalone or integrated into your existing web
              applications, cloud databases, and communication channels.
            </p>
          </ComicPanelReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
            {AI_SOLUTIONS.map((item) => (
              <ComicPanelReveal key={item.id}>
                <article className="comic-panel-dark rounded-xl overflow-hidden h-full flex flex-col">
                  <div className="aspect-[16/9] w-full bg-[#040A24] border-b border-[#1E3275]">
                    <AiGrowthIndustryScene scene={item.scene} alt={item.alt} />
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-mono text-[#2BD4FF] mb-2">{item.category}</p>
                      <h3 className="font-display text-2xl font-bold text-white mb-3">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <p className="mt-6 pt-4 border-t border-[#182963] text-xs font-mono text-[#FF8533]">
                      {item.highlights}
                    </p>
                  </div>
                </article>
              </ComicPanelReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SEO FAQ */}
      <SeoFaqSection
        kicker="AI & Automation FAQ"
        heading="Common questions about AI integration and enterprise software"
        faqs={AI_FAQS}
        surface="paper"
      />

      {/* IMPLEMENTATION APPROACH + MASCOT CTA */}
      <section className="bg-[#040A24] py-20 halftone-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <ComicPanelReveal>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="comic-panel-dark rounded-xl p-6">
                <p className="text-xs font-mono text-[#2BD4FF] mb-2">Operational Audit</p>
                <h3 className="font-display text-xl font-bold text-white mb-2">
                  Identify High-Friction Tasks
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  We pinpoint repetitive enquiries, manual data transfers, and hiring bottlenecks
                  where automation yields immediate operational relief.
                </p>
              </div>
              <div className="comic-panel-dark rounded-xl p-6">
                <p className="text-xs font-mono text-[#FF8533] mb-2">Responsible Guardrails</p>
                <h3 className="font-display text-xl font-bold text-white mb-2">
                  Build With Human Oversight
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  AI systems are configured with clear data boundaries, role permissions, and smooth
                  escalation paths to your internal specialists.
                </p>
              </div>
              <div className="comic-panel-dark rounded-xl p-6">
                <p className="text-xs font-mono text-[#2BD4FF] mb-2">Team Adoption</p>
                <h3 className="font-display text-xl font-bold text-white mb-2">
                  Train Teams &amp; Refine Workflows
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  We document workflows clearly and refine prompts, triggers, and dashboards based
                  on actual team usage after rollout.
                </p>
              </div>
            </div>
          </ComicPanelReveal>

          <ComicPanelReveal>
            <MascotGuideBanner
              speakerTitle="Exploring AI or ATS/HRMS/LMS for your team?"
              message="Tell us which daily workflow slows your organization down most, and we will walk through practical automation options."
              pose="laptop"
              action={
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FF6B00] px-5 py-3 text-sm font-semibold text-white hover:bg-[#E55A00] transition-colors whitespace-nowrap"
                >
                  <span>Schedule an AI Consultation</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />
          </ComicPanelReveal>
        </div>
      </section>
    </>
  );
}
