export const SITE_CONFIG = {
  brandName: 'Lobryx Technologies',
  domain: 'https://www.lobryx.com',
  ceo: 'Ankur Mishra',
  location: 'Gurgaon, Haryana, India',
  serviceArea: 'Serving businesses in India and worldwide',
  phoneDisplay: '+91 93191 83258',
  phoneRaw: '+919319183258',
  whatsappNumber: '919319183258',
  primaryEmail: 'letsbuild@lobryx.com',
  logoPath: '/assets/aistudio/Lobryx_Technologies_Aquatic_Logo_a168a4a2.png',
  shopifyPartnerBadgePath: '/assets/aistudio/Shopify-Certified-Partner-Logo_a998f3e8.png',
} as const;

/**
 * Unique Visual Asset Inventory — strict 1:1 mapping across pages and cards.
 * No raster illustration is duplicated across multiple pages or sections.
 */
export const PAGE_HERO_ASSETS = {
  home: '/src/assets/images/home_hero_universe_1796565719744.jpg',
  about: '/src/assets/images/about_origin_story_1796565722761.jpg',
  webSoftware: '/src/assets/images/web_dev_command_1796565719801.jpg',
  aiAutomation: '/src/assets/images/ai_automation_core_1796565721709.jpg',
  performanceMarketing: '/src/assets/images/growth_marketing_studio_1796565721410.jpg',
  industries: '/src/assets/images/industries_skyline_map_1796565725261.jpg',
  contact: '/src/assets/images/contact_hero_comic_1796568988107.jpg',
} as const;

export const ABOUT_PROCESS_ASSETS = {
  discovery: '/src/assets/images/indian_process_discovery_1796571484391.jpg',
  architecture: '/src/assets/images/indian_process_architecture_1796571484987.jpg',
  engineering: '/src/assets/images/indian_process_engineering_1796571486849.jpg',
  launch: '/src/assets/images/indian_process_launch_1796571488127.jpg',
} as const;

export const CARD_COMIC_ASSETS = {
  shopifyStorefront: '/src/assets/images/card_shopify_storefront_1796567486342.jpg',
  woocommerceStore: '/src/assets/images/card_woocommerce_store_1796567487009.jpg',
  podDropshipping: '/src/assets/images/card_pod_dropshipping_1796567490004.jpg',
  homeWebSoftware: '/src/assets/images/card_home_web_software_1796568085084.jpg',
  homeAiEngine: '/src/assets/images/card_home_ai_engine_1796567489255.jpg',
  homeGrowthAds: '/src/assets/images/card_home_growth_ads_1796567490335.jpg',
  homeCloudConsulting: '/src/assets/images/card_home_cloud_consulting_1796567490664.jpg',
  featuredAtsHrmsLms: '/src/assets/images/card_featured_ats_hrms_lms_1796568086748.jpg',
  featuredB2bCommerce: '/src/assets/images/card_featured_b2b_commerce_1796568124449.jpg',
  featuredGrowthEngine: '/src/assets/images/card_featured_growth_engine_1796568088596.jpg',
  devShopifyCustom: '/src/assets/images/card_dev_shopify_custom_1796568088894.jpg',
  devWooCustom: '/src/assets/images/card_dev_woocommerce_comic_1796568984036.jpg',
  devPodCustom: '/src/assets/images/card_dev_woo_pod_commerce_1796568090031.jpg',
  mktPhysicalMarketing: '/src/assets/images/card_mkt_physical_comic_1796571908391.jpg',
  mktBrandIdentity: '/src/assets/images/card_mkt_branding_comic_1796571908247.jpg',
} as const;

export const ALL_PRELOAD_IMAGES: string[] = [
  SITE_CONFIG.logoPath,
  SITE_CONFIG.shopifyPartnerBadgePath,
  ...Object.values(PAGE_HERO_ASSETS),
  ...Object.values(ABOUT_PROCESS_ASSETS),
  ...Object.values(CARD_COMIC_ASSETS),
];

export interface NavItem {
  label: string;
  path: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Web & Software', path: '/web-software-development' },
  { label: 'AI & Automation', path: '/ai-automation' },
  { label: 'Marketing', path: '/performance-marketing' },
  { label: 'Industries', path: '/industries' },
  { label: 'Contact', path: '/contact' },
];

export function buildWhatsAppUrl(prefillMessage: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(prefillMessage)}`;
}

/**
 * Google Analytics 4 readiness hook.
 * Automatically activates when VITE_GA_MEASUREMENT_ID is configured in deployment.
 */
export function trackPageView(pathname: string, title: string): void {
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
  if (!measurementId || typeof window === 'undefined') return;

  const w = window as unknown as {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };

  if (!document.getElementById('lobryx-ga4-script')) {
    const script = document.createElement('script');
    script.id = 'lobryx-ga4-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);

    w.dataLayer = w.dataLayer || [];
    w.gtag = function gtag(...args: unknown[]) {
      w.dataLayer?.push(args);
    };
    w.gtag('js', new Date());
    w.gtag('config', measurementId, { send_page_view: false });
  }

  if (typeof w.gtag === 'function') {
    w.gtag('event', 'page_view', {
      page_path: pathname,
      page_title: title,
      page_location: `${SITE_CONFIG.domain}${pathname}`,
    });
  }
}
