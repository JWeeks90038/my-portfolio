export const shippingSignals = [
  {
    label: 'Products launched',
    value: 'Web + mobile',
    note: 'Modern websites, startup MVPs, and mobile apps built to perform in production.',
  },
  {
    label: 'Delivery scope',
    value: 'Strategy to launch',
    note: 'Product thinking, interface design, full stack implementation, and release readiness.',
  },
  {
    label: 'Core strengths',
    value: 'SaaS + AI + ops',
    note: 'AI workflows, real-time systems, API integrations, and product systems that support actual business use.',
  },
];

export const credibilityStats = [
  {
    label: 'Launch velocity',
    value: 'MVPs in weeks',
    note: 'Focused product scoping and practical technical decisions that keep momentum high.',
  },
  {
    label: 'Build focus',
    value: 'Mobile-first + SaaS',
    note: 'Strong fit for startup products, AI-enabled workflows, and modern business platforms.',
  },
  {
    label: 'Execution style',
    value: 'Product-minded',
    note: 'Design quality, backend logic, performance, and conversion all treated as one system.',
  },
  {
    label: 'Delivery standards',
    value: 'Clean + scalable',
    note: 'Responsive UI, maintainable architecture, SEO foundations, and production-ready polish.',
  },
];

export const serviceOfferings = [
  {
    key: 'custom-websites',
    title: 'Custom Website Development',
    description: 'High-conviction websites for startups, local businesses, and product brands that need speed, clarity, and trust.',
  },
  {
    key: 'mobile-apps',
    title: 'Mobile App Development',
    description: 'iOS and Android app experiences built with real product flows, launch readiness, and backend coordination in mind.',
  },
  {
    key: 'saas-mvp',
    title: 'SaaS MVP Development',
    description: 'Startup-focused MVP builds that connect product scope, interface quality, and technical execution without excess overhead.',
  },
  {
    key: 'ai-integrations',
    title: 'AI Integrations',
    description: 'AI-powered workflows, assistant features, content systems, and automation layers that fit the product instead of feeling bolted on.',
  },
  {
    key: 'ui-ux',
    title: 'UI/UX Design',
    description: 'Product-focused interfaces shaped around usability, hierarchy, and conversion instead of decorative noise.',
  },
  {
    key: 'api-systems',
    title: 'API Integrations',
    description: 'Reliable integrations across payments, maps, auth, CMS, operational tooling, and custom backend services.',
  },
  {
    key: 'seo-optimization',
    title: 'SEO Optimization',
    description: 'Technical SEO foundations, metadata, site structure, and landing page implementation that support ranking and discovery.',
  },
  {
    key: 'startup-product',
    title: 'Startup Product Development',
    description: 'A strong fit for founders who need one builder to connect strategy, design, engineering, and launch execution.',
  },
];

export const techStackGroups = [
  {
    title: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
  },
  {
    title: 'Backend + data',
    items: ['Node.js', 'Firebase', 'Supabase', 'REST APIs'],
  },
  {
    title: 'Mobile + AI',
    items: ['React Native', 'Flutter', 'SwiftUI', 'OpenAI API'],
  },
  {
    title: 'Workflow',
    items: ['GitHub', 'Vercel', 'SEO', 'Product analytics'],
  },
];

export const trustHighlights = [
  {
    quote: 'Built MVPs in weeks, not months.',
    context: 'Fast scoping and pragmatic implementation for startup-minded projects.',
  },
  {
    quote: 'Optimized sites for performance and SEO.',
    context: 'Clean metadata, responsive front ends, and technical foundations that support discovery.',
  },
  {
    quote: 'Designed mobile-first experiences that feel intentional.',
    context: 'Product UX shaped around real use, not just portfolio aesthetics.',
  },
  {
    quote: 'Built AI-powered workflows and automation tools.',
    context: 'Useful AI integrations designed to improve product capability and operator efficiency.',
  },
];

export const appProjects = [
  {
    id: 'thriving-greens',
    icon: 'TG',
    iconImage: '/icon.png',
    category: 'Mobile Apps',
    name: 'Thriving Greens',
    tagline: 'Inventory-aware mobile commerce for fresh product ordering and fulfillment.',
    summary:
      'A commerce app designed around real inventory constraints so customers can order confidently while operators avoid overselling and fulfillment gaps.',
    problem:
      'Customers could attempt orders that operations could not fulfill accurately because the storefront did not reflect live inventory reality.',
    solution:
      'Built an inventory-aware ordering flow with weight-based availability logic, clearer UX feedback, and a more trustworthy purchase path.',
    metrics: ['Live inventory logic', 'iOS + Android delivery', 'Operationally safer ordering'],
    platforms: ['iOS', 'Android'],
    stack: ['Expo', 'TypeScript', 'Firebase', 'Inventory logic', 'Payments'],
    outcome: 'Connected customer ordering with live stock awareness, weight-based purchasing logic, and operational clarity.',
    impact:
      'Improved purchase reliability by aligning the interface with actual inventory conditions instead of static catalog assumptions.',
    links: {
      caseStudy: '/case-studies/thriving-greens',
    },
  },
  {
    id: 'grubana',
    icon: 'GR',
    iconImage: '/grubana-icon.png',
    category: 'Startup Concepts',
    name: 'Grubana',
    tagline: 'Live food truck discovery and operator coordination for mobile-first users.',
    summary:
      'A location-driven mobile product connecting customers to live vendor drops while giving operators a system for updates, engagement, and visibility.',
    problem:
      'People needed a faster way to discover active vendors, while operators needed a better system for announcing location and building momentum in real time.',
    solution:
      'Created a map-first marketplace experience with real-time vendor visibility, mobile-first discovery, and workflows that support live operations.',
    metrics: ['Realtime location UX', 'Vendor visibility workflows', 'Store-ready release path'],
    platforms: ['iOS', 'Android'],
    stack: ['React Native', 'Firebase', 'Maps', 'Realtime data', 'Push-ready flows'],
    outcome: 'Shipped marketplace-style mobile workflows with real-time location, vendor visibility, and store-ready release handling.',
    impact:
      'Reduced friction between discovery and action by turning a fragmented local-food experience into a live mobile product loop.',
    links: {
      caseStudy: '/case-studies/grubana',
    },
  },
];

export const websiteProjects = [
  {
    id: 'wave-engine-studio',
    name: 'Wave Engine Studio',
    category: 'Music & Creative',
    url: 'https://waveenginemusic.com/',
    githubUrl: '',
    image: '/wave engine thumbnail.png',
    summary:
      'A music-focused website featuring independent artists, featured videos, and the Freedom Unfiltered apparel collection.',
    problem:
      'Bring Wave Engine Studio’s music, video content, and apparel together in one destination.',
    solution:
      'Created a site featuring Wave Engine releases, independent artists, video premieres, and the apparel collection.',
    highlights: ['Independent music', 'Featured video', 'Freedom Unfiltered apparel'],
    outcome:
      'A single place to discover independent music, watch featured videos, and explore Freedom Unfiltered apparel.',
    results: [],
  },
  {
    id: 'thriving-greens-web',
    name: 'Thriving Greens',
    category: 'Business Websites',
    url: 'https://thrivinggreens.com',
    githubUrl: '',
    image: '/icon.png',
    summary:
      'A polished brand and storefront presence for Thriving Greens, designed to support trust, product clarity, and customer confidence before purchase.',
    problem:
      'The brand needed a more polished web presence to support discovery and credibility around a fresh-product commerce business.',
    solution:
      'Built a clearer digital front door with stronger presentation, responsive UX, and product framing aligned with the wider ecosystem.',
    highlights: ['Brand website', 'Commerce presentation', 'Responsive layout', 'Trust-focused UX'],
    outcome:
      'Extended the Thriving Greens product ecosystem with a clear web front door that supports discovery, credibility, and customer confidence before purchase.',
    results: ['Improved brand trust', 'Cleaner product framing', 'Responsive storefront presentation'],
  },
  {
    id: 'stellar-merit-statuary',
    name: 'Stellar Merit Statuary',
    category: 'Business Websites',
    url: 'https://stellarmeritstatuary.com/',
    githubUrl: '',
    image: '/stellar-merit-image.png',
    summary:
      'A refined website for a custom concrete statuary business, built to present craftsmanship clearly while supporting real inquiries and purchase intent.',
    problem:
      'The business needed a more credible digital presence that reflected quality craftsmanship and made inquiries feel easier and more natural.',
    solution:
      'Delivered a more conversion-ready site with stronger hierarchy, clearer service framing, and responsive presentation.',
    highlights: ['React', 'Responsive design', 'Stripe integration', 'SEO structure'],
    outcome:
      'Turned a specialized local service into a credible digital storefront with clearer service framing and a more conversion-ready presentation.',
    results: ['Stronger credibility', 'More polished service presentation', 'Clearer purchase intent support'],
  },
  {
    id: 'mindful-gateway-therapy',
    name: 'Mindful Gateway Therapy',
    category: 'Business Websites',
    url: 'https://mindfulgatewaytherapy.com/',
    githubUrl: '',
    image: '/MGT-Screenshot.png',
    summary:
      'A calm, accessible marketing site for a licensed therapist, focused on clarity, trust, and a comfortable path for prospective clients.',
    problem:
      'The practice needed a site that felt welcoming, professional, and easy to navigate for people making a sensitive first contact.',
    solution:
      'Created a cleaner, more reassuring web experience with accessible layout decisions and client-focused messaging.',
    highlights: ['Content design', 'Responsive UX', 'Accessibility-minded layout', 'Client-focused messaging'],
    outcome:
      'Created a professional web presence that feels welcoming and easy to navigate while supporting the client relationship from the first visit.',
    results: ['Higher trust presentation', 'Improved content clarity', 'Mobile-friendly client path'],
  },
  {
    id: 'grubana-web',
    name: 'Grubana Web Platform',
    category: 'SaaS Platforms',
    url: '',
    githubUrl: '',
    image: '/grubana-grab.png',
    summary:
      'The browser-based side of Grubana, designed to support live vendor discovery and operator visibility beyond the mobile app experience.',
    problem:
      'The product needed a web surface that extended live marketplace behavior beyond mobile and supported operator coordination more clearly.',
    solution:
      'Built a responsive web platform layer around real-time data, map workflows, and marketplace-style product logic.',
    highlights: ['Realtime data', 'Maps integration', 'Vendor workflows', 'Marketplace logic'],
    outcome:
      'Extended the product beyond mobile into a live web experience that supported discovery, operator visibility, and system-level coordination.',
    results: ['Expanded product surface', 'Realtime web experience', 'Stronger system-level coordination'],
  },
];

export const operatingPrinciples = [
  {
    icon: '01',
    title: 'Build like the product has to survive contact with reality',
    description:
      'I optimize for products that need to perform under real operating conditions: live data, users in motion, shifting requirements, and launch pressure.',
  },
  {
    icon: '02',
    title: 'Keep strategy, design, and engineering connected',
    description:
      'The strongest products come from joining product thinking, interface quality, and implementation detail instead of treating them as separate workstreams.',
  },
  {
    icon: '03',
    title: 'Move quickly without making the product feel rushed',
    description:
      'Speed matters, but so do trust, polish, performance, and maintainability. I aim for fast delivery without the usual quality tradeoff.',
  },
  {
    icon: '04',
    title: 'Use AI and automation where they actually improve the product',
    description:
      'AI should create leverage, clarity, or better workflows. I treat it as a useful product layer, not a gimmick bolted onto the UI.',
  },
];

export const caseStudies = [
  {
    id: 'thriving-greens',
    slug: 'thriving-greens',
    title: 'Thriving Greens',
    subtitle: 'Inventory-aware mobile commerce built around real supply constraints.',
    seoTitle: 'Thriving Greens Case Study | Inventory-Aware Mobile Commerce App',
    seoDescription:
      'Case study for Thriving Greens, an inventory-aware mobile commerce app built with Expo and Firebase to align storefront UX with real supply constraints.',
    platforms: ['iOS', 'Android'],
    meta: ['Commerce', 'Inventory logic', 'Operational reliability'],
    problem:
      'Static product availability created ordering friction and fulfillment risk. Customers could request quantities that operations could not support in real time.',
    designThinking:
      'The app experience was shaped around confidence. Every selectable option needed to reflect actual supply, and the interface had to communicate constraints without feeling punitive.',
    architecture:
      'Expo, Firebase and Railway powered the mobile and backend layers, with inventory-aware service logic, user account flows, and synchronized product availability across app screens.',
    challenges: [
      'Representing granular weight-based stock availability cleanly on mobile.',
      'Preserving a smooth storefront feel while preventing invalid orders.',
      'Maintaining consistency between operational inventory data and customer-facing UI.',
    ],
    shipping:
      'The mobile build and upgrade path required careful Expo and React Native environment management to stay aligned with release tooling and platform compatibility.',
    lessons:
      'Reliability is a design feature. When mobile commerce reflects operational truth, trust improves for both customers and the team fulfilling the order.',
  },
  {
    id: 'grubana',
    slug: 'grubana',
    title: 'Grubana',
    subtitle: 'Realtime marketplace coordination for people and food trucks in motion.',
    seoTitle: 'Grubana Case Study | Realtime Food Truck Marketplace App',
    seoDescription:
      'Case study for Grubana, a realtime marketplace app built around live vendor discovery, map-first UX, and mobile workflows for food truck coordination.',
    platforms: ['iOS', 'Android'],
    meta: ['Realtime map', 'Vendor workflows', 'Store submission'],
    problem:
      'Users needed a faster way to find active food vendors, and vendors needed a clearer way to announce presence, build momentum, and manage live engagement.',
    designThinking:
      'The product centered on immediacy: map-first discovery, lightweight operator updates, and interfaces that surfaced what mattered right now instead of burying it in dense navigation.',
    architecture:
      'React Native mobile clients backed by Firebase services, real-time data flows, authentication, geo-aware interactions, and product logic designed around live location changes.',
    challenges: [
      'Making live status feel trustworthy without overwhelming users.',
      'Balancing operator controls with a clean customer-facing discovery flow.',
      'Preparing the product for store expectations while maintaining product speed.',
    ],
    shipping:
      'The release process required platform-aware polishing, review-safe app behavior, and clear handling of permissions and mobile edge cases for both Apple and Google ecosystems.',
    lessons:
      'Mobile products with real-world motion need strong system thinking. The interface is only credible if the live data model and release discipline are equally solid.',
  },
];