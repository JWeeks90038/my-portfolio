import { caseStudies } from '../portfolioData';
import { locationPages, servicePages } from '../lib/seoContent';
import { SITE_URL } from '../lib/seo';

const lastModified = new Date('2026-05-21T00:00:00.000Z');

const staticRoutes = [
  '/',
  '/about',
  '/apps',
  '/case-studies',
  '/contact',
  '/websites',
  '/services',
  '/locations',
];

export default function sitemap() {
  return [
    ...staticRoutes.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified,
    })),
    ...servicePages.map((page) => ({
      url: `${SITE_URL}${page.pathname}`,
      lastModified,
    })),
    ...locationPages.map((page) => ({
      url: `${SITE_URL}${page.pathname}`,
      lastModified,
    })),
    ...caseStudies.map((study) => ({
      url: `${SITE_URL}/case-studies/${study.slug}`,
      lastModified,
    })),
  ];
}