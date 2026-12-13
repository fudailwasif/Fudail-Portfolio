const projectRaindance = {
  problem: 'A personal gift experience needs room for memories to change during creation while keeping private drafts separate from what a recipient can access.',
  role: 'Independent project, designed and built by Fudail Wasif.',
  overview: 'Project Raindance began as an anniversary gift website. It pairs a private editor for creating a personalized experience with a recipient-facing published story.',
  highlights: [
    'Separate the authenticated editing experience from recipient access.',
    'Support private media and resumable uploads for larger files.',
    'Treat publishing as a deliberate transition from an editable draft to a recipient experience.',
  ],
  architecture: [
    { label: 'Experience', nodes: ['Private editor', 'Recipient story'] },
    { label: 'Access and workflows', nodes: ['Supabase Auth', 'Edge Functions'] },
    { label: 'Data and media', nodes: ['PostgreSQL', 'Private Storage'] },
  ],
  implementation: 'I separated the editing flow from the recipient experience and made publication an explicit step. Supabase supports authentication, data and private storage; TUS handles resumable media uploads.',
  security: 'The design uses invite-only editor authentication, owner-scoped database policies, private media storage, controlled recipient access and rate limiting. No recipient names, media, credentials or passcodes are included in this portfolio.',
  testing: '',
  limitations: 'The deployment entry point is passcode-gated. The portfolio gallery uses supplied review captures and does not expose recipient credentials or private URLs.',
  future: 'A sanitized public walkthrough with synthetic recipient content would make the editor and publishing flow easier to review.',
};

const projectZibbo = {
  problem: 'A trading terminal brings together changing market data, chart interaction and personal trade monitoring. Keeping those tasks responsive requires attention to both data flow and rendering work.',
  role: 'Independent project in active development.',
  overview: 'Zibbo is a personal trading terminal for market visualization, technical analysis, trade monitoring and structured journaling. It is not a brokerage platform or automated trading bot, and it does not execute trades.',
  highlights: [
    'Connect market data updates with financial candlestick charting.',
    'Keep chart interaction and data presentation responsive as quotes update.',
    'Bring trade setup monitoring and structured journaling into one interface.',
    'Measure interaction work before making rendering changes.',
  ],
  architecture: [
    { label: 'Interface', nodes: ['React terminal', 'Journal views'] },
    { label: 'Application services', nodes: ['FastAPI', 'WebSocket updates', 'Supabase Auth'] },
    { label: 'Persistence', nodes: ['PostgreSQL journal data'] },
  ],
  implementation: 'I connected market data and chart interaction with journal and monitoring views. The interface brings live quotes, chart tools and account context together while keeping rendering work in view. Strategy details and indicator logic remain private.',
  security: 'Journal access is authenticated, and account monitoring is read-only. No account identifiers, trading history, credentials or private source code are shown.',
  testing: 'I use Playwright for browser verification. I am not publishing performance figures without a reproducible measurement run.',
  limitations: 'Zibbo remains in active development. This portfolio does not claim production readiness or a public deployment; the gallery uses supplied captures.',
  future: 'My next priorities are moving indicator calculations to a Web Worker, separating quote processing from chart painting, improving reconnect feedback and profiling interaction costs.',
};

const baseProjectsData = [
  {
    id: 'zibbo', slug: 'zibbo', number: '01', category: 'Trading terminal', title: 'Zibbo Trading Terminal',
    description: 'A personal trading terminal for market visualization, trade monitoring and structured journaling.',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'FastAPI', 'WebSockets', 'Supabase', 'PostgreSQL'],
    engineering: 'Real-time updates, chart interaction and persistent journal workflows.', details: projectZibbo.implementation,
    live: null, liveLabel: null, source: null, video: '/videos/6.55.08.mp4', image: { path: 'zibbo-terminal.jpg', width: 1919, height: 995, alt: 'Zibbo Trading Terminal dark-mode chart view with a market scanner and trade setup panel.' }, galleryImages: [{ path: 'zibbo-terminal.jpg', width: 1919, height: 995, alt: 'Zibbo Trading Terminal dark-mode chart view with a market scanner and trade setup panel.', srcSet: '/projects/zibbo-terminal.jpg 1919w', caption: 'Dark-mode trading terminal with a market chart, scanner and setup panel.' }, { path: 'zibbo-terminal-light.png', width: 1919, height: 973, alt: 'Zibbo Trading Terminal light-mode chart view with a market scanner and trade setup panel.', srcSet: '/projects/zibbo-terminal-light.png 1919w', caption: 'Light-mode trading terminal with the chart, scanner and trade setup panel.' }], featured: true, status: 'In active development', role: projectZibbo.role,
    caseStudy: projectZibbo,
  },
  {
    id: 'raindance', slug: 'raindance', number: '02', category: 'Personalized web application', title: 'Project Raindance',
    description: 'A personalized digital experience with a private editor and controlled publication flow.',
    tags: ['React', 'TypeScript', 'Supabase Auth', 'PostgreSQL', 'Supabase Storage', 'Edge Functions', 'Vercel', 'TUS'],
    engineering: 'Private drafts, resumable media uploads and recipient access.', details: projectRaindance.implementation,
    live: null, liveLabel: null, source: null, videos: ['/videos/6.57.44.mp4', '/videos/7.03.05.mp4'], image: null, featured: true, status: 'Personal project', role: projectRaindance.role,
    caseStudy: { ...projectRaindance, galleryImages: [{ path: 'raindance-recipient-auth.png', width: 1920, height: 1080, alt: 'Project Raindance invitation-only sign-in screen.', srcSet: '/projects/raindance-recipient-auth.png 1920w', caption: 'Invitation-only sign-in for the private experience.' }, { path: 'raindance-recipient.jpg', width: 1920, height: 1004, alt: 'Project Raindance passcode entry and recipient-facing experience.', srcSet: '/projects/raindance-recipient.jpg 1920w', caption: 'Recipient-facing passcode entry for the private story.' }, { path: 'raindance-editor.jpg', width: 1920, height: 1004, alt: 'Project Raindance private editor setup workflow.', srcSet: '/projects/raindance-editor.jpg 1920w', caption: 'Private editor for personalizing the experience.' }, { path: 'raindance-publish.jpg', width: 1920, height: 1004, alt: 'Project Raindance story publication step.', srcSet: '/projects/raindance-publish.jpg 1920w', caption: 'Final review before publishing the surprise.' }] },
  },
  {
    id: 'high-grade', slug: 'high-grade', number: '03', category: 'Business website', title: 'High Grade Inspection',
    description: 'A responsive business website that organizes inspection categories, quality assurance services, company information, and direct contact options.',
    tags: ['Service navigation', 'Responsive interface'], engineering: 'Organizing detailed service information into an approachable, responsive experience.',
    details: 'The live site presents inspection categories, quality assurance services, company information, and contact options. The focus here is on helping visitors move from understanding a service to making an enquiry.',
    live: 'https://highgradeinspection.vercel.app/', liveLabel: 'Live website', video: '/videos/high-grade-inspection.mp4',
    image: { path: 'high-grade', width: 1330, height: 900, alt: 'High Grade Inspection website showing its industrial inspection introduction and service navigation.' }, featured: false, status: 'Live site',
  },
  {
    id: 'rick-owens', slug: 'rick-owens', number: '04', category: 'Unofficial frontend recreation', title: 'Rick Owens', subtitle: 'Frontend Recreation',
    description: 'An unofficial React and Tailwind CSS recreation of a fashion storefront, with routed collections and locally persisted cart and wishlist state.',
    tags: ['React', 'Tailwind CSS', 'React Router', 'localStorage'], engineering: 'Shared cart and wishlist state, carried across routes and saved in the browser.',
    details: 'Reusable components connect collections, a shopping bag, and a wishlist. Shared state handles quantities and totals; localStorage preserves selections in the same browser. This is an unofficial educational recreation, unaffiliated with Rick Owens. Account and checkout screens are frontend demonstrations without payment or account services.',
    live: 'https://rick-owens-frontend-recreation.vercel.app/home', liveLabel: 'Live demo', source: 'https://github.com/fudailwasif/RickOwens-Frontend-Recreation', video: '/videos/rick-owens.mp4',
    image: { path: 'rick-owens', width: 1330, height: 900, alt: 'Rick Owens unofficial frontend recreation showing its monochrome fashion campaign and collection navigation.' }, featured: false, status: 'Live demo',
  },
  {
    id: 'gitscout', slug: 'gitscout', number: '05', category: 'GitHub REST API application', title: 'GitScout',
    description: 'GitScout searches public GitHub profiles and repositories through the GitHub REST API, presenting results in a focused React interface.',
    tags: ['React', 'Tailwind CSS', 'Axios', 'GitHub REST API'], engineering: 'Parallel requests, cancellation, and considered loading, error, and empty states.',
    details: 'Profile and repository requests run in parallel. Request cancellation prevents outdated searches from replacing newer results. Loading feedback, HTTP error messages, and fallbacks for missing profile or repository information keep the interface useful when the API has less to offer.',
    live: 'https://gitscout-nu.vercel.app/', liveLabel: 'Live demo', source: 'https://github.com/fudailwasif/GitScout', video: '/videos/gitscout.mp4',
    image: { path: 'gitscout', width: 1330, height: 900, alt: 'GitScout live application with a GitHub username search and Fudail Wasif’s profile results.' }, featured: false, status: 'Live demo',
  },
];

const additionalStudies = {
  'high-grade': {
    overview: 'I built a responsive business website to make inspection and quality assurance services easier to explore.',
    problem: 'The service information spans several categories. Visitors need a clear path from finding a relevant service to contacting the business.',
    highlights: ['Organized inspection and quality assurance services into navigable sections.', 'Adapted the content and contact paths for smaller screens.'],
    architecture: [
      { label: 'Visitor journey', nodes: ['Service navigation', 'Company information'] },
      { label: 'Website', nodes: ['Responsive service pages', 'Contact options'] },
    ],
    implementation: 'I structured the pages around service categories and kept the contact options close to the information visitors are reading.',
    security: 'The public site presents business information and contact links. This case study does not claim a private account or payment system.',
    testing: 'The live pages and local media can be reviewed across desktop and mobile widths.',
    limitations: 'This portfolio does not include private analytics or conversion results.',
    future: 'I would validate the navigation with real visitor tasks before changing the information structure again.',
  },
  'rick-owens': {
    overview: 'I recreated a fashion storefront as an unofficial frontend exercise focused on routes, reusable UI and shopping state.',
    problem: 'Collection pages, product choices, a bag and a wishlist need to feel like one coherent interface as people move between routes.',
    highlights: ['Connected collection views with shared cart and wishlist state.', 'Persisted selections in the browser with localStorage.', 'Built account and checkout screens as frontend demonstrations.'],
    architecture: [
      { label: 'Interface', nodes: ['Collection routes', 'Product views'] },
      { label: 'Shared state', nodes: ['Cart', 'Wishlist'] },
      { label: 'Browser persistence', nodes: ['localStorage'] },
    ],
    implementation: 'I used reusable React components and shared state for quantities, totals, the bag and the wishlist. localStorage restores those choices in the same browser.',
    security: 'This is an unofficial educational recreation. Account and checkout screens do not connect to payment or account services.',
    testing: 'I checked route navigation and cart and wishlist behavior in the live frontend.',
    limitations: 'The demo has no backend checkout, account service or cross-device sync.',
    future: 'A production storefront would need verified product data, accessible checkout flows and server-backed accounts.',
  },
  gitscout: {
    overview: 'I built GitScout as a focused React interface for exploring public GitHub profiles and repositories.',
    problem: 'API results can arrive out of order and may have missing fields or error responses. Search should stay understandable in each of those states.',
    highlights: ['Fetches public profile and repository data in parallel.', 'Cancels outdated requests when a new search begins.', 'Handles loading, errors and missing information in the interface.'],
    architecture: [
      { label: 'Input', nodes: ['Username search'] },
      { label: 'Data request', nodes: ['Axios', 'GitHub REST API'] },
      { label: 'Output', nodes: ['Profile view', 'Repository results'] },
    ],
    implementation: 'I run the profile and repository requests together, then cancel stale work when the query changes. Explicit loading and error states keep the current request clear.',
    security: 'The interface reads public GitHub data. It does not require visitors to provide account credentials.',
    testing: 'I checked successful searches, empty fields and HTTP error feedback in the live interface.',
    limitations: 'Results depend on GitHub API availability and public rate limits.',
    future: 'I would refine the empty and rate-limit states as more usage patterns become clear.',
  },
};

export const projectsData = baseProjectsData.map(project => additionalStudies[project.id]
  ? { ...project, role: 'Independent frontend project.', caseStudy: additionalStudies[project.id] }
  : project);

export const projectsBySlug = Object.fromEntries(projectsData.filter(project => project.caseStudy).map(project => [project.slug, project]));
