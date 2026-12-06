import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  CARD_COMIC_ASSETS,
  PAGE_HERO_ASSETS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '../config/siteConfig';
import { usePageSeo, type FaqEntry } from '../hooks/usePageSeo';
import {
  ComicCardImage,
  ComicPanelReveal,
  HeroComicFrame,
  MascotGuideBanner,
  ShopifyPartnerBadge,
} from '../components/LobryxArtwork';
import { StoryDevComicScene, type StoryDevSceneId } from '../components/scenes/StoryAndDevScenes';
import { SeoFaqSection } from '../components/SeoFaqSection';

type DevCategory = 'all' | 'commerce' | 'websites' | 'applications' | 'design-support';

interface DevService {
  id: string;
  category: Exclude<DevCategory, 'all'>;
  categoryLabel: string;
  image?: string;
  storyScene?: StoryDevSceneId;
  title: string;
  description: string;
  focusAreas: string;
  alt: string;
}

const DEV_SERVICES: DevService[] = [
  {
    id: 'shopify-storefronts',
    category: 'commerce',
    categoryLabel: 'E-Commerce Storefronts',
    image: CARD_COMIC_ASSETS.devShopifyCustom,
    title: 'Shopify Storefront Development',
    description:
      'Custom Shopify themes, collection merchandising, mobile-first product pages, payment and shipping setup, and conversion-ready D2C storefronts tailored to your brand.',
    focusAreas: 'Custom Themes · Liquid & Headless · App Setup',
    alt: 'Comic-book illustration of a D2C Shopify storefront designer refining mobile sneaker and apparel collections at twilight',
  },
  {
    id: 'woocommerce-stores',
    category: 'commerce',
    categoryLabel: 'E-Commerce Storefronts',
    image: CARD_COMIC_ASSETS.devWooCustom,
    title: 'WooCommerce Store Development',
    description:
      'Modular WordPress and WooCommerce online stores offering complete ownership, custom checkout fields, B2B/wholesale pricing logic, and tailored plugin integrations.',
    focusAreas: 'WooCommerce · Custom Plugins · Payment Gateways',
    alt: 'Comic-book illustration of an e-commerce engineer building modular WooCommerce storefronts, multi-currency payment cards, and digital retail shelves',
  },
  {
    id: 'pod-dropshipping',
    category: 'commerce',
    categoryLabel: 'E-Commerce Storefronts',
    image: CARD_COMIC_ASSETS.devPodCustom,
    title: 'Print-on-Demand (POD) & Dropshipping Stores',
    description:
      'End-to-end launch of Print-on-Demand apparel, accessories, home goods, and dropshipping stores connected to automated printing, live inventory syncing, and global dispatch.',
    focusAreas: 'POD Integrations · Supplier Sync · Automated Dispatch',
    alt: 'Comic-book illustration of a custom streetwear and creator merchandise POD studio dispatching orders along glowing harbor lanes',
  },
  {
    id: 'bespoke-web',
    category: 'websites',
    categoryLabel: 'Websites',
    storyScene: 'web-bespoke',
    title: 'Bespoke Website Development',
    description:
      'Custom-designed websites crafted from scratch to reflect your distinct positioning—built with semantic SEO markup, responsive layouts, and ultra-fast loading performance.',
    focusAreas: 'Custom Front-End · CMS Setup · Performance Engineering',
    alt: 'Graphic-novel illustration of a custom website design canvas with responsive grid tools and clean editorial layout',
  },
  {
    id: 'corporate-web',
    category: 'websites',
    categoryLabel: 'Websites',
    storyScene: 'web-corporate',
    title: 'Business & Corporate Websites',
    description:
      'Structured corporate web presences that clearly articulate multi-division capabilities, leadership credibility, and B2B enquiry pathways for domestic and global buyers.',
    focusAreas: 'Corporate Portals · Multi-Page Architecture · Lead Routing',
    alt: 'Graphic-novel illustration of modern glass corporate towers paired with an executive digital portal',
  },
  {
    id: 'custom-ecommerce',
    category: 'commerce',
    categoryLabel: 'E-Commerce Storefronts',
    storyScene: 'web-ecommerce',
    title: 'Custom E-Commerce Platforms',
    description:
      'Bespoke multi-vendor marketplaces, dealer ordering portals, and high-SKU retail architectures built when off-the-shelf templates cannot fit your business rules.',
    focusAreas: 'Custom Checkout · Dealer Portals · Marketplace Logic',
    alt: 'Graphic-novel illustration of a custom digital storefront, isometric product package, and verified checkout bag',
  },
  {
    id: 'web-apps',
    category: 'applications',
    categoryLabel: 'Applications',
    storyScene: 'web-webapp',
    title: 'Web Applications',
    description:
      'Interactive browser-based applications—including customer portals, booking engines, operations dashboards, and collaborative workspaces—engineered for responsive daily use.',
    focusAreas: 'Interactive Workspaces · Role Permissions · Real-Time Views',
    alt: 'Graphic-novel illustration of a multi-column interactive web application workspace with analytics charts',
  },
  {
    id: 'custom-software',
    category: 'applications',
    categoryLabel: 'Applications',
    storyScene: 'web-custom-software',
    title: 'Custom Software Development',
    description:
      'Tailor-made internal software engineered around your unique operational rules, connecting legacy databases, third-party APIs, and reporting pipelines cleanly.',
    focusAreas: 'Business Operations · CRM Workflows · API Architecture',
    alt: 'Graphic-novel illustration of a precision software core linked to structured databases and API modules',
  },
  {
    id: 'saas-products',
    category: 'applications',
    categoryLabel: 'Applications',
    storyScene: 'web-saas',
    title: 'SaaS Product Development',
    description:
      'End-to-end engineering for subscription software products—covering multi-tenant data isolation, onboarding workflows, billing integration, and scalable cloud deployment.',
    focusAreas: 'Multi-Tenant Cloud · MVP to Scale · Subscription Architecture',
    alt: 'Graphic-novel illustration of a multi-tenant cloud SaaS platform serving three connected client workspaces',
  },
  {
    id: 'mobile-apps',
    category: 'applications',
    categoryLabel: 'Applications',
    storyScene: 'web-mobile',
    title: 'Mobile Application Development',
    description:
      'Cross-platform and native-ready mobile experiences engineered for crisp touch interactions, secure authentication, and consistent synchronization with your web back-end.',
    focusAreas: 'iOS & Android · API Sync · Offline-Ready Interfaces',
    alt: 'Graphic-novel illustration of dual modern smartphones displaying synchronized mobile app interfaces',
  },
  {
    id: 'ui-ux-design',
    category: 'design-support',
    categoryLabel: 'Design & Support',
    storyScene: 'web-uiux',
    title: 'UI/UX Design',
    description:
      'Research-informed wireframes, interactive prototypes, and reusable component libraries that turn complex workflows into clear, accessible customer journeys.',
    focusAreas: 'User Flows · Design Systems · Accessible Interfaces',
    alt: 'Graphic-novel illustration of a UI/UX design artboard featuring vector curves, typography scales, and color swatches',
  },
  {
    id: 'maintenance-support',
    category: 'design-support',
    categoryLabel: 'Design & Support',
    storyScene: 'web-maintenance',
    title: 'Website Maintenance & Support',
    description:
      'Proactive updates, uptime monitoring, security hardening, cloud hosting oversight, DNS administration, and rapid content or feature iterations long after launch.',
    focusAreas: 'Cloud Hosting · Security Patches · Speed Optimization',
    alt: 'Graphic-novel illustration of an armored server rack connected to a protective security shield',
  },
];

const FILTER_TABS: { id: DevCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'commerce', label: 'Shopify, WooCommerce & POD' },
  { id: 'websites', label: 'Bespoke & Corporate Sites' },
  { id: 'applications', label: 'Software, SaaS & Mobile' },
  { id: 'design-support', label: 'UI/UX & Maintenance' },
];

const DEV_FAQS: FaqEntry[] = [
  {
    question: 'Should our brand choose Shopify, WooCommerce, or a custom e-commerce build?',
    answer:
      'Shopify fits fast-moving D2C and Print-on-Demand brands that want low maintenance and rapid checkout setup. WooCommerce works well when you need deep WordPress content control and custom plugin flexibility, while custom builds serve complex B2B dealer portals or multi-vendor rules.',
  },
  {
    question: 'Do you set up Print-on-Demand (POD) supplier connections and automated fulfillment?',
    answer:
      'Yes. We integrate leading Print-on-Demand and dropshipping fulfillment providers directly with Shopify or WooCommerce so customer orders route automatically to printing and shipping without manual spreadsheets.',
  },
  {
    question: 'Are all websites built with technical SEO and fast mobile loading in mind?',
    answer:
      'Every website and storefront we engineer includes clean semantic HTML, mobile-first layouts, structured schema markup, optimized imagery, and fast Core Web Vitals foundations.',
  },
];

export function WebSoftwarePage() {
  const [activeFilter, setActiveFilter] = useState<DevCategory>('all');

  usePageSeo({
    title: 'Web, Shopify, WooCommerce, POD & Software Development — Lobryx Technologies',
    description:
      'Shopify storefronts, WooCommerce development, Print-on-Demand (POD) and dropshipping stores, bespoke websites, web apps, custom software, SaaS, mobile apps, and UI/UX.',
    path: '/web-software-development',
    keywords:
      'Shopify storefront development, WooCommerce developer India, Print on Demand POD store setup, dropshipping store development, bespoke website development, custom software, SaaS engineering, mobile app development, UI UX design',
    ogImage: PAGE_HERO_ASSETS.webSoftware,
    ogImageAlt: 'Lobryx Technologies Web, Shopify, WooCommerce, POD and Custom Software Development',
    breadcrumbName: 'Web & Software Development',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Web, E-Commerce and Software Development',
      provider: { '@type': 'Organization', name: SITE_CONFIG.brandName, url: SITE_CONFIG.domain },
      areaServed: 'Worldwide',
      serviceType:
        'Shopify Storefronts, WooCommerce Development, Print-on-Demand Stores, Bespoke Websites, Custom Software, SaaS, Mobile Apps, UI/UX Design',
    },
    faqs: DEV_FAQS,
  });

  const visibleServices =
    activeFilter === 'all'
      ? DEV_SERVICES
      : DEV_SERVICES.filter((item) => item.category === activeFilter);

  const whatsappHref = buildWhatsAppUrl(
    'Hi Lobryx team, I would like to discuss a Shopify, WooCommerce, POD store, website, or custom software project.'
  );

  return (
    <>
      {/* PAGE HERO */}
      <section className="border-b border-[#182963] bg-[#040A24] pt-12 pb-16 lg:pt-16 lg:pb-24 halftone-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-mono text-[#2BD4FF]">
                Engineering Portfolio · Websites · E-Commerce · Software
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
                Web, E-Commerce &amp; Software built for{' '}
                <span className="text-[#FF6B00]">speed, clarity, and scale</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                From flagship corporate websites and high-converting Shopify, WooCommerce, and
                Print-on-Demand (POD) storefronts to custom internal software, mobile apps, and
                multi-tenant SaaS products, we build digital foundations that last.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FF6B00] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#E55A00] transition-colors whitespace-nowrap"
                >
                  <span>Request a Technical Scope</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#1E3275] bg-[#0A1642] px-5 py-3.5 text-sm font-semibold text-slate-100 hover:border-[#2BD4FF] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#2BD4FF]" aria-hidden="true" />
                  <span>WhatsApp Engineering Desk</span>
                </a>
              </div>
              <div className="pt-3">
                <ShopifyPartnerBadge variant="card" />
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroComicFrame
                src={PAGE_HERO_ASSETS.webSoftware}
                alt="Graphic-novel software engineering command studio featuring holographic web storefronts, mobile UI wireframes, and modular SaaS architecture"
                caption="Full-stack engineering floor — bespoke websites, Shopify, WooCommerce, POD stores, mobile apps, and SaaS."
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* COMPLETE ILLUSTRATED SERVICE PANELS */}
      <section className="bg-[#F4F7FC] text-[#071033] py-20 lg:py-24 halftone-paper border-b border-[#DCE4F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-semibold text-[#E55A00] mb-2">
                Complete Development Catalog
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#071033]">
                Every build capability illustrated and scoped cleanly
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter development services"
              className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-300 bg-white p-1.5"
            >
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    activeFilter === tab.id
                      ? 'bg-[#071033] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#071033]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleServices.map((service) => (
              <ComicPanelReveal key={service.id}>
                <article className="group comic-panel-paper rounded-xl overflow-hidden h-full flex flex-col">
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#060E2B] border-b-2 border-[#0B1642]">
                    {service.image ? (
                      <ComicCardImage src={service.image} alt={service.alt} />
                    ) : (
                      service.storyScene && (
                        <StoryDevComicScene scene={service.storyScene} alt={service.alt} />
                      )
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-mono font-semibold text-[#E55A00] mb-2">
                        {service.categoryLabel}
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#071033] mb-2.5">
                        {service.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <p className="mt-5 pt-4 border-t border-slate-200 text-xs font-mono text-slate-500">
                      {service.focusAreas}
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
        kicker="Development & E-Commerce FAQ"
        heading="Questions about Shopify, WooCommerce, POD & custom software"
        faqs={DEV_FAQS}
        surface="dark"
      />

      {/* CLOUD & HOSTING INFRASTRUCTURE SUPPORT + CTA */}
      <section className="bg-[#040A24] py-20 halftone-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <ComicPanelReveal>
            <div className="comic-panel-dark rounded-xl p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-mono text-[#2BD4FF]">
                  Included Foundation · Domains, Hosting &amp; Cloud
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  Deployment, DNS, cloud migration, and security managed together
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Great software falters on fragile hosting. We also configure domains, SSL,
                  managed cloud infrastructure, staging environments, and performance tuning so
                  your web properties stay resilient as traffic grows.
                </p>
              </div>
              <div className="lg:col-span-5 grid grid-cols-2 gap-4 text-sm text-slate-200">
                <div className="rounded-lg border border-[#1E3275] bg-[#0B1642] p-4">
                  <p className="font-display font-bold text-white">Cloud Migration</p>
                  <p className="mt-1 text-xs text-slate-300">Clean transitions with minimal downtime</p>
                </div>
                <div className="rounded-lg border border-[#1E3275] bg-[#0B1642] p-4">
                  <p className="font-display font-bold text-white">Domains &amp; DNS</p>
                  <p className="mt-1 text-xs text-slate-300">Structured records and SSL readiness</p>
                </div>
                <div className="rounded-lg border border-[#1E3275] bg-[#0B1642] p-4">
                  <p className="font-display font-bold text-white">Security Hardening</p>
                  <p className="mt-1 text-xs text-slate-300">Backups, patching, and access control</p>
                </div>
                <div className="rounded-lg border border-[#1E3275] bg-[#0B1642] p-4">
                  <p className="font-display font-bold text-white">Core Web Vitals</p>
                  <p className="mt-1 text-xs text-slate-300">Lean assets and responsive speed</p>
                </div>
              </div>
            </div>
          </ComicPanelReveal>

          <ComicPanelReveal>
            <MascotGuideBanner
              speakerTitle="Need help choosing the right build architecture?"
              message="Share whether you are launching a Shopify boutique, WooCommerce store, POD brand, bespoke website, mobile app, or custom SaaS platform—we will outline a clean roadmap."
              pose="point"
              action={
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FF6B00] px-5 py-3 text-sm font-semibold text-white hover:bg-[#E55A00] transition-colors whitespace-nowrap"
                >
                  <span>Plan Your Build</span>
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
