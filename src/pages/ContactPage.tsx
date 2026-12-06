import React, { useState } from 'react';
import { Phone, Mail, MessageCircle, MapPin, CheckCircle2, ArrowUpRight, RotateCcw } from 'lucide-react';
import { PAGE_HERO_ASSETS, SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { usePageSeo } from '../hooks/usePageSeo';
import { ComicPanelReveal, HeroComicFrame, LobryxMascotEmblem } from '../components/LobryxArtwork';

interface ContactFormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  serviceArea: string;
  projectBrief: string;
}

const INITIAL_FORM: ContactFormState = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  serviceArea: 'Web & Software Development',
  projectBrief: '',
};

const SERVICE_OPTIONS = [
  'Shopify Storefront Development',
  'WooCommerce Store Development',
  'Print-on-Demand (POD) & Dropshipping Store',
  'Web & Software Development',
  'AI & Business Automation',
  'ATS, HRMS or LMS Platform',
  'Performance Marketing & Paid Ads',
  'AI-Assisted Ad Creatives & Video',
  'Physical Marketing & Brand Identity',
  'SEO, Landing Pages & Digital Growth',
  'Technology Consulting',
  'Cloud, Consulting or Technical Hiring',
];

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  usePageSeo({
    title: 'Contact Lobryx Technologies — Start Your Web, Shopify, AI or Marketing Project',
    description:
      'Start your Shopify, WooCommerce, POD store, website, custom software, AI automation, or performance marketing project with Lobryx Technologies. Call, email letsbuild@lobryx.com, or chat on WhatsApp.',
    path: '/contact',
    keywords:
      'Contact Lobryx Technologies, hire Shopify developer India, WooCommerce agency Gurgaon, AI automation consultation, performance marketing enquiry',
    ogImage: PAGE_HERO_ASSETS.contact,
    ogImageAlt: 'Lobryx orange lobster mascot welcoming clients inside a futuristic glass communications studio',
    breadcrumbName: 'Contact Us',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact Lobryx Technologies',
      url: `${SITE_CONFIG.domain}/contact`,
      mainEntity: {
        '@type': 'Organization',
        name: SITE_CONFIG.brandName,
        telephone: SITE_CONFIG.phoneDisplay,
        email: SITE_CONFIG.primaryEmail,
      },
    },
  });

  function validate(values: ContactFormState) {
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (values.phone.trim() && values.phone.trim().replace(/[^\d+]/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!values.projectBrief.trim() || values.projectBrief.trim().length < 15) {
      nextErrors.projectBrief = 'Please share a brief overview of your project (at least 15 characters).';
    }
    return nextErrors;
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  }

  const compiledBriefText = [
    `Hello Lobryx Technologies team,`,
    `Name: ${form.fullName.trim()}`,
    form.company.trim() ? `Company: ${form.company.trim()}` : null,
    `Email: ${form.email.trim()}`,
    form.phone.trim() ? `Phone/WhatsApp: ${form.phone.trim()}` : null,
    `Service Area: ${form.serviceArea}`,
    `Project Brief: ${form.projectBrief.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappDirectUrl = buildWhatsAppUrl(
    submitted
      ? compiledBriefText
      : 'Hello Lobryx Technologies, I would like to discuss a new project.'
  );

  const mailtoDirectUrl = `mailto:${SITE_CONFIG.primaryEmail}?subject=${encodeURIComponent(
    `Project Enquiry — ${form.serviceArea}`
  )}&body=${encodeURIComponent(compiledBriefText)}`;

  return (
    <>
      {/* CONTACT HERO */}
      <section className="border-b border-[#182963] bg-[#040A24] pt-12 pb-16 lg:pt-16 lg:pb-20 halftone-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-mono text-[#FF8533]">
                Contact &amp; Project Desk · {SITE_CONFIG.location}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
                Your Next Big Idea Deserves a{' '}
                <span className="text-[#FF6B00]">Bigger Digital Future.</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Whether you are planning a bespoke website, custom business software, AI workflow
                automation, or a disciplined performance marketing campaign, start a direct
                conversation with the Lobryx team.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={buildWhatsAppUrl('Hello Lobryx Technologies, I would like to start a project discussion.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FF6B00] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#E55A00] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#1E3275] bg-[#0A1642] px-5 py-3.5 text-sm font-semibold text-slate-100 hover:border-[#2BD4FF] transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#2BD4FF]" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroComicFrame
                src={PAGE_HERO_ASSETS.contact}
                alt="Comic-book illustration of the Lobryx orange lobster mascot welcoming visitors inside a glass communications lounge overlooking glowing twilight global bridges"
                caption={`Direct communication from ${SITE_CONFIG.location} to clients worldwide.`}
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* FORM & VERIFIED CONTACT CHANNELS */}
      <section className="bg-[#060E2B] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Verified Contact Details & Mascot Greeting */}
          <div className="lg:col-span-5 space-y-6">
            <ComicPanelReveal>
              <div className="comic-panel-dark rounded-xl p-7 space-y-6">
                <div className="flex items-center gap-4 pb-5 border-b border-[#182963]">
                  <LobryxMascotEmblem className="h-16 w-16 shrink-0" pose="wave" />
                  <div>
                    <p className="text-xs font-mono text-[#2BD4FF]">Direct Channels</p>
                    <h2 className="font-display text-2xl font-bold text-white">
                      Reach Lobryx Directly
                    </h2>
                  </div>
                </div>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <Phone className="h-5 w-5 text-[#FF6B00] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">Phone &amp; WhatsApp</p>
                      <a
                        href={`tel:${SITE_CONFIG.phoneRaw}`}
                        className="mt-0.5 block text-slate-300 hover:text-[#FF8533] transition-colors tabular-nums"
                      >
                        {SITE_CONFIG.phoneDisplay}
                      </a>
                      <a
                        href={buildWhatsAppUrl('Hi Lobryx Technologies, I have a business enquiry.')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#2BD4FF] hover:underline"
                      >
                        <span>Open WhatsApp Chat</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="h-5 w-5 text-[#FF6B00] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">Email Enquiries</p>
                      <a
                        href={`mailto:${SITE_CONFIG.primaryEmail}`}
                        className="mt-0.5 block text-slate-300 hover:text-[#FF8533] transition-colors"
                      >
                        {SITE_CONFIG.primaryEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="h-5 w-5 text-[#2BD4FF] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">Office Base</p>
                      <p className="mt-0.5 text-slate-300">{SITE_CONFIG.location}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{SITE_CONFIG.serviceArea}</p>
                    </div>
                  </div>
                </div>
              </div>
            </ComicPanelReveal>

            <ComicPanelReveal delay={0.08}>
              <div className="rounded-xl border border-[#1E3275] bg-[#08133A] p-6 space-y-3">
                <p className="text-xs font-mono text-[#FF8533]">What Happens Next</p>
                <h3 className="font-display text-lg font-bold text-white">
                  Practical scope discussion, zero sales pressure
                </h3>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#FF6B00] font-bold" aria-hidden="true">—</span>
                    <span>We review your brief and goals across technology, e-commerce, AI, or marketing.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#FF6B00] font-bold" aria-hidden="true">—</span>
                    <span>We clarify technical requirements, integrations, and timeline priorities.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#FF6B00] font-bold" aria-hidden="true">—</span>
                    <span>You receive a clear project scope and phased execution plan.</span>
                  </li>
                </ul>
              </div>
            </ComicPanelReveal>
          </div>

          {/* Right Column: Interactive Validated Business Enquiry Form */}
          <div className="lg:col-span-7">
            <ComicPanelReveal>
              <div className="comic-panel-paper rounded-xl p-7 sm:p-9 text-[#071033]">
                {!submitted ? (
                  <>
                    <div className="mb-7">
                      <p className="text-xs font-mono font-semibold text-[#E55A00] mb-1.5">
                        Project Brief &amp; Business Enquiry
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#071033]">
                        Tell us what you want to build
                      </h2>
                      <p className="mt-2 text-sm text-slate-600">
                        Complete the form below to prepare your brief—you can submit it here and
                        instantly forward it to our WhatsApp Project Desk or email inbox.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="fullName"
                            className="block text-sm font-semibold text-[#071033] mb-1.5"
                          >
                            Full Name <span className="text-[#E55A00]">*</span>
                          </label>
                          <input
                            id="fullName"
                            name="fullName"
                            type="text"
                            autoComplete="name"
                            value={form.fullName}
                            onChange={handleChange}
                            placeholder="Your name"
                            aria-invalid={Boolean(errors.fullName)}
                            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#071033] placeholder:text-slate-400 focus:border-[#071033] focus:outline-none"
                          />
                          {errors.fullName && (
                            <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                              {errors.fullName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="company"
                            className="block text-sm font-semibold text-[#071033] mb-1.5"
                          >
                            Company / Organization
                          </label>
                          <input
                            id="company"
                            name="company"
                            type="text"
                            autoComplete="organization"
                            value={form.company}
                            onChange={handleChange}
                            placeholder="Company name (optional)"
                            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#071033] placeholder:text-slate-400 focus:border-[#071033] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm font-semibold text-[#071033] mb-1.5"
                          >
                            Work Email <span className="text-[#E55A00]">*</span>
                          </label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="you@company.com"
                            aria-invalid={Boolean(errors.email)}
                            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#071033] placeholder:text-slate-400 focus:border-[#071033] focus:outline-none"
                          />
                          {errors.email && (
                            <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="phone"
                            className="block text-sm font-semibold text-[#071033] mb-1.5"
                          >
                            Phone / WhatsApp Number
                          </label>
                          <input
                            id="phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+91 98XXX XXXXX"
                            aria-invalid={Boolean(errors.phone)}
                            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#071033] placeholder:text-slate-400 focus:border-[#071033] focus:outline-none tabular-nums"
                          />
                          {errors.phone && (
                            <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="serviceArea"
                          className="block text-sm font-semibold text-[#071033] mb-1.5"
                        >
                          Primary Focus Area
                        </label>
                        <select
                          id="serviceArea"
                          name="serviceArea"
                          value={form.serviceArea}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#071033] focus:border-[#071033] focus:outline-none"
                        >
                          {SERVICE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="projectBrief"
                          className="block text-sm font-semibold text-[#071033] mb-1.5"
                        >
                          Project Overview &amp; Objectives <span className="text-[#E55A00]">*</span>
                        </label>
                        <textarea
                          id="projectBrief"
                          name="projectBrief"
                          rows={5}
                          value={form.projectBrief}
                          onChange={handleChange}
                          placeholder="Share your website, software, AI workflow, or marketing objectives, desired timeline, and any existing URLs..."
                          aria-invalid={Boolean(errors.projectBrief)}
                          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#071033] placeholder:text-slate-400 focus:border-[#071033] focus:outline-none"
                        />
                        {errors.projectBrief && (
                          <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                            {errors.projectBrief}
                          </p>
                        )}
                      </div>

                      <div className="pt-2 flex flex-wrap items-center gap-4">
                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 rounded-lg bg-[#FF6B00] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#E55A00] transition-colors whitespace-nowrap"
                        >
                          <span>Prepare &amp; Submit Enquiry</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <span className="text-xs text-slate-500">
                          Or call {SITE_CONFIG.phoneDisplay} directly.
                        </span>
                      </div>
                    </form>
                  </>
                ) : (
                  <div className="space-y-6 py-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="h-7 w-7 text-emerald-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-mono font-semibold text-emerald-800">
                          Brief Ready to Dispatch
                        </p>
                        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#071033] mt-1">
                          Thank you, {form.fullName}
                        </h2>
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                          Your project brief for <strong>{form.serviceArea}</strong> has been
                          formatted cleanly. Send it directly to Lobryx Technologies via WhatsApp or
                          email with one click below.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs font-mono text-slate-700 whitespace-pre-line">
                      {compiledBriefText}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={whatsappDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#FF6B00] px-5 py-3 text-sm font-semibold text-white hover:bg-[#E55A00] transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send Brief on WhatsApp</span>
                      </a>
                      <a
                        href={mailtoDirectUrl}
                        className="inline-flex items-center gap-2 rounded-lg border border-[#071033] bg-white px-5 py-3 text-sm font-semibold text-[#071033] hover:bg-slate-100 transition-colors whitespace-nowrap"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Send via Email ({SITE_CONFIG.primaryEmail})</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setForm(INITIAL_FORM);
                          setSubmitted(false);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-slate-600 hover:text-[#071033]"
                      >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                        <span>New Enquiry</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </ComicPanelReveal>
          </div>
        </div>
      </section>
    </>
  );
}
