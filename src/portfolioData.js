export const shippingSignals = [
  {
    label: 'Platforms shipped',
    value: 'iOS + Android',
    note: 'Real submission experience across Apple App Store and Google Play.',
  },
  {
    label: 'Delivery scope',
    value: 'Concept to release',
    note: 'Product framing, interface design, backend architecture, deployment, and iteration.',
  },
  {
    label: 'Core strengths',
    value: 'Realtime + operations',
    note: 'State sync, notifications, inventory logic, payments, and shipping-safe workflows.',
  },
];

export const appProjects = [
  {
    id: 'thriving-greens',
    icon: 'TG',
    iconImage: '/icon.png',
    name: 'Thriving Greens',
    tagline: 'Inventory-aware mobile commerce for fresh product ordering and fulfillment.',
    summary:
      'A commerce experience designed around real inventory constraints so customers can order confidently while operators avoid overselling and fulfillment gaps.',
    platforms: ['iOS', 'Android'],
    stack: ['Expo', 'TypeScript', 'Firebase', 'Inventory logic', 'Payments'],
    outcome: 'Connected customer ordering with live stock awareness, weight-based purchasing logic, and operational clarity.',
    impact:
      'Improved purchase reliability by aligning the interface with actual inventory conditions instead of static catalog assumptions.',
  },
  {
    id: 'grubana',
    icon: 'GR',
    iconImage: '/grubana-icon.png',
    name: 'Grubana',
    tagline: 'Live food truck discovery and operator coordination for mobile-first users.',
    summary:
      'A location-driven mobile product connecting customers to live vendor drops while giving operators a system for updates, engagement, and visibility.',
    platforms: ['iOS', 'Android'],
    stack: ['React Native', 'Firebase', 'Maps', 'Realtime data', 'Push-ready flows'],
    outcome: 'Shipped marketplace-style mobile workflows with real-time location, vendor visibility, and store-ready release handling.',
    impact:
      'Reduced friction between discovery and action by turning a fragmented local-food experience into a live mobile product loop.',
  },
];

export const websiteProjects = [
  {
    id: 'thriving-greens-web',
    name: 'Thriving Greens',
    url: 'https://thrivinggreens.com',
    image: '/icon.png',
    category: 'Commerce website',
    summary:
      'The web presence for Thriving Greens, designed to introduce the brand clearly and support a polished, trustworthy storefront experience around fresh product ordering.',
    highlights: ['Brand website', 'Commerce presentation', 'Responsive layout', 'Trust-focused UX'],
    outcome:
      'Extended the Thriving Greens product ecosystem with a clear web front door that supports discovery, credibility, and customer confidence before purchase.',
  },
  {
    id: 'stellar-merit-statuary',
    name: 'Stellar Merit Statuary',
    url: 'https://stellarmeritstatuary.com/',
    image: '/stellar-merit-image.png',
    category: 'Business website',
    summary:
      'A polished website for a custom concrete statuary business, built to present craftsmanship clearly while supporting real inquiries and purchase intent.',
    highlights: ['React', 'Responsive design', 'Stripe integration', 'SEO structure'],
    outcome:
      'Turned a specialized local service into a credible digital storefront with clearer service framing and a more conversion-ready presentation.',
  },
  {
    id: 'mindful-gateway-therapy',
    name: 'Mindful Gateway Therapy',
    url: 'https://mindfulgatewaytherapy.com/',
    image: '/MGT-Screenshot.png',
    category: 'Therapy practice website',
    summary:
      'A calm, accessible marketing site for a licensed therapist, focused on clarity, trust, and an approachable path for prospective clients.',
    highlights: ['Content design', 'Responsive UX', 'Accessibility-minded layout', 'Client-focused messaging'],
    outcome:
      'Created a professional web presence that feels welcoming and easy to navigate while supporting the client relationship from the first visit.',
  },
  {
    id: 'grubana-web',
    name: 'Grubana Web Platform',
    url: '',
    image: '/grubana-grab.png',
    category: 'Realtime web platform',
    summary:
      'The browser-based side of Grubana, designed to help users discover live vendor drops and give operators a real-time control layer beyond the mobile app.',
    highlights: ['Realtime data', 'Maps integration', 'Vendor workflows', 'Marketplace logic'],
    outcome:
      'Extended the product beyond mobile into a live web experience that supported discovery, operator visibility, and system-level coordination.',
  },
];

export const operatingPrinciples = [
  {
    icon: '01',
    title: 'Design for real mobile conditions',
    description:
      'Sessions are shorter, inputs are messier, and state has to stay legible. I treat mobile as its own product environment, not a smaller website.',
  },
  {
    icon: '02',
    title: 'Build the operational layer too',
    description:
      'Strong mobile products depend on backend logic, sync behavior, and support workflows being as considered as the interface itself.',
  },
  {
    icon: '03',
    title: 'Ship with platform awareness',
    description:
      'App review, permissions, edge cases, and release packaging are part of the product. I account for them early instead of treating them as a final hurdle.',
  },
  {
    icon: '04',
    title: 'Keep the interface calm',
    description:
      'Advanced products should feel clear and inevitable. Motion, hierarchy, and visual depth should build trust, not compete for attention.',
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