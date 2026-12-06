import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  ABOUT_PROCESS_ASSETS,
  PAGE_HERO_ASSETS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '../config/siteConfig';
import { usePageSeo } from '../hooks/usePageSeo';
import {
  ComicCardImage,
  ComicPanelReveal,
  HeroComicFrame,
  LobryxMascotEmblem,
  MascotGuideBanner,
} from '../components/LobryxArtwork';

const PROCESS_STAGES: {
  stage: string;
  image: string;
  title: string;
  narrative: string;
  alt: string;
}[] = [
  {
    stage: 'Discovery',
    image: ABOUT_PROCESS_ASSETS.discovery,
    title: 'An Idea Takes Commercial Shape',
    narrative:
      'Every engagement starts by listening closely to your operational bottlenecks, customer journey, and commercial targets—distilling ambitious concepts into a concrete technical brief.',
    alt: 'Candid photograph of Indian product strategists reviewing project notebooks and wireframes at a sunlit Gurgaon glass office table',
  },
  {
    stage: 'Architecture',
    image: ABOUT_PROCESS_ASSETS.architecture,
    title: 'Blueprints Before Code',
    narrative:
      'We map user flows, database schemas, API boundaries, and marketing funnels upfront so every stakeholder sees how pages, software modules, and integrations connect.',
    alt: 'Editorial photograph of Indian software architects mapping system architecture diagrams on a frameless glass studio wall',
  },
  {
    stage: 'Craft & Engineering',
    image: ABOUT_PROCESS_ASSETS.engineering,
    title: 'Parallel Design, Engineering & AI Build',
    narrative:
      'Designers, full-stack developers, and automation specialists build in clean milestones—pairing fast front-end interfaces with secure back-end logic and practical AI tools.',
    alt: 'Documentary photograph of Indian software and UI engineers collaborating over dual code and interface monitors at dusk',
  },
  {
    stage: 'Launch & Evolution',
    image: ABOUT_PROCESS_ASSETS.launch,
    title: 'Deployment, Measurement & Ongoing Growth',
    narrative:
      'Release day is the starting line. We configure hosting, analytics, search readiness, paid campaigns, and steady maintenance so your digital platform keeps improving.',
    alt: 'Golden-hour photograph of an Indian digital leadership team celebrating a successful product launch in a Gurgaon glass boardroom',
  },
];

const PHILOSOPHY_PRINCIPLES = [
  {
    title: 'Clarity Over Complexity',
    detail:
      'We choose maintainable frameworks, legible codebases, and intuitive user interfaces rather than over-engineered stacks that slow teams down.',
  },
  {
    title: 'Direct Accountability',
    detail:
      'Clients communicate directly with the people designing, coding, and optimizing their work—reducing misinterpretation and keeping delivery predictable.',
  },
  {
    title: 'Design That Serves Function',
    detail:
      'Distinctive visual storytelling matters only when it makes navigation effortless, builds immediate credibility, and guides visitors cleanly toward action.',
  },
  {
    title: 'Honest Technical Counsel',
    detail:
      'We recommend what fits your stage and budget—never pushing unnecessary tools, inflated retainers, or unrealistic performance promises.',
  },
];

export function AboutPage() {
  usePageSeo({
    title: 'About Lobryx Technologies — Vision, Leadership & Approach',
    description:
      'Meet Lobryx Technologies, led by CEO Ankur Mishra in Gurgaon, India. Discover our vision, mission, engineering philosophy, and how we turn ideas into durable digital solutions.',
    path: '/about',
    keywords:
      'About Lobryx Technologies, Ankur Mishra CEO, technology company Gurgaon, web development agency India, AI and digital growth partner',
    ogImage: PAGE_HERO_ASSETS.about,
    ogImageAlt: 'About Lobryx Technologies engineering, design, and strategy studio',
    breadcrumbName: 'About Lobryx',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About Lobryx Technologies',
      url: `${SITE_CONFIG.domain}/about`,
      mainEntity: {
        '@type': 'Organization',
        name: SITE_CONFIG.brandName,
        founder: { '@type': 'Person', name: SITE_CONFIG.ceo, jobTitle: 'CEO' },
      },
    },
  });

  const whatsappHref = buildWhatsAppUrl(
    'Hello Lobryx Technologies, I read about your team and would like to schedule an introductory conversation.'
  );

  return (
    <>
      {/* ABOUT HERO */}
      <section className="border-b border-[#182963] bg-[#040A24] pt-12 pb-16 lg:pt-16 lg:pb-24 halftone-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-mono text-[#2BD4FF]">
                About Lobryx Technologies · {SITE_CONFIG.location}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
                Built for businesses that expect technology to{' '}
                <span className="text-[#FF6B00]">work in the real world</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Lobryx Technologies is a full-service technology, AI, web engineering, and
                performance marketing company operating from Gurgaon, India, and partnering with
                ambitious organizations worldwide.
              </p>
              <p className="text-base text-slate-300 leading-relaxed">
                We bring software engineering, artificial intelligence, business applications, cloud
                reliability, and digital acquisition together so founders and enterprise leaders do
                not have to stitch their digital presence across disconnected agencies.
              </p>
            </div>

            <div className="lg:col-span-6">
              <HeroComicFrame
                src={PAGE_HERO_ASSETS.about}
                alt="Lobryx Technologies engineers, designers, and the orange lobster mascot collaborating over glowing architectural blueprints at twilight"
                caption="Inside the Lobryx studio — strategy, design, and engineering collaborating from day one."
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="bg-[#060E2B] py-20 border-b border-[#182963]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <ComicPanelReveal>
            <div className="comic-panel-dark rounded-xl p-8 h-full">
              <p className="text-xs font-mono text-[#FF8533] mb-3">Our Vision</p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-4">
                A unified digital backbone for modern enterprises
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                We envision a landscape where growing companies—from emerging ventures to
                established industrial firms—operate with the same engineering quality, intelligent
                automation, and creative sharpness previously reserved for the largest global
                corporations.
              </p>
            </div>
          </ComicPanelReveal>

          <ComicPanelReveal delay={0.08}>
            <div className="comic-panel-dark rounded-xl p-8 h-full">
              <p className="text-xs font-mono text-[#2BD4FF] mb-3">Our Mission</p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-4">
                Turn business requirements into dependable digital assets
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Our mission is to design, engineer, automate, and market digital platforms with
                disciplined craftsmanship—combining clean architecture, thoughtful UX, and measured
                growth execution under clear accountability.
              </p>
            </div>
          </ComicPanelReveal>
        </div>
      </section>

      {/* STUDIO PROCESS: REAL-WORLD NON-COMIC EDITORIAL CARDS */}
      <section className="bg-[#F4F7FC] text-[#071033] py-20 lg:py-24 border-b border-[#DCE4F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ComicPanelReveal className="max-w-3xl mb-14">
            <p className="text-xs font-mono font-semibold text-[#E55A00] mb-2">
              How We Deliver · Studio Process
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#071033]">
              How an idea becomes a living digital solution
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Every website, AI workflow, or software product we build moves through four deliberate
              stages designed to eliminate ambiguity before production begins.
            </p>
          </ComicPanelReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROCESS_STAGES.map((step) => (
              <ComicPanelReveal key={step.stage}>
                <article className="group rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden h-full flex flex-col transition-shadow duration-200 hover:shadow-md">
                  <div className="aspect-[16/9] w-full overflow-hidden bg-slate-900 border-b border-slate-200">
                    <ComicCardImage src={step.image} alt={step.alt} />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-xs font-mono font-semibold text-[#E55A00] mb-2">
                      {step.stage}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#071033] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {step.narrative}
                    </p>
                  </div>
                </article>
              </ComicPanelReveal>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP & BUSINESS PHILOSOPHY */}
      <section className="bg-[#040A24] py-20 lg:py-24 halftone-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Leadership Feature */}
          <ComicPanelReveal>
            <div className="comic-panel-dark rounded-xl p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 flex flex-col items-start gap-4">
                <LobryxMascotEmblem className="h-24 w-24" pose="laptop" />
                <div>
                  <p className="text-xs font-mono text-[#2BD4FF]">Leadership</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    {SITE_CONFIG.ceo}
                  </h2>
                  <p className="text-sm text-[#FF8533] font-semibold mt-0.5">
                    Chief Executive Officer, {SITE_CONFIG.brandName}
                  </p>
                </div>
              </div>
              <div className="lg:col-span-8 space-y-4">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  Technology leadership anchored in practical business outcomes
                </h3>
                <p className="text-base text-slate-300 leading-relaxed">
                  Under {SITE_CONFIG.ceo}&apos;s direction, Lobryx Technologies bridges the gap
                  between executive priorities and hands-on engineering execution. Every project is
                  guided with close attention to usability, technical durability, and long-term
                  commercial relevance.
                </p>
                <p className="text-base text-slate-300 leading-relaxed">
                  Operating from {SITE_CONFIG.location} and supporting clients across global time
                  zones, our leadership philosophy values transparent communication, realistic
                  planning, and enduring partnerships over one-off transactions.
                </p>
              </div>
            </div>
          </ComicPanelReveal>

          {/* Philosophy Grid */}
          <div>
            <ComicPanelReveal className="mb-10 max-w-2xl">
              <p className="text-xs font-mono text-[#FF8533] mb-2">Business Philosophy</p>
              <h2 className="font-display text-3xl font-extrabold text-white">
                Principles behind every line of code and campaign
              </h2>
            </ComicPanelReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PHILOSOPHY_PRINCIPLES.map((item, idx) => (
                <ComicPanelReveal key={item.title} delay={idx * 0.06}>
                  <div className="comic-panel-dark rounded-xl p-7 h-full">
                    <h3 className="font-display text-xl font-bold text-white mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </ComicPanelReveal>
              ))}
            </div>
          </div>

          <ComicPanelReveal>
            <MascotGuideBanner
              speakerTitle="Want to meet the Lobryx team?"
              message="Tell us what you are building next—from a company website or custom software suite to an AI workflow or paid media launch."
              pose="wave"
              action={
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#FF6B00] px-5 py-3 text-sm font-semibold text-white hover:bg-[#E55A00] transition-colors whitespace-nowrap"
                  >
                    <span>Start a Conversation</span>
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
          </ComicPanelReveal>
        </div>
      </section>
    </>
  );
}
