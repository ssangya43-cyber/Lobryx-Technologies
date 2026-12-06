import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, MessageCircle, Phone, Mail, MapPin } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { NAV_ITEMS, SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { warmImageCache } from '../utils/assetPreloader';
import { LobryxLogo, LobryxMascotEmblem, ShopifyPartnerBadge } from './LobryxArtwork';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    warmImageCache();
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  const whatsappHref = buildWhatsAppUrl(
    'Hello Lobryx Technologies team, I would like to discuss a digital project.'
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#040A24] text-[#F4F7FF]">
      {/* Top Bar Contract: Zone 1 Brand Logo — Zone 2 Single-line Nav — Zone 3 Primary CTA */}
      <header className="sticky top-0 z-40 border-b border-[#182963] bg-[#040A24]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] md:h-[84px] max-w-7xl items-center justify-between gap-4 lg:gap-6 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Exact Official Lobryx Technologies Logo */}
          <Link
            to="/"
            aria-label="Lobryx Technologies Home"
            className="flex items-center shrink-0 focus-visible:rounded-md"
          >
            <LobryxLogo variant="header" />
          </Link>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-6 text-sm font-medium text-slate-300"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-white font-semibold after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-[2px] after:bg-[#FF6B00]'
                      : 'hover:text-white after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-[2px] after:bg-[#2BD4FF] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#FF6B00] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#E55A00] whitespace-nowrap shrink-0"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex xl:hidden h-11 w-11 items-center justify-center rounded-lg border border-[#1E3275] bg-[#081238] text-slate-100 hover:border-[#FF6B00] transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile & Tablet Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={prefersReduced ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="xl:hidden overflow-hidden border-t border-[#182963] bg-[#060E2B]"
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4 flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-lg px-3.5 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#10205A] text-white font-semibold'
                          : 'text-slate-300 hover:bg-[#0B1745] hover:text-white'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#FF6B00]" aria-hidden="true" />
                  </NavLink>
                ))}
                <div className="mt-3 pt-3 border-t border-[#182963] flex flex-col sm:flex-row gap-3">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-4 py-3 text-sm font-semibold text-white hover:bg-[#E55A00]"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#1E3275] bg-[#0A1642] px-4 py-3 text-sm font-semibold text-slate-100 hover:border-[#2BD4FF]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#2BD4FF]" aria-hidden="true" />
                    <span>WhatsApp {SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Main Routed Page Content — Instantaneous zero-wait switching */}
      <main className="flex-1">
        <div key={location.pathname}>{children}</div>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#182963] bg-[#040A24] pt-16 pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12 border-b border-[#142357]">
            {/* Brand Column */}
            <div className="md:col-span-5 space-y-4">
              <Link to="/" aria-label="Lobryx Technologies Home" className="inline-flex">
                <LobryxLogo variant="footer" />
              </Link>
              <p className="text-sm text-slate-300 leading-relaxed max-w-md">
                Full-service technology, AI automation, bespoke web engineering, business software,
                and performance marketing partner helping organizations build durable digital
                systems.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <div className="flex items-center gap-3">
                  <LobryxMascotEmblem className="h-12 w-12 shrink-0" pose="laptop" />
                  <div className="text-xs text-slate-400 leading-relaxed">
                    <p className="text-slate-200 font-medium">Led by {SITE_CONFIG.ceo}, CEO</p>
                    <p>{SITE_CONFIG.location} · {SITE_CONFIG.serviceArea}</p>
                  </div>
                </div>
                <ShopifyPartnerBadge variant="compact" />
              </div>
            </div>

            {/* Sitemap Column */}
            <div className="md:col-span-3">
              <h2 className="font-display text-sm font-bold text-white mb-4">Navigation</h2>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {NAV_ITEMS.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="hover:text-[#FF8533] transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Verified Contact Column */}
            <div className="md:col-span-4">
              <h2 className="font-display text-sm font-bold text-white mb-4">Direct Contact</h2>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 text-[#FF6B00] mt-0.5 shrink-0" aria-hidden="true" />
                  <a
                    href={`tel:${SITE_CONFIG.phoneRaw}`}
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MessageCircle className="h-4 w-4 text-[#2BD4FF] mt-0.5 shrink-0" aria-hidden="true" />
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp Project Desk
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="h-4 w-4 text-[#FF6B00] mt-0.5 shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${SITE_CONFIG.primaryEmail}`}
                    className="hover:text-white transition-colors"
                  >
                    {SITE_CONFIG.primaryEmail}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#2BD4FF] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.location}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a
                href={SITE_CONFIG.domain}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-200 transition-colors"
              >
                www.lobryx.com
              </a>
              <span aria-hidden="true">·</span>
              <a href="/sitemap.xml" className="hover:text-slate-200 transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Subtle Floating Desktop WhatsApp Action (hidden on small mobile screens to respect 15% mobile sticky cap) */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Lobryx Technologies on WhatsApp"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-30 items-center gap-2 rounded-lg border border-[#2BD4FF]/40 bg-[#08133A] px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#FF6B00]"
      >
        <MessageCircle className="h-4 w-4 text-[#2BD4FF]" aria-hidden="true" />
        <span className="whitespace-nowrap">WhatsApp Us</span>
      </a>
    </div>
  );
}
