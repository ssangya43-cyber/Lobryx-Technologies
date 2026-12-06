import React from 'react';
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
} from '../components/LobryxArtwork';
import { AiGrowthIndustryScene, type AiGrowthIndustrySceneId } from '../components/scenes/AiGrowthIndustryScenes';
import { SeoFaqSection } from '../components/SeoFaqSection';

interface MarketingPillarCard {
  id: string;
  scene?: AiGrowthIndustrySceneId;
  image?: string;
  division: string;
  title: string;
  description: string;
  capabilities: string[];
  alt: string;
}

const PAID_ADVERTISING_CARDS: MarketingPillarCard[] = [
  {
    id: 'paid-meta',
    scene: 'mkt-meta',
    division: 'Paid Social',
    title: 'Meta, Facebook & Instagram Advertising',
    description:
      'Structured social media acquisition funnels engineered to capture attention across feeds, Reels, and Stories with disciplined audience segmentation and ongoing budget pacing.',
    capabilities: [
      'Meta Ads account & pixel configuration',
      'Facebook & Instagram full-funnel campaign architecture',
      'Audience prospecting, retargeting, and lookalike testing',
      'Continuous creative rotation and campaign optimisation',
    ],
    alt: 'Graphic-novel illustration of social media ad storyboard panels connected to audience radar rings',
  },
  {
    id: 'paid-google',
    scene: 'mkt-google',
    division: 'Search & Video Media',
    title: 'Google Ads & YouTube Advertising',
    description:
      'High-intent search campaigns and visual YouTube placements structured around clear keyword intent, clean negative-keyword hygiene, and tightly matched destination pages.',
    capabilities: [
      'Google Search, Display, and Performance Max management',
      'YouTube in-stream and discovery video advertising',
      'Keyword intent mapping and bid strategy governance',
      'Campaign strategy, pacing reviews, and ongoing optimisation',
    ],
    alt: 'Graphic-novel illustration of a high-intent search console paired with YouTube video ad screens',
  },
];

const AI_ADVERTISING_CARDS: MarketingPillarCard[] = [
  {
    id: 'ai-creatives',
    scene: 'mkt-ai-creative',
    division: 'AI Creative Studio',
    title: 'AI-Assisted Ad Creatives & Campaign Visuals',
    description:
      'Accelerate visual production without sacrificing brand consistency. Our creative strategists combine art direction with AI-assisted workflows to produce rapid, testable visual concepts.',
    capabilities: [
      'AI-assisted ad creatives tailored to brand guidelines',
      'AI-generated campaign visuals for seasonal and product launches',
      'Rapid multi-angle creative testing and hook variations',
      'Audience research and structured campaign messaging insights',
    ],
    alt: 'Graphic-novel illustration of an AI creative studio generating three distinct split-tested ad visual variations',
  },
  {
    id: 'ai-video',
    scene: 'mkt-ai-video',
    division: 'AI Video Production',
    title: 'AI-Assisted Video Advertisements & Testing',
    description:
      'Short-form promotional spots, product explainers, and motion-driven ad variations built for vertical social feeds and YouTube placements—designed for structured split testing.',
    capabilities: [
      'AI-assisted video advertisements and storyboard iteration',
      'Hook, visual pacing, and call-to-action variation sets',
      'Format adaptation across Reels, Shorts, and widescreen video',
      'Creative fatigue monitoring and systematic refresh cycles',
    ],
    alt: 'Graphic-novel illustration of a multi-track video editing studio and dynamic ad timeline monitor',
  },
];

const DIGITAL_GROWTH_CARDS: MarketingPillarCard[] = [
  {
    id: 'growth-seo-cro',
    scene: 'mkt-seo-cro',
    division: 'Organic & Conversion',
    title: 'SEO, Social Media & Lead Generation',
    description:
      'Build lasting search visibility and stronger conversion rates by aligning technical SEO, editorial content, social presence, and dedicated conversion-focused landing pages.',
    capabilities: [
      'Technical and on-page Search Engine Optimisation (SEO)',
      'Organic social media marketing and brand storytelling',
      'Structured lead generation campaigns and enquiry flows',
      'Conversion optimisation (CRO) and user journey audits',
    ],
    alt: 'Graphic-novel illustration of a conversion funnel paired with ascending organic search visibility pillars',
  },
  {
    id: 'growth-analytics',
    scene: 'mkt-analytics',
    division: 'Measurement & Landing Pages',
    title: 'Landing Pages, Campaign Management & Analytics',
    description:
      'Because paid clicks are wasted on slow or confusing destinations, we design dedicated campaign landing pages wired to clean conversion tracking and transparent reporting.',
    capabilities: [
      'Dedicated high-speed landing page development',
      'End-to-end digital campaign management and pacing',
      'Analytics, event tracking, and clear performance reporting',
      'Transparent test logs grounded in verified account data',
    ],
    alt: 'Graphic-novel illustration of an executive analytics console tracking multi-channel campaign performance trends',
  },
];

const PHYSICAL_BRANDING_CARDS: MarketingPillarCard[] = [
  {
    id: 'physical-offline',
    image: CARD_COMIC_ASSETS.mktPhysicalMarketing,
    division: 'Physical & Offline Marketing',
    title: 'Outdoor Hoardings, Events & Print Campaigns',
    description:
      'Extend your brand presence into high-visibility real-world spaces with cohesive outdoor hoardings, trade-show booths, retail signage, and print collaterals connected seamlessly to digital QR journeys.',
    capabilities: [
      'Outdoor hoardings, billboards, and transit media creative design',
      'Trade-show exhibition booths, standees, and event activation kits',
      'Retail point-of-sale displays, store signage, and print brochures',
      'QR-enabled offline-to-online campaign tracking and landing pages',
    ],
    alt: 'Comic-book illustration of illuminated city billboards, retail storefront signage, exhibition trade-show booths, and printed promotional brochures',
  },
  {
    id: 'brand-identity',
    image: CARD_COMIC_ASSETS.mktBrandIdentity,
    division: 'Brand Strategy & Visual Identity',
    title: 'Brand Identity, Packaging & Corporate Branding',
    description:
      'Build an unmistakable brand system across every physical and digital touchpoint—combining sharp positioning, visual identity architecture, packaging design, and comprehensive brand guidelines.',
    capabilities: [
      'Brand positioning, visual identity systems, and typography guidelines',
      'Retail & D2C product packaging, unboxing boxes, and merchandise design',
      'Corporate stationery, pitch decks, brochures, and company profiles',
      'Unified brand books keeping offline collateral and digital ads in sync',
    ],
    alt: 'Comic-book illustration of an Indian art director crafting product packaging boxes, color swatches, corporate stationery, tote bags, and a brand guidelines book',
  },
];

const MARKETING_FAQS: FaqEntry[] = [
  {
    question: 'Which paid advertising platforms does Lobryx manage?',
    answer:
      'We plan, build, and optimize campaigns across Meta Ads (Facebook and Instagram), Google Ads (Search, Shopping, Display, and Performance Max), and YouTube advertising.',
  },
  {
    question: 'How does AI-Powered Advertising improve our campaign workflow?',
    answer:
      'AI-assisted creative production lets our strategists test more visual hooks, campaign variations, and short-form video concepts rapidly while maintaining strict brand consistency and human creative oversight.',
  },
  {
    question: 'Do you handle physical marketing, offline collaterals, and branding alongside digital ads?',
    answer:
      'Yes. We design brand identity systems, product packaging, corporate profiles, outdoor hoardings, retail displays, trade-show booths, and print collaterals—and tie offline campaigns directly to tracked QR landing pages.',
  },
  {
    question: 'Do you also build landing pages and configure analytics for ad campaigns?',
    answer:
      'Yes. Because Lobryx combines engineering and performance marketing under one roof, we design fast dedicated landing pages and configure clean event tracking so campaign reporting stays accurate.',
  },
];

export function PerformanceMarketingPage() {
  usePageSeo({
    title: 'Performance Marketing, Branding, Physical Marketing & SEO — Lobryx Technologies',
    description:
      'Meta Ads, Google Ads, YouTube advertising, AI-assisted creatives and video ads, SEO, CRO, physical marketing, outdoor hoardings, exhibition collaterals, packaging, and brand identity.',
    path: '/performance-marketing',
    keywords:
      'performance marketing agency India, physical marketing Gurgaon, brand identity design, packaging design, outdoor hoardings trade show booth design, Meta Ads agency, Google Ads management, YouTube advertising, AI ad creatives, SEO services',
    ogImage: PAGE_HERO_ASSETS.performanceMarketing,
    ogImageAlt: 'Lobryx Technologies Performance Marketing, Physical Marketing and Branding Studio',
    breadcrumbName: 'Performance Marketing & Branding',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Performance Marketing, Physical Marketing and Branding',
      provider: { '@type': 'Organization', name: SITE_CONFIG.brandName, url: SITE_CONFIG.domain },
      serviceType:
        'Paid Advertising, Meta Ads, Google Ads, YouTube Ads, AI-Powered Advertising, SEO, CRO, Physical Marketing, Brand Identity, Packaging Design',
    },
    faqs: MARKETING_FAQS,
  });

  const whatsappHref = buildWhatsAppUrl(
    'Hello Lobryx team, I want to discuss Paid Ads, AI-assisted creatives, Physical Marketing, Branding, or SEO campaigns.'
  );

  return (
    <>
      {/* PROMINENT PERFORMANCE MARKETING HERO */}
      <section className="border-b border-[#182963] bg-[#040A24] pt-12 pb-16 lg:pt-16 lg:pb-24 halftone-warm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-mono text-[#FF8533]">
                Flagship Growth Division · Paid Media · AI Creatives · Physical Marketing · Branding
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
                Performance Marketing,{' '}
                <span className="text-[#FF6B00]">Physical Campaigns &amp; Branding</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Great businesses deserve unmistakable visibility online and offline. Lobryx combines
                Meta, Google, and YouTube advertising with AI-assisted creatives, technical SEO,
                physical outdoor and event marketing, and cohesive brand identity design.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FF6B00] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#E55A00] transition-colors whitespace-nowrap"
                >
                  <span>Plan a Growth Campaign</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#1E3275] bg-[#0A1642] px-5 py-3.5 text-sm font-semibold text-slate-100 hover:border-[#2BD4FF] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#2BD4FF]" aria-hidden="true" />
                  <span>Talk to Growth Team</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroComicFrame
                src={PAGE_HERO_ASSETS.performanceMarketing}
                alt="Graphic-novel performance marketing creative studio with panoramic video ad storyboards, audience targeting radar, and growth campaign monitors"
                caption="Lobryx Growth Studio — Paid advertising strategy, AI-assisted creative iteration, and conversion measurement."
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* PAID ADVERTISING */}
      <section className="bg-[#060E2B] py-20 border-b border-[#182963]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ComicPanelReveal className="max-w-3xl mb-12">
            <p className="text-xs font-mono text-[#FF8533] mb-2">Paid Advertising</p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              Multi-channel media campaigns managed with discipline
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              We structure campaigns around clear audience signals, testable offers, and clean
              tracking—refining spend allocation continuously as live campaign data comes in.
            </p>
          </ComicPanelReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PAID_ADVERTISING_CARDS.map((card) => (
              <ComicPanelReveal key={card.id}>
                <article className="comic-panel-dark rounded-xl overflow-hidden h-full flex flex-col">
                  <div className="aspect-[16/9] w-full bg-[#040A24] border-b border-[#1E3275]">
                    {card.scene && <AiGrowthIndustryScene scene={card.scene} alt={card.alt} />}
                  </div>
                  <div className="p-7 flex-1 flex flex-col">
                    <p className="text-xs font-mono text-[#2BD4FF] mb-2">{card.division}</p>
                    <h3 className="font-display text-2xl font-bold text-white mb-3">
                      {card.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-5">
                      {card.description}
                    </p>
                    <ul className="mt-auto space-y-2 border-t border-[#182963] pt-4 text-sm text-slate-200">
                      {card.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2.5">
                          <span className="text-[#FF6B00] font-bold" aria-hidden="true">
                            —
                          </span>
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </ComicPanelReveal>
            ))}
          </div>
        </div>
      </section>

      {/* AI-POWERED ADVERTISING */}
      <section className="bg-[#F4F7FC] text-[#071033] py-20 lg:py-24 border-b border-[#DCE4F2] halftone-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ComicPanelReveal className="max-w-3xl mb-12">
            <p className="text-xs font-mono font-semibold text-[#E55A00] mb-2">
              AI-Powered Advertising
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#071033]">
              Faster creative exploration powered by human art direction &amp; AI tools
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Modern ad platforms reward fresh, relevant creatives. We blend AI-assisted visual
              production with human brand strategy to test more angles, formats, and audience
              messages cleanly.
            </p>
          </ComicPanelReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {AI_ADVERTISING_CARDS.map((card) => (
              <ComicPanelReveal key={card.id}>
                <article className="comic-panel-paper rounded-xl overflow-hidden h-full flex flex-col">
                  <div className="aspect-[16/9] w-full bg-[#060E2B] border-b-2 border-[#0B1642]">
                    {card.scene && <AiGrowthIndustryScene scene={card.scene} alt={card.alt} />}
                  </div>
                  <div className="p-7 flex-1 flex flex-col">
                    <p className="text-xs font-mono font-semibold text-[#E55A00] mb-2">
                      {card.division}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#071033] mb-3">
                      {card.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                      {card.description}
                    </p>
                    <ul className="mt-auto space-y-2 border-t border-slate-200 pt-4 text-sm text-slate-700">
                      {card.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2.5">
                          <span className="text-[#E55A00] font-bold" aria-hidden="true">
                            —
                          </span>
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </ComicPanelReveal>
            ))}
          </div>
        </div>
      </section>

      {/* DIGITAL GROWTH & TRANSPARENCY COMMITMENT */}
      <section className="bg-[#040A24] py-20 lg:py-24 halftone-dark border-b border-[#182963]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <ComicPanelReveal className="max-w-3xl mb-12">
              <p className="text-xs font-mono text-[#2BD4FF] mb-2">
                Digital Growth &amp; Analytics
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                Search visibility, conversion engineering, and clear reporting
              </h2>
            </ComicPanelReveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {DIGITAL_GROWTH_CARDS.map((card) => (
                <ComicPanelReveal key={card.id}>
                  <article className="comic-panel-dark rounded-xl overflow-hidden h-full flex flex-col">
                    <div className="aspect-[16/9] w-full bg-[#040A24] border-b border-[#1E3275]">
                      {card.scene && <AiGrowthIndustryScene scene={card.scene} alt={card.alt} />}
                    </div>
                    <div className="p-7 flex-1 flex flex-col">
                      <p className="text-xs font-mono text-[#FF8533] mb-2">{card.division}</p>
                      <h3 className="font-display text-2xl font-bold text-white mb-3">
                        {card.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-5">
                        {card.description}
                      </p>
                      <ul className="mt-auto space-y-2 border-t border-[#182963] pt-4 text-sm text-slate-200">
                        {card.capabilities.map((cap) => (
                          <li key={cap} className="flex items-start gap-2.5">
                            <span className="text-[#2BD4FF] font-bold" aria-hidden="true">
                              —
                            </span>
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </ComicPanelReveal>
              ))}
            </div>
          </div>

          <ComicPanelReveal>
            <div className="rounded-xl border border-[#1E3275] bg-[#08133A] p-7 lg:p-9">
              <p className="text-xs font-mono text-[#2BD4FF] mb-2">How We Measure Performance</p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-3">
                Transparent experimentation without unrealistic guarantees
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-4xl">
                Market demand, ad auctions, competition, and offer-market fit vary across every
                business. Rather than promising guaranteed leads, rankings, or sales volumes,
                Lobryx commits to disciplined campaign setup, clean conversion tracking, systematic
                creative testing, and candid reporting so you always know what is working and why.
              </p>
            </div>
          </ComicPanelReveal>
        </div>
      </section>

      {/* PHYSICAL MARKETING & BRANDING */}
      <section className="bg-[#F4F7FC] text-[#071033] py-20 lg:py-24 border-b border-[#DCE4F2] halftone-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ComicPanelReveal className="max-w-3xl mb-12">
            <p className="text-xs font-mono font-semibold text-[#E55A00] mb-2">
              Physical Marketing &amp; Brand Identity
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#071033]">
              Real-world brand visibility paired with distinctive visual identity
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Strong growth connects what customers experience on the street, in retail stores, and
              at industry exhibitions with what they see on their screens. We craft physical
              campaigns and complete brand systems under one unified creative language.
            </p>
          </ComicPanelReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PHYSICAL_BRANDING_CARDS.map((card) => (
              <ComicPanelReveal key={card.id}>
                <article className="group comic-panel-paper rounded-xl overflow-hidden h-full flex flex-col">
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#060E2B] border-b-2 border-[#0B1642]">
                    {card.image && <ComicCardImage src={card.image} alt={card.alt} />}
                  </div>
                  <div className="p-7 flex-1 flex flex-col">
                    <p className="text-xs font-mono font-semibold text-[#E55A00] mb-2">
                      {card.division}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#071033] mb-3">
                      {card.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                      {card.description}
                    </p>
                    <ul className="mt-auto space-y-2 border-t border-slate-200 pt-4 text-sm text-slate-700">
                      {card.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2.5">
                          <span className="text-[#E55A00] font-bold" aria-hidden="true">
                            —
                          </span>
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </ComicPanelReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SEO FAQ */}
      <SeoFaqSection
        kicker="Marketing & Branding FAQ"
        heading="Questions about paid ads, AI creatives, physical marketing, and branding"
        faqs={MARKETING_FAQS}
        surface="dark"
      />

      {/* CTA */}
      <section className="bg-[#040A24] py-16 halftone-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MascotGuideBanner
            speakerTitle="Ready to align creatives, landing pages, and campaigns?"
            message="Tell us your target markets and current channels—we will propose a structured paid media and growth roadmap tailored to your business."
            pose="point"
            action={
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#FF6B00] px-5 py-3 text-sm font-semibold text-white hover:bg-[#E55A00] transition-colors whitespace-nowrap"
              >
                <span>Request a Growth Strategy Call</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />
        </div>
      </section>
    </>
  );
}
