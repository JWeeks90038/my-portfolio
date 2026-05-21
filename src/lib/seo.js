export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://jonasweeks.com';
const SITE_NAME = 'Jonas Weeks';
const DEFAULT_OG_IMAGE = `${SITE_URL}/jw-headshot.png`;
const GOOGLE_SITE_VERIFICATION = process.env.GOOGLE_SITE_VERIFICATION;
const BING_SITE_VERIFICATION = process.env.BING_SITE_VERIFICATION;

const sharedAreas = [
  'Murrieta',
  'Temecula',
  'Temecula Valley',
  'Inland Empire',
  'Riverside County',
  'Southern California',
  'Los Angeles',
  'San Diego',
];

const sharedKeywords = [
  'Full Stack Development',
  'Web Development',
  'Mobile App Development',
  'React',
  'Next.js',
  'Node.js',
  'JavaScript',
  'TypeScript',
  'React Native',
  'Firebase',
  'API Design',
  'UI Engineering',
  'Performance Optimization',
];

export const pageSeo = {
  '/': {
    title: 'Jonas Weeks | Full Stack Web Developer & Mobile App Developer in Murrieta, CA',
    description:
      'Jonas Weeks is a Murrieta-based full stack web developer and mobile app developer building React, Next.js, Node.js, and React Native products for clients across Temecula, the Inland Empire, Los Angeles, San Diego, and Southern California.',
  },
  '/apps': {
    title: 'Mobile App Developer Murrieta, CA | iOS, Android, React Native',
    description:
      'Mobile app portfolio from Jonas Weeks, a Murrieta developer shipping iOS and Android products with React Native, backend integrations, release readiness, and real-world product systems.',
  },
  '/websites': {
    title: 'Full Stack Web Developer Murrieta, CA | React, Next.js, Node.js',
    description:
      'Web development portfolio from Jonas Weeks featuring responsive business websites and full stack product work built with React, Next.js patterns, Node.js services, and conversion-focused UX.',
  },
  '/case-studies': {
    title: 'App Case Studies | Product Architecture, React Native, Release Strategy',
    description:
      'Detailed case studies from Jonas Weeks covering product architecture, React Native implementation, operational constraints, and store-ready release strategy for modern apps.',
  },
  '/about': {
    title: 'About Jonas Weeks | Full Stack and Mobile App Developer in Southern California',
    description:
      'Learn about Jonas Weeks, a full stack web and mobile app developer in Murrieta serving Temecula Valley, Riverside County, Los Angeles, San Diego, and the wider Southern California market.',
  },
  '/contact': {
    title: 'Contact Jonas Weeks | Web and Mobile App Developer in Murrieta, CA',
    description:
      'Contact Jonas Weeks for full stack web development, React and Next.js work, Node.js systems, or mobile app development projects in Murrieta, Temecula, Inland Empire, Los Angeles, and San Diego.',
  },
  '/services': {
    title: 'Development Services | Full Stack Web and Mobile App Development',
    description:
      'Development services from Jonas Weeks covering full stack web development, React and Next.js implementation, and mobile app development for production-ready products.',
  },
  '/locations': {
    title: 'Service Areas | Murrieta, Temecula, Inland Empire Development',
    description:
      'Service-area pages for Jonas Weeks covering web development and mobile app development work in Murrieta, Temecula, Riverside County, and the Inland Empire.',
  },
};

const verification = {};

if (GOOGLE_SITE_VERIFICATION) {
  verification.google = GOOGLE_SITE_VERIFICATION;
}

if (BING_SITE_VERIFICATION) {
  verification.other = {
    'msvalidate.01': BING_SITE_VERIFICATION,
  };
}

export const siteMetadata = {
  metadataBase: new URL(SITE_URL),
  title: pageSeo['/'].title,
  description: pageSeo['/'].description,
  applicationName: SITE_NAME,
  referrer: 'origin-when-cross-origin',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: '/favicon-jw.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: SITE_NAME,
    url: SITE_URL,
    title: pageSeo['/'].title,
    description: pageSeo['/'].description,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        secureUrl: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 1600,
        alt: 'Portrait of Jonas Weeks',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    domain: 'jonasweeks.com',
    title: pageSeo['/'].title,
    description: pageSeo['/'].description,
    images: [DEFAULT_OG_IMAGE],
  },
  verification,
};

export function buildPageMetadata(input) {
  const pathname = typeof input === 'string' ? input : input.pathname;
  const seo = typeof input === 'string' ? pageSeo[pathname] || pageSeo['/'] : input;

  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: pathname,
    },
    openGraph: {
      type: 'website',
      url: pathname,
      title: seo.title,
      description: seo.description,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          secureUrl: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 1600,
          alt: 'Portrait of Jonas Weeks',
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export function buildPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: 'Jonas Weeks',
    url: SITE_URL,
    image: DEFAULT_OG_IMAGE,
    jobTitle: 'Full Stack Web Developer and Mobile App Developer',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Murrieta',
      addressRegion: 'CA',
      addressCountry: 'US',
    },
    homeLocation: {
      '@type': 'Place',
      name: 'Murrieta, California',
    },
    email: 'jonasweeks.dev@gmail.com',
    sameAs: [
      'https://www.linkedin.com/in/jonas-weeks-447136a4',
      'https://github.com/JWeeks90038',
    ],
    knowsAbout: sharedKeywords,
  };
}

export function buildServiceSchema(description = pageSeo['/'].description) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#professional-service`,
    name: 'Jonas Weeks Development',
    url: SITE_URL,
    image: DEFAULT_OG_IMAGE,
    description,
    areaServed: sharedAreas.map((area) => ({
      '@type': 'Place',
      name: area,
    })),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Murrieta',
      addressRegion: 'CA',
      addressCountry: 'US',
    },
    provider: {
      '@id': `${SITE_URL}/#person`,
    },
    serviceType: [
      'Full Stack Web Development',
      'Mobile App Development',
      'React Development',
      'Next.js Development',
      'Node.js Development',
    ],
    sameAs: [
      'https://www.linkedin.com/in/jonas-weeks-447136a4',
      'https://github.com/JWeeks90038',
    ],
    knowsAbout: sharedKeywords,
  };
}

export function buildWebPageSchema(input) {
  const pathname = typeof input === 'string' ? input : input.pathname;
  const seo = typeof input === 'string' ? pageSeo[pathname] || pageSeo['/'] : input;
  const pageUrl = `${SITE_URL}${pathname}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: seo.title,
    description: seo.description,
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
    },
    about: {
      '@id': `${SITE_URL}/#person`,
    },
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}