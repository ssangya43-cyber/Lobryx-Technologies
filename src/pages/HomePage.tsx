import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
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
  LobryxMascotEmblem,
  MascotGuideBanner,
  ShopifyPartnerBadge,
} from '../components/LobryxArtwork';
import { CinematicIntro } from '../components/CinematicIntro';
import { SeoFaqSection } from '../components/SeoFaqSection';

const ECOMMERCE_STOREFRONT_CARDS = [
  {
    platform: 'Shopify Storefronts',
    image: CARD_COMIC_ASSETS.shopifyStorefront,
    title: 'Custom Shopify Storefronts & D2C Boutiques',
    description:
      'High-converting Shopify themes, custom collection flows, mobile-first checkouts, payment gateway integrations, and speed-tuned storefronts engineered for modern D2C brands.',
    tags: 'Shopify Themes · Checkout UX · App Integrations',
    alt: 'Comic-book illustration of an e-commerce specialist operating a high-converting Shopify storefront with floating product cards and parcel tracking',
  },
  {
    platform: 'WooCommerce Stores',
    image: CARD_COMIC_ASSETS.woocommerceStore,
    title: 'Modular WooCommerce & WordPress Commerce',
    description:
      'Flexible WooCommerce stores built for full content control, multi-SKU catalogs, regional tax and shipping rules, custom plugins, and clean ERP or inventory synchronization.',
    tags: 'WooCommerce · Custom Plugins · Inventory Sync',
    alt: 'Comic-book illustration of a modular WooCommerce store engineering bay with customizable plugin blocks and live order dashboards',
  },
  {
    platform: 'POD & Dropshipping',
    image: CARD_COMIC_ASSETS.podDropshipping,
    title: 'Print-on-Demand (POD) & Dropshipping Stores',
    description:
      'Launch custom merchandise and automated dropshipping stores wired directly to print-on-demand fulfillment partners, product mockups, automated order routing, and global shipping.',
    tags: 'Print-on-Demand · Automated Fulfillment · Global Shipping',
    alt: 'Comic-book illustration of a Print-on-Demand and Dropshipping studio printing custom hoodies, sneakers, tote bags, and mugs onto express delivery lanes',
  },
];

const CORE_CAPABILITIES: {
  title: string;
  summary: string;
  deliverables: string;
  path: string;
  cta: string;
  image: string;
  alt: string;
}[] = [
  {
    title: 'Web & Software Development',
    summary:
      'Custom corporate websites, interactive web applications, custom internal software, SaaS platforms, mobile apps, UI/UX systems, and dependable post-launch maintenance.',
    deliverables: 'Bespoke Websites · Web Apps · SaaS · Mobile Apps',
    path: '/web-software-development',
    cta: 'Explore Development',
    image: CARD_COMIC_ASSETS.homeWebSoftware,
    alt: 'Comic-book illustration of software engineers crafting responsive websites, SaaS dashboards, and mobile apps in a twilight glass studio',
  },
  {
    title: 'AI & Automation Solutions',
    summary:
      'Practical conversational assistants, connected API workflows, recruitment technology, and purpose-built enterprise suites including ATS, HRMS, and LMS.',
    deliverables: 'AI Chatbots · Process Automation · ATS / HRMS / LMS',
    path: '/ai-automation',
    cta: 'Explore AI Solutions',
    image: CARD_COMIC_ASSETS.homeAiEngine,
    alt: 'Comic-book illustration of a sleek AI hologram assistant coordinating automated conversations, documents, and talent radars',
  },
  {
    title: 'Performance Marketing, Physical Campaigns & Branding',
    summary:
      'Structured Meta, Google, and YouTube campaigns paired with AI-assisted creative production, technical SEO, outdoor physical marketing, packaging, and cohesive brand identity.',
    deliverables: 'Paid Media · AI Creatives · Physical Marketing · Branding',
    path: '/performance-marketing',
    cta: 'Explore Marketing',
    image: CARD_COMIC_ASSETS.homeGrowthAds,
    alt: 'Comic-book illustration of a performance marketing creative studio with social video ad monitors and growth analytics charts',
  },
  {
    title: 'Cloud, Security & Technical Hiring',
    summary:
      'Domain architecture, managed cloud migrations, website security hardening, technical consulting, and structured engineering hiring for scaling teams.',
    deliverables: 'Cloud Hosting · Security · Tech Advisory · Hiring',
    path: '/about',
    cta: 'How Lobryx Works',
    image: CARD_COMIC_ASSETS.homeCloudConsulting,
    alt: 'Comic-book illustration of armored cloud infrastructure towers with protective cyan shields above a futuristic twilight city',
  },
];

const FEATURED_SOLUTIONS: {
  category: string;
  title: string;
  description: string;
  to: string;
  image: string;
  alt: string;
}[] = [
  {
    category: 'Enterprise Software',
    title: 'Unified ATS, HRMS & LMS Operations',
    description:
      'Purpose-built internal platforms that organize hiring pipelines, employee lifecycle administration, and structured training modules in one ecosystem.',
    to: '/ai-automation',
    image: CARD_COMIC_ASSETS.featuredAtsHrmsLms,
    alt: 'Comic-book illustration of an enterprise HR, recruitment pipeline, employee workspace, and digital training operations floor',
  },
  {
    category: 'Commerce & Portals',
    title: 'Conversion-Ready Storefronts & B2B Portals',
    description:
      'Fast-loading bespoke websites, Shopify and WooCommerce builds, POD stores, and dealer portals crafted for clear navigation and clean checkout flows.',
    to: '/web-software-development',
    image: CARD_COMIC_ASSETS.featuredB2bCommerce,
    alt: 'Comic-book illustration of a modern B2B commerce command room with holographic product catalogs, mobile checkout, and supply routes',
  },
  {
    category: 'Growth Engine',
    title: 'Full-Funnel Paid Media & AI Creative Testing',
    description:
      'Coordinated ad creatives, dedicated landing pages, and transparent attribution tracking across Meta, Google Search, and YouTube.',
    to: '/performance-marketing',
    image: CARD_COMIC_ASSETS.featuredGrowthEngine,
    alt: 'Comic-book illustration of creative strategists comparing split-tested social video ads and glowing conversion funnel charts',
  },
];

const WHY_LOBRYX = [
  {
    heading: 'One Accountable Partner Across Disciplines',
    copy: 'Engineering, e-commerce, AI systems, cloud infrastructure, and paid media teams collaborate under one roof—preventing handoff delays between separate vendors.',
  },
  {
    heading: 'Built Around Commercial Workflows',
    copy: 'Every architecture decision begins with how your customers buy, how your staff operate daily, and what data leadership actually needs to review.',
  },
  {
    heading: 'Flexible Scope From Startup to Enterprise',
    copy: 'Whether launching a first Shopify store or connecting multi-department enterprise portals, engagements are structured cleanly with transparent milestones.',
  },
  {
    heading: 'Ongoing Stewardship After Launch',
    copy: 'Websites and software evolve after release. We stay involved with maintenance, security updates, campaign testing, and responsive technical support.',
  },
];

const INDUSTRY_DIRECTORY = [
  { name: 'Recruitment & HR', focus: 'Candidate pipelines, ATS portals, and screening workflows' },
  { name: 'Manufacturing & Industrial', focus: 'Capability catalogs, RFQ forms, and dealer portals' },
  { name: 'Real Estate', focus: 'Property discovery hubs, lead capture, and project launch pages' },
  { name: 'Retail & E-Commerce', focus: 'Shopify, WooCommerce, POD stores, and acquisition campaigns' },
  { name: 'Professional Services', focus: 'Authority websites, client workspaces, and intake automation' },
  { name: 'Education & Training', focus: 'LMS platforms, student enrollment, and digital outreach' },
  { name: 'Logistics & Supply Chain', focus: 'Shipment tracking portals, dispatch automation, and partner APIs' },
  { name: 'Technology Consulting', focus: 'Architecture roadmaps, cloud audits, AI readiness, and modernization' },
];

const HOME_FAQS: FaqEntry[] = [
  {
    question: 'What services does Lobryx Technologies provide?',
    answer:
      'Lobryx Technologies delivers bespoke websites, Shopify storefronts, WooCommerce stores, Print-on-Demand (POD) and dropshipping builds, custom software, mobile apps, AI chatbots and automation, ATS/HRMS/LMS platforms, cloud hosting, and performance marketing across Meta, Google, YouTube, and SEO.',
  },
  {
    question: 'Can Lobryx build and market a Shopify, WooCommerce, or POD store end to end?',
    answer:
      'Yes. Our engineering and growth teams work together to design the storefront, configure payments, shipping, and print-on-demand fulfillment integrations, optimize technical SEO, and run Meta, Google, and AI-assisted creative ad campaigns.',
  },
  {
    question: 'Where is Lobryx Technologies located and which regions do you serve?',
    answer:
      'Lobryx Technologies operates from Gurgaon, Haryana, India, under CEO Ankur Mishra, and collaborates directly with startups, SMBs, and global enterprises worldwide.',
  },
  {
    question: 'How do we start a project discussion with Lobryx Technologies?',
    answer:
      'You can submit a project brief on our Contact page, email letsbuild@lobryx.com, or message our WhatsApp Project Desk directly on +91 93191 83258.',
  },
];

export function HomePage() {
  usePageSeo({
    title: 'Lobryx Technologies — Web Development, Shopify, AI & Performance Marketing',
    description:
      'Lobryx Technologies builds Shopify storefronts, WooCommerce and POD stores, bespoke websites, custom software, AI automation, ATS/HRMS/LMS systems, and performance marketing campaigns.',
    path: '/',
    keywords:
      'Lobryx Technologies, web development Gurgaon, Shopify storefront agency, WooCommerce development, Print on Demand POD stores, dropshipping store development, AI automation, ATS HRMS LMS, performance marketing Meta Google YouTube Ads, SEO',
    ogImage: PAGE_HERO_ASSETS.home,
    ogImageAlt: 'Lobryx Technologies comic studio — Web Development, Shopify, AI Automation, and Performance Marketing',
    faqs: HOME_FAQS,
  });

  const whatsappHref = buildWhatsAppUrl(
    'Hi Lobryx Technologies, I visited your website and would like to discuss a project.'
  );

  return (
    <>
      <CinematicIntro />

      {/* HERO SECTION: Cinematic Graphic-Novel Welcome */}
      <section className="relative overflow-hidden border-b border-[#182963] bg-[#040A24] halftone-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-14 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#2BD4FF]">
                <span>Lobryx Technologies</span>
                <span aria-hidden="true">·</span>
                <span>Web, E-Commerce, AI &amp; Growth Studio</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.08]">
                We Don&apos;t Just Build Digital. We Build{' '}
                <span className="text-[#FF6B00]">What&apos;s Next.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                From powerful websites, Shopify and WooCommerce storefronts, and intelligent AI
                solutions to digital growth and performance marketing, Lobryx helps businesses turn
                ambitious ideas into measurable digital experiences.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FF6B00] px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition-colors duration-150 hover:bg-[#E55A00] whitespace-nowrap"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#1E3275] bg-[#0A1642] px-5 py-3.5 text-sm sm:text-base font-semibold text-slate-100 transition-colors duration-150 hover:border-[#2BD4FF] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#2BD4FF]" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <div className="pt-4 border-t border-[#16265C] text-xs sm:text-sm text-slate-400 flex flex-wrap gap-x-4 gap-y-2">
                <span>Headquartered in {SITE_CONFIG.location}</span>
                <span aria-hidden="true">·</span>
                <span>{SITE_CONFIG.serviceArea}</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroComicFrame
                src={PAGE_HERO_ASSETS.home}
                alt="Lobryx orange lobster mascot welcoming visitors inside a futuristic graphic-novel technology studio with architectural blueprints and AI systems"
                caption="Lobryx Digital Universe — Engineering, E-Commerce, Artificial Intelligence, and Growth Campaigns."
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* DEDICATED E-COMMERCE SHOWCASE: SHOPIFY, WOOCOMMERCE & POD STORES */}
      <section className="bg-[#060E2B] py-20 lg:py-24 border-b border-[#182963]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-mono text-[#FF8533] mb-2">
                E-Commerce &amp; D2C Storefront Engineering
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                Shopify Storefronts, WooCommerce &amp; Print-on-Demand (POD) Stores
              </h2>
              <p className="mt-3 text-base text-slate-300 leading-relaxed">
                Launch conversion-ready online stores designed for crisp brand storytelling, rapid
                mobile checkout, automated fulfillment, and seamless marketing attribution.
              </p>
              <Link
                to="/web-software-development"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#2BD4FF] hover:text-[#FF8533] transition-colors whitespace-nowrap"
              >
                <span>View all development services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="shrink-0">
              <ShopifyPartnerBadge variant="card" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {ECOMMERCE_STOREFRONT_CARDS.map((store) => (
              <ComicPanelReveal key={store.platform}>
                <article className="group comic-panel-dark rounded-xl overflow-hidden h-full flex flex-col">
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#040A24] border-b border-[#1E3275]">
                    <ComicCardImage src={store.image} alt={store.alt} />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-mono text-[#2BD4FF] mb-2">{store.platform}</p>
                      <h3 className="font-display text-xl font-bold text-white mb-2.5">
                        {store.title}
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed">{store.description}</p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#182963] flex items-center justify-between gap-3">
                      <span className="text-xs font-mono text-slate-400">{store.tags}</span>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#FF8533] hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Build Store</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </ComicPanelReveal>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN SERVICES OVERVIEW WITH COMIC ART IN EVERY CARD */}
      <section className="bg-[#F4F7FC] text-[#071033] py-20 lg:py-24 halftone-paper border-b border-[#DCE4F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ComicPanelReveal className="max-w-3xl mb-14">
            <p className="text-xs font-mono font-semibold text-[#E55A00] mb-2">
              What Lobryx Builds
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#071033]">
              Technology, automation, and acquisition engineered as one system
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Modern businesses rarely need an isolated website or a disconnected ad account. They
              need fast front-end experiences, reliable operational software, practical AI tools,
              and disciplined marketing that feed one another cleanly.
            </p>
          </ComicPanelReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
            {CORE_CAPABILITIES.map((service) => (
              <ComicPanelReveal key={service.title}>
                <article className="group comic-panel-paper rounded-xl overflow-hidden h-full flex flex-col">
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#060E2B] border-b-2 border-[#0B1642]">
                    <ComicCardImage src={service.image} alt={service.alt} />
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-mono font-semibold text-[#E55A00] mb-2">
                        {service.deliverables}
                      </p>
                      <h3 className="font-display text-2xl font-bold text-[#071033] mb-3">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {service.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-slate-200">
                      <Link
                        to={service.path}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#071033] hover:text-[#E55A00] transition-colors"
                      >
                        <span>{service.cta}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </ComicPanelReveal>
            ))}
          </div>
        </div>
      </section>

      {/* PERFORMANCE MARKETING SPOTLIGHT & FEATURED SOLUTIONS WITH COMIC PICTURES */}
      <section className="bg-[#060E2B] py-20 lg:py-24 border-b border-[#182963]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <ComicPanelReveal>
            <div className="comic-panel-dark rounded-xl p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <p className="text-xs font-mono text-[#FF8533]">
                  Spotlight Division · Paid Media · Physical Marketing · Brand Identity
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                  Performance Marketing, Physical Campaigns &amp; Branding built as one engine
                </h2>
                <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                  From Meta, Google, and YouTube campaigns and AI-assisted ad visuals to outdoor
                  hoardings, exhibition booths, product packaging, brand identity systems, and
                  technical SEO, our marketing division aligns online and offline growth seamlessly.
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-mono text-[#2BD4FF] pt-1">
                  <span>Meta &amp; Google Ads</span>
                  <span aria-hidden="true">·</span>
                  <span>AI Ad Creatives &amp; Video</span>
                  <span aria-hidden="true">·</span>
                  <span>Physical &amp; Offline Marketing</span>
                  <span aria-hidden="true">·</span>
                  <span>Brand Identity &amp; Packaging</span>
                  <span aria-hidden="true">·</span>
                  <span>SEO &amp; Landing Pages</span>
                </div>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-center gap-3">
                <Link
                  to="/performance-marketing"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FF6B00] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#E55A00] transition-colors whitespace-nowrap"
                >
                  <span>Explore Performance Marketing</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </ComicPanelReveal>

          <div>
            <ComicPanelReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-mono text-[#2BD4FF] mb-2">Featured Solutions</p>
                <h2 className="font-display text-3xl font-extrabold text-white">
                  Practical digital systems ready for real operational load
                </h2>
              </div>
              <Link
                to="/web-software-development"
                className="text-sm font-semibold text-[#FF8533] hover:text-white transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>View full engineering catalog</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </ComicPanelReveal>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {FEATURED_SOLUTIONS.map((item) => (
                <ComicPanelReveal key={item.title}>
                  <article className="group comic-panel-dark rounded-xl overflow-hidden h-full flex flex-col">
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#040A24] border-b border-[#1E3275]">
                      <ComicCardImage src={item.image} alt={item.alt} />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-mono text-[#2BD4FF] mb-2">{item.category}</p>
                        <h3 className="font-display text-xl font-bold text-white mb-2.5">
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-[#182963]">
                        <Link
                          to={item.to}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF8533] hover:text-white transition-colors"
                        >
                          <span>See solution details</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </ComicPanelReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE LOBRYX & INDUSTRIES SNAPSHOT */}
      <section className="bg-[#040A24] py-20 lg:py-24 border-b border-[#182963] halftone-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <ComicPanelReveal className="lg:col-span-5 space-y-5">
              <p className="text-xs font-mono text-[#FF8533]">Why Businesses Choose Lobryx</p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                Technical rigor paired with creative clarity
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Led by CEO {SITE_CONFIG.ceo}, Lobryx Technologies combines clean software
                architecture with bold visual communication so your digital platforms look
                unmistakable and work dependably every day.
              </p>
              <div className="pt-2 flex items-center gap-4">
                <LobryxMascotEmblem className="h-16 w-16 shrink-0" pose="point" />
                <div className="comic-callout rounded-lg px-4 py-3 text-sm font-medium">
                  &ldquo;Clear architecture, honest timelines, and zero bloated handoffs.&rdquo;
                </div>
              </div>
            </ComicPanelReveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_LOBRYX.map((pillar) => (
                <ComicPanelReveal key={pillar.heading}>
                  <div className="comic-panel-dark rounded-xl p-6 h-full">
                    <h3 className="font-display text-lg font-bold text-white">{pillar.heading}</h3>
                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">{pillar.copy}</p>
                  </div>
                </ComicPanelReveal>
              ))}
            </div>
          </div>

          <ComicPanelReveal>
            <div className="border-t border-[#182963] pt-16">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="text-xs font-mono text-[#2BD4FF] mb-2">Industries Served</p>
                  <h2 className="font-display text-3xl font-extrabold text-white">
                    Tailored digital infrastructure across specialized sectors
                  </h2>
                </div>
                <Link
                  to="/industries"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF8533] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Explore all industry playbooks</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {INDUSTRY_DIRECTORY.map((ind) => (
                  <Link
                    key={ind.name}
                    to="/industries"
                    className="group rounded-xl border border-[#1A2D6E] bg-[#081238] p-5 transition-colors hover:border-[#FF6B00]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-white group-hover:text-[#FF8533] transition-colors">
                        {ind.name}
                      </h3>
                      <ArrowUpRight
                        className="h-4 w-4 text-slate-400 group-hover:text-[#FF8533] transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">{ind.focus}</p>
                  </Link>
                ))}
              </div>
            </div>
          </ComicPanelReveal>
        </div>
      </section>

      {/* SEO FAQ SECTION FOR SEARCH RICH SNIPPETS */}
      <SeoFaqSection
        kicker="Frequently Asked Questions"
        heading="Common questions about working with Lobryx Technologies"
        faqs={HOME_FAQS}
        surface="dark"
      />

      {/* FINAL HOME CTA */}
      <section className="bg-[#040A24] py-16 halftone-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MascotGuideBanner
            speakerTitle="Ready to map out your next build?"
            message="Share your Shopify, WooCommerce, POD store, custom software, AI workflow, or performance marketing brief directly with the Lobryx team."
            pose="wave"
            action={
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FF6B00] px-5 py-3 text-sm font-semibold text-white hover:bg-[#E55A00] transition-colors whitespace-nowrap"
                >
                  <span>Discuss Your Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#1E3275] bg-[#0A1642] px-4 py-3 text-sm font-semibold text-slate-100 hover:border-[#2BD4FF] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#2BD4FF]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            }
          />
        </div>
      </section>
    </>
  );
}
