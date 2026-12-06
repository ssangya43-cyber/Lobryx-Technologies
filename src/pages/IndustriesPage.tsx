import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { PAGE_HERO_ASSETS, SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { usePageSeo } from '../hooks/usePageSeo';
import { ComicPanelReveal, HeroComicFrame, MascotGuideBanner } from '../components/LobryxArtwork';
import { AiGrowthIndustryScene, AiGrowthIndustrySceneId } from '../components/scenes/AiGrowthIndustryScenes';

type SectorFilter = 'all' | 'b2b' | 'commerce' | 'people';

interface IndustryProfile {
  id: string;
  group: Exclude<SectorFilter, 'all'>;
  groupLabel: string;
  scene: AiGrowthIndustrySceneId;
  name: string;
  overview: string;
  webApps: string;
  aiSoftware: string;
  growthMarketing: string;
  alt: string;
}

const INDUSTRIES: IndustryProfile[] = [
  {
    id: 'recruitment',
    group: 'people',
    groupLabel: 'Talent & Workforce',
    scene: 'ind-recruitment',
    name: 'Recruitment & HR Teams',
    overview:
      'Staffing firms, executive search practices, and internal talent teams rely on speed, structured screening, and seamless candidate communication.',
    webApps: 'Branded career portals, live job boards, and friction-free candidate application pages.',
    aiSoftware: 'Custom ATS pipelines, resume parsing workflows, interview coordination, and HRMS modules.',
    growthMarketing: 'Targeted candidate acquisition campaigns and employer branding across Meta and Google.',
    alt: 'Graphic-novel illustration of a talent constellation linking candidate profile cards and recruitment stages',
  },
  {
    id: 'manufacturing',
    group: 'b2b',
    groupLabel: 'Industrial & B2B',
    scene: 'ind-manufacturing',
    name: 'Manufacturing & Industrial',
    overview:
      'Industrial producers and OEM suppliers need authoritative digital catalogs that help technical buyers verify specifications and request quotations accurately.',
    webApps: 'Searchable capability libraries, structured specification sheets, and dealer/distributor portals.',
    aiSoftware: 'Automated RFQ routing, quotation workflows, and ERP/inventory API integrations.',
    growthMarketing: 'High-intent B2B search engine optimisation and targeted Google Search campaigns.',
    alt: 'Graphic-novel illustration of a modern sawtooth manufacturing facility with an automated robotic assembly arm',
  },
  {
    id: 'realestate',
    group: 'commerce',
    groupLabel: 'Property & Commercial',
    scene: 'ind-realestate',
    name: 'Real Estate & Property',
    overview:
      'Developers, brokerages, and commercial leasing teams require visually compelling property showcases that capture qualified buyer enquiries smoothly.',
    webApps: 'Interactive property listing sites, neighborhood guides, and dedicated project launch pages.',
    aiSoftware: '24/7 WhatsApp and web enquiry assistants that qualify budget, unit preferences, and site visits.',
    growthMarketing: 'Location-targeted Meta, Instagram, YouTube, and Google Search campaigns with AI visual sets.',
    alt: 'Graphic-novel illustration of contemporary glass real estate towers highlighted by an architectural location beacon',
  },
  {
    id: 'retail',
    group: 'commerce',
    groupLabel: 'Commerce & D2C',
    scene: 'ind-retail',
    name: 'Retail, D2C Brands & E-Commerce',
    overview:
      'Consumer brands and multi-SKU retailers thrive when storefront speed, inventory reliability, and ad creative velocity operate in sync.',
    webApps: 'Shopify, WooCommerce, dropshipping, print-on-demand, and bespoke e-commerce storefronts.',
    aiSoftware: 'Automated order notifications, support assistants, and catalog workflow integrations.',
    growthMarketing: 'Full-funnel Meta & Google Shopping ads, AI-assisted video creatives, and checkout CRO.',
    alt: 'Graphic-novel illustration of a vibrant D2C retail storefront paired with stacked fulfilment cartons',
  },
  {
    id: 'professional',
    group: 'b2b',
    groupLabel: 'Advisory & Corporate',
    scene: 'ind-professional',
    name: 'Professional Services & Consulting',
    overview:
      'Advisory firms, legal and accounting practices, and B2B agencies win trust through clarity, structured expertise, and responsive client onboarding.',
    webApps: 'Editorial corporate websites, service architecture pages, and secure client document portals.',
    aiSoftware: 'Document summarization helpers, consultation booking automation, and CRM pipeline routing.',
    growthMarketing: 'Authority-focused SEO, thought-leadership distribution, and targeted search campaigns.',
    alt: 'Graphic-novel illustration of a professional advisory dossier paired with an executive client metrics console',
  },
  {
    id: 'education',
    group: 'people',
    groupLabel: 'Learning & Institutions',
    scene: 'ind-education',
    name: 'Education & Training',
    overview:
      'Academies, corporate training providers, and educational institutions need approachable enrollment experiences backed by structured learning delivery.',
    webApps: 'Course catalog websites, cohort registration flows, and mobile-friendly student portals.',
    aiSoftware: 'Custom LMS platforms, automated student onboarding, and syllabus Q&A assistants.',
    growthMarketing: 'Enrollment campaigns across YouTube, Meta, and Google Search with dedicated program landing pages.',
    alt: 'Graphic-novel illustration of a stylized digital campus emblem hovering above an interactive course progress bar',
  },
  {
    id: 'logistics',
    group: 'b2b',
    groupLabel: 'Operations & Freight',
    scene: 'ind-logistics',
    name: 'Logistics & Supply Chain',
    overview:
      'Freight operators, warehousing groups, and distribution networks depend on clear shipment visibility and dependable partner coordination.',
    webApps: 'Shipment tracking portals, fleet capability websites, and structured partner login dashboards.',
    aiSoftware: 'Dispatch workflow automation, status notification bots, and third-party tracking API bridges.',
    growthMarketing: 'B2B demand generation and search visibility for regional and international trade lanes.',
    alt: 'Graphic-novel illustration of a glowing multi-node global freight route map above an intermodal shipping container',
  },
  {
    id: 'tech-consulting',
    group: 'b2b',
    groupLabel: 'Architecture & Advisory',
    scene: 'ind-tech-consulting',
    name: 'Technology Consulting',
    overview:
      'Growing enterprises, software vendors, and digital transformation leaders rely on pragmatic architecture guidance, stack modernization, and clear engineering roadmaps.',
    webApps: 'Modernization blueprints, legacy system migrations, API gateways, and executive capability portals.',
    aiSoftware: 'AI readiness assessments, automation architecture, cloud infrastructure audits, and security reviews.',
    growthMarketing: 'B2B authority positioning, technical SEO, and enterprise lead-capture landing experiences.',
    alt: 'Comic-book illustration of a technology advisor presenting a glowing cloud, audit, and scaling architecture roadmap',
  },
];

const SECTOR_TABS: { id: SectorFilter; label: string }[] = [
  { id: 'all', label: 'All Industries' },
  { id: 'b2b', label: 'Tech Consulting, B2B & Industrial' },
  { id: 'commerce', label: 'Retail, D2C & Real Estate' },
  { id: 'people', label: 'HR, Recruitment & Education' },
];

export function IndustriesPage() {
  const [filter, setFilter] = useState<SectorFilter>('all');

  usePageSeo({
    title: 'Industries & Digital Solutions — Lobryx Technologies',
    description:
      'See how Lobryx Technologies builds websites, Shopify & WooCommerce stores, AI automation, technology consulting, and performance marketing across eight specialized industries.',
    path: '/industries',
    keywords:
      'technology consulting, recruitment HR software, manufacturing B2B websites, real estate digital marketing, retail D2C e-commerce Shopify WooCommerce POD, professional services websites, education LMS platforms, logistics tracking portals',
    ogImage: PAGE_HERO_ASSETS.industries,
    ogImageAlt: 'Industries served by Lobryx Technologies graphic-novel panorama',
    breadcrumbName: 'Industries & Solutions',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Industries Served by Lobryx Technologies',
      url: `${SITE_CONFIG.domain}/industries`,
    },
  });

  const visibleIndustries =
    filter === 'all' ? INDUSTRIES : INDUSTRIES.filter((ind) => ind.group === filter);

  const whatsappHref = buildWhatsAppUrl(
    'Hi Lobryx Technologies, I would like to discuss digital solutions tailored to our industry.'
  );

  return (
    <>
      {/* INDUSTRIES PANORAMA HERO */}
      <section className="border-b border-[#182963] bg-[#040A24] pt-12 pb-16 lg:pt-16 lg:pb-24 halftone-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-mono text-[#2BD4FF]">
                Sector Playbooks · Startups, SMBs &amp; Global Enterprises
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
                Digital ecosystems adapted to{' '}
                <span className="text-[#FF6B00]">how your industry actually operates</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                A manufacturing buyer evaluates specifications differently than a D2C shopper or a
                hiring manager. We combine web engineering, AI automation, enterprise software, and
                performance marketing around each sector&apos;s distinct workflows.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FF6B00] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#E55A00] transition-colors whitespace-nowrap"
                >
                  <span>Discuss Your Sector Needs</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#1E3275] bg-[#0A1642] px-5 py-3.5 text-sm font-semibold text-slate-100 hover:border-[#2BD4FF] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#2BD4FF]" aria-hidden="true" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroComicFrame
                src={PAGE_HERO_ASSETS.industries}
                alt="Panoramic graphic-novel twilight cityscape connecting manufacturing plants, real estate towers, e-commerce logistics hubs, advisory towers, education campuses, and HR complexes"
                caption="Cross-sector architecture — unifying storefronts, operational portals, AI workflows, and growth channels."
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRY CARDS WITH UNIQUE SCENES */}
      <section className="bg-[#F4F7FC] text-[#071033] py-20 lg:py-24 border-b border-[#DCE4F2] halftone-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-semibold text-[#E55A00] mb-2">
                Specialized Industry Playbooks
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#071033]">
                How web, software, AI, and growth unite for each business model
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter industries"
              className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-300 bg-white p-1.5"
            >
              {SECTOR_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    filter === tab.id
                      ? 'bg-[#071033] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#071033]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            {visibleIndustries.map((ind, idx) => (
              <ComicPanelReveal key={ind.id} delay={idx * 0.04}>
                <article className="comic-panel-paper rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-5 bg-[#060E2B] lg:border-r-2 border-b-2 lg:border-b-0 border-[#0B1642] flex items-center">
                    <div className="w-full aspect-[16/9] lg:aspect-auto lg:h-full">
                      <AiGrowthIndustryScene scene={ind.scene} alt={ind.alt} />
                    </div>
                  </div>
                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-mono font-semibold text-[#E55A00] mb-2">
                        {ind.groupLabel}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#071033] mb-3">
                        {ind.name}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                        {ind.overview}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-200 pt-5 text-sm">
                      <div>
                        <p className="font-mono text-xs font-semibold text-[#071033] mb-1">
                          Websites &amp; Apps
                        </p>
                        <p className="text-slate-600 leading-relaxed">{ind.webApps}</p>
                      </div>
                      <div>
                        <p className="font-mono text-xs font-semibold text-[#071033] mb-1">
                          AI &amp; Software
                        </p>
                        <p className="text-slate-600 leading-relaxed">{ind.aiSoftware}</p>
                      </div>
                      <div>
                        <p className="font-mono text-xs font-semibold text-[#071033] mb-1">
                          Performance Growth
                        </p>
                        <p className="text-slate-600 leading-relaxed">{ind.growthMarketing}</p>
                      </div>
                    </div>
                  </div>
                </article>
              </ComicPanelReveal>
            ))}
          </div>
        </div>
      </section>

      {/* BUSINESS STAGES SUPPORTED + CTA */}
      <section className="bg-[#040A24] py-20 halftone-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <ComicPanelReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="comic-panel-dark rounded-xl p-7">
                <p className="text-xs font-mono text-[#FF8533] mb-2">Startups &amp; Founders</p>
                <h3 className="font-display text-xl font-bold text-white mb-2">
                  Credible First Platforms &amp; MVPs
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Launch lean, investor-ready websites, SaaS foundations, and early acquisition
                  experiments built cleanly so you do not have to rebuild from scratch six months
                  later.
                </p>
              </div>
              <div className="comic-panel-dark rounded-xl p-7">
                <p className="text-xs font-mono text-[#2BD4FF] mb-2">Small &amp; Medium Businesses</p>
                <h3 className="font-display text-xl font-bold text-white mb-2">
                  Consolidated Digital Accountability
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Bring website care, cloud hosting, enquiry routing, internal business tools, and
                  ongoing digital marketing under one dependable partner.
                </p>
              </div>
              <div className="comic-panel-dark rounded-xl p-7">
                <p className="text-xs font-mono text-[#FF8533] mb-2">Enterprise &amp; Global Teams</p>
                <h3 className="font-display text-xl font-bold text-white mb-2">
                  Documented Scope &amp; Integration Discipline
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Structured milestones, API integration rigor, multi-stakeholder coordination, and
                  clear technical documentation for international delivery.
                </p>
              </div>
            </div>
          </ComicPanelReveal>

          <ComicPanelReveal>
            <MascotGuideBanner
              speakerTitle="Operating in a specialized niche not listed above?"
              message="We adapt our engineering, automation, and performance marketing playbooks to new verticals regularly—share your workflow and goals with us."
              pose="wave"
              action={
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FF6B00] px-5 py-3 text-sm font-semibold text-white hover:bg-[#E55A00] transition-colors whitespace-nowrap"
                >
                  <span>Share Your Requirements</span>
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
