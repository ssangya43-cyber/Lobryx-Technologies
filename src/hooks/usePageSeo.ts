import { useEffect } from 'react';
import { SITE_CONFIG, trackPageView } from '../config/siteConfig';

export interface FaqEntry {
  question: string;
  answer: string;
}

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  ogImage?: string;
  ogImageAlt?: string;
  breadcrumbName?: string;
  structuredData?: Record<string, unknown>;
  faqs?: FaqEntry[];
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let element = document.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function usePageSeo({
  title,
  description,
  path,
  keywords,
  ogImage,
  ogImageAlt,
  breadcrumbName,
  structuredData,
  faqs,
}: PageSeoOptions): void {
  useEffect(() => {
    const normalizedPath = path === '/' ? '/' : path.replace(/\/+$/, '');
    const canonicalUrl = `${SITE_CONFIG.domain}${normalizedPath}`;
    const resolvedOgImage = ogImage
      ? ogImage.startsWith('http')
        ? ogImage
        : `${SITE_CONFIG.domain}${ogImage}`
      : `${SITE_CONFIG.domain}${SITE_CONFIG.logoPath}`;

    document.title = title;

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    if (keywords) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
    }

    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', resolvedOgImage);
    if (ogImageAlt) {
      setMetaTag('meta[property="og:image:alt"]', 'property', 'og:image:alt', ogImageAlt);
    }

    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedOgImage);
    if (ogImageAlt) {
      setMetaTag('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', ogImageAlt);
    }

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const existingJsonLd = document.getElementById('lobryx-page-jsonld');
    if (existingJsonLd) {
      existingJsonLd.remove();
    }

    const graphNodes: Record<string, unknown>[] = [];

    // BreadcrumbList Schema for Google SERP breadcrumb display
    const breadcrumbItems: Record<string, unknown>[] = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_CONFIG.domain}/`,
      },
    ];
    if (normalizedPath !== '/' && breadcrumbName) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: breadcrumbName,
        item: canonicalUrl,
      });
    }
    graphNodes.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    });

    if (structuredData) {
      graphNodes.push(structuredData);
    }

    if (faqs && faqs.length > 0) {
      graphNodes.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    const script = document.createElement('script');
    script.id = 'lobryx-page-jsonld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graphNodes,
    });
    document.head.appendChild(script);

    trackPageView(normalizedPath, title);

    return () => {
      const node = document.getElementById('lobryx-page-jsonld');
      if (node) node.remove();
    };
  }, [title, description, path, keywords, ogImage, ogImageAlt, breadcrumbName, structuredData, faqs]);
}
