import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://jonasweeks.com';
const SITE_NAME = 'Jonas Weeks';
const DEFAULT_OG_IMAGE = `${SITE_URL}/jw-headshot.png`;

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

const pageSeo = {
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
};

function buildSchemas(pathname, title, description) {
  const pageUrl = `${SITE_URL}${pathname}`;

  return [
    {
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
    },
    {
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
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
      },
      about: {
        '@id': `${SITE_URL}/#person`,
      },
    },
  ];
}

export default function Seo() {
  const location = useLocation();
  const seo = pageSeo[location.pathname] || pageSeo['/'];
  const canonicalUrl = `${SITE_URL}${location.pathname}`;
  const schemas = buildSchemas(location.pathname, seo.title, seo.description);

  return (
    <Helmet prioritizeSeoTags>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:locale" content="en_US" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={DEFAULT_OG_IMAGE} />
      <meta property="og:image:secure_url" content={DEFAULT_OG_IMAGE} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="1600" />
      <meta property="og:image:alt" content="Portrait of Jonas Weeks" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:domain" content="jonasweeks.com" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
      <meta name="twitter:image:alt" content="Portrait of Jonas Weeks" />

      {schemas.map((schema, index) => (
        <script key={`${location.pathname}-${index}`} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}