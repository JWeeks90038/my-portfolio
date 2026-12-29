export const primaryNavItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/healthcare', label: 'Healthcare' },
  { href: '/work', label: 'Work' },
  { href: '/resume', label: 'Resume' },
  { href: '/contact', label: 'Contact' },
];

export const socialLinks = {
  email: 'mailto:jonasweeks.dev@gmail.com',
  github: 'https://github.com/JWeeks90038',
  linkedin: 'https://www.linkedin.com/in/jonas-weeks-447136a4',
};

export const socialVideos = [
  {
    id: 'happy-250th-america',
    title: 'Happy 250th, America! Land of the free.',
    platform: 'Facebook',
    href: 'https://fb.watch/LPO-CocwQa/',
    thumbnail: '/250 thumbnail.png',
    thumbnailAlt: 'Bald eagle in front of an American flag with the text Happy 250th, America.',
  },
  {
    id: 'live-free-america',
    title: 'Live Free, America!!',
    platform: 'Facebook',
    href: 'https://fb.watch/LPPrips2Ak/',
    thumbnail: '/live-free-america-thumbnail.jpg',
    thumbnailAlt: 'American flag flying over the New York City skyline with the words Blue. Turn it up!!',
  },
  {
    id: 'america-lets-go',
    title: "America, let's go!",
    platform: 'Facebook',
    href: 'https://fb.watch/LPPU2INQww/',
    thumbnail: '/america-lets-go-thumbnail.jpg',
    thumbnailAlt: 'American flag above a body of water with the word America overlaid.',
  },
  {
    id: 'remember-john-wayne',
    title: 'Remember the name: John Wayne!',
    platform: 'Facebook',
    href: 'https://fb.watch/LPQ2PBy-YI/',
    thumbnail: '/remember-john-wayne-thumbnail.jpg',
    thumbnailAlt: 'John Wayne on horseback beneath the words Remember the Name John Wayne.',
  },
];

export const resumePdfPath = '';

export const homeNarrative = {
  heroEyebrow: 'Southern California',
  heroName: 'Jonas Weeks',
  heroTitle: 'Healthcare × Technology × Innovation',
  heroSummary:
    'Exploring how technology, systems thinking, and innovation can improve the way healthcare works.',
  introTitle: 'A technical background moving toward healthcare systems and innovation.',
  introBody: [
    'My background in software development taught me how to think about systems, users, data, and implementation detail. I am most interested in work where complex moving parts have to align cleanly for people to trust the outcome.',
    'That perspective is what draws me toward healthcare. Healthcare is full of interconnected operational systems, information flows, technologies, and human experiences where better design and better systems thinking can make a real difference.',
  ],
};

export const professionalThemes = [
  {
    title: 'Systems Thinking',
    description:
      'I am interested in how information, workflows, people, and technology connect across a larger operating environment.',
  },
  {
    title: 'Operational Curiosity',
    description:
      'I pay attention to what has to work behind the scenes, not just what appears on the screen.',
  },
  {
    title: 'Technical Foundation',
    description:
      'My software background gives me a practical understanding of how digital tools, data, and product systems are actually built.',
  },
];

export const healthcareInterests = [
  {
    title: 'Healthcare Operations',
    description:
      'How healthcare organizations coordinate people, processes, information, and resources under real operating pressure.',
  },
  {
    title: 'Digital Transformation',
    description:
      'Where technology can reduce friction, improve visibility, and support better organizational decision-making.',
  },
  {
    title: 'Data and Information',
    description:
      'How data moves through systems, where clarity breaks down, and how better information design can improve action.',
  },
  {
    title: 'Artificial Intelligence',
    description:
      'How intelligent systems can support operations, workflows, and insight without becoming empty product theater.',
  },
  {
    title: 'Process Improvement',
    description:
      'The practical work of identifying bottlenecks, clarifying workflows, and designing more coherent systems.',
  },
  {
    title: 'Patient Experience',
    description:
      'How organizational systems and digital tools ultimately shape the human experience of care.',
  },
];

export const healthcareVenture = {
  title: 'Healthcare technology venture',
  summary:
    'Currently developing a healthcare technology venture focused on improving healthcare operations through technology and intelligent systems.',
  detail:
    'It is presented here as an active direction of exploration and application rather than a fully launched product story. The goal is to show where my healthcare and technology thinking is going.',
};

export const educationEntries = [
  {
    institution: 'California State University, San Bernardino',
    program: 'Health Services Administration',
    timeframe: '2026–Present',
    note:
      'Current academic foundation supporting my transition toward healthcare systems, operations, and innovation.',
  },
];

export const technicalFoundation = [
  {
    title: 'Web',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript'],
  },
  {
    title: 'Mobile',
    items: ['React Native', 'Flutter', 'SwiftUI'],
  },
  {
    title: 'Data / Backend',
    items: ['Node.js', 'Firebase', 'Supabase', 'REST APIs'],
  },
  {
    title: 'AI / Tools',
    items: ['OpenAI API', 'GitHub', 'Vercel', 'Analytics'],
  },
];

export const workProjects = [
  {
    id: 'wave-engine-studio',
    category: 'Music Website',
    title: 'Wave Engine Studio',
    whatItIs:
      'A music-focused website featuring independent artists, featured videos, and Freedom Unfiltered apparel.',
    explored:
      'How to bring the studio’s music, video releases, and apparel together in one destination.',
    built:
      'A website featuring Wave Engine releases, independent artists, video premieres, and the apparel collection.',
    href: 'https://waveenginemusic.com/',
    linkLabel: 'Visit website',
    external: true,
  },
  {
    id: 'thriving-greens',
    category: 'Mobile Product',
    title: 'Thriving Greens',
    whatItIs:
      'An inventory-aware mobile commerce app shaped around real operational supply constraints.',
    explored:
      'How a customer-facing experience can stay trustworthy when the underlying operational reality changes in real time.',
    built:
      'A React Native and Firebase product flow with live inventory awareness, weight-based ordering logic, and clearer UX feedback around availability.',
    learned:
      'Reliable systems improve trust. When the interface reflects operational truth, the product works better for both users and operators.',
    href: '/case-studies/thriving-greens',
    linkLabel: 'Read case study',
  },
  {
    id: 'grubana',
    category: 'Realtime Platform',
    title: 'Grubana',
    whatItIs:
      'A live food-truck discovery product built around location, movement, and operator coordination.',
    explored:
      'How to design a system where live status, discovery, and operator workflows all have to remain understandable in motion.',
    built:
      'A map-first mobile experience with real-time vendor visibility, mobile-first discovery, and live product logic backed by Firebase services.',
    learned:
      'Products built around live conditions require strong systems thinking. The interface only works when the information model underneath it stays coherent.',
    href: '/case-studies/grubana',
    linkLabel: 'Read case study',
  },
  {
    id: 'mindful-gateway-therapy',
    category: 'Web Presence',
    title: 'Mindful Gateway Therapy',
    whatItIs:
      'A calm, accessible website for a therapy practice focused on clarity, trust, and approachability.',
    explored:
      'How design, content, and structure influence comfort and credibility when the visitor is making a sensitive first contact.',
    built:
      'A responsive site experience designed around accessible layout decisions and client-focused messaging.',
    learned:
      'Trust is shaped by systems of communication as much as visuals. Small structural decisions change how safe and understandable a service feels.',
    href: 'https://mindfulgatewaytherapy.com/',
    linkLabel: 'View site',
    external: true,
  },
  {
    id: 'stellar-merit-statuary',
    category: 'Business Website',
    title: 'Stellar Merit Statuary',
    whatItIs:
      'A refined digital presence for a custom concrete statuary business.',
    explored:
      'How a specialized service business can feel more credible and easier to understand through better hierarchy and presentation.',
    built:
      'A responsive website with clearer service framing, stronger visual hierarchy, and improved inquiry pathways.',
    learned:
      'Clear structure and presentation directly affect whether people understand and trust what a business is offering.',
    href: '',
  },
];

export const resumeSections = [
  {
    title: 'Professional Direction',
    items: [
      'Healthcare technology and innovation',
      'Systems thinking and operational improvement',
      'Software development as a technical foundation',
    ],
  },
  {
    title: 'Education',
    items: ['California State University, San Bernardino — Health Services Administration (2026–Present)'],
  },
  {
    title: 'Selected Experience Themes',
    items: [
      'Mobile product workflows and operational logic',
      'Realtime systems and data-driven interfaces',
      'Product design, implementation, and launch-ready execution',
    ],
  },
];