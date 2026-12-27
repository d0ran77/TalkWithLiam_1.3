export interface SeoRouteMeta {
  route: string; // '' for root, or 'about', 'how-we-work', etc.
  breadcrumbLabel: string;
  title: string;
  description: string;
  heading: string;
  summary: string;
  ogImage?: string;
  ogImageAlt?: string;
}

export const SITE_BASE_URL = 'https://talkwithliam.co.uk';

export const ROOT_SEO_META: SeoRouteMeta = {
  route: '',
  breadcrumbLabel: 'Home',
  title: 'Counselling in Hull & Willerby | Talk With Liam - Psychotherapeutic Counselling',
  description:
    'Grounded, Adult-to-Adult psychotherapeutic counselling in Willerby (near Hull) and UK-wide online. £30 per session with a free initial consultation. No waiting lists.',
  heading: 'Talk With Liam - Psychotherapeutic Counselling',
  summary:
    'Grounded, direct, and relational psychotherapeutic counselling in Willerby, East Yorkshire (HU10 7UA) and UK-wide online with Liam Doran, UKCP Trainee Member.',
  ogImage: `${SITE_BASE_URL}/favicon1.jpeg`,
  ogImageAlt: 'Talk With Liam - Psychotherapeutic Counselling',
};

export const PUBLIC_ROUTE_PAGES: SeoRouteMeta[] = [
  {
    route: 'about',
    breadcrumbLabel: 'About Liam',
    title: 'About Liam Doran | Counselling in Willerby & Online',
    description:
      "Read Liam Doran's working-class roots, Ellesmere Centre training, Valued Minds placement & grounded therapy approach in Willerby, Hull and online.",
    heading: 'About Liam Doran',
    summary:
      'UKCP trainee psychotherapeutic counsellor based in Willerby, East Yorkshire and online UK-wide. Grounded, direct, and relational therapy.',
    ogImage: `${SITE_BASE_URL}/favicon1.jpeg`,
    ogImageAlt: 'About Liam Doran - Talk With Liam Psychotherapeutic Counselling',
  },
  {
    route: 'how-we-work',
    breadcrumbLabel: 'How We Work',
    title: 'How We Work | Transactional Analysis Therapy in Hull & Online | Talk With Liam',
    description:
      'Straightforward, human-to-human Transactional Analysis psychotherapy. Learn how sessions work in-person at Willerby Square or online across the UK.',
    heading: 'Two Humans in a Room',
    summary:
      'No pedestals and no scripts. Equal adult-to-adult relational therapy in Willerby, East Yorkshire and online across the UK.',
  },
  {
    route: 'approach',
    breadcrumbLabel: 'How We Work Together',
    title: 'Transactional Analysis Approach | Talk with Liam UK',
    description:
      'How relational Transactional Analysis helps untangle old survival scripts, nervous system overwhelm & repeating loops in Willerby and online UK-wide.',
    heading: 'How We Work Together',
    summary:
      'Grounded, integrative Transactional Analysis focusing on the real relationship in the room rather than worksheets.',
  },
  {
    route: 'areas-of-work',
    breadcrumbLabel: 'Areas of Work',
    title: 'Anxiety, Burnout, Trauma & Relationship Counselling | Hull & Online',
    description:
      'Grounded psychotherapeutic counselling for anxiety, panic, workplace burnout, trauma, and relationship patterns in Willerby (Hull) and UK-wide online. £30/session.',
    heading: 'Areas of Work',
    summary:
      'Practical, grounded support for anxiety, panic, relationship patterns, burnout, depression, and feeling stuck.',
  },
  {
    route: 'fees',
    breadcrumbLabel: 'Fees & Practice',
    title: 'Counselling Fees & Free Initial Consultation | Talk With Liam (Hull & Online)',
    description:
      'Transparent therapy fees: £30 per 50-minute session, concession slots available, and a free initial consultation in Willerby, Hull or online across the UK.',
    heading: 'Fees, Space & Our Mutual Agreement',
    summary:
      '£30 per 50-minute session in person at 1b The Square, Willerby (HU10 7UA) or online UK-wide. Free introductory consultation available.',
  },
  {
    route: 'contact',
    breadcrumbLabel: 'Contact',
    title: 'Book a Free Intro Chat | Talk With Liam (Hull & Online)',
    description:
      'Get in touch via WhatsApp, email, or phone to arrange a free, no-obligation introductory consultation in Willerby (Hull) or online across the UK. £30/session.',
    heading: 'Get in Touch',
    summary:
      'Message on WhatsApp, email talkwithliamtherapy@gmail.com, or call +44 7344 145282 to arrange a free introductory consultation.',
  },
  {
    route: 'faq',
    breadcrumbLabel: 'FAQs & Guide',
    title: 'Counselling FAQs & Practice Guide | Liam Doran',
    description:
      'Answers on £30 fees, concessions, GP referrals, NHS medical records, 48-hour notice, accessibility at Willerby Square & what to expect in session one.',
    heading: 'Practice Guide & FAQs',
    summary:
      'Answers to common questions about starting therapy, privacy, GP referrals, and visiting The Willerby Practice.',
  },
  {
    route: 'ta-theory',
    breadcrumbLabel: 'TA Theory',
    title: 'Transactional Analysis (TA) Theory & Approach | Talk With Liam',
    description:
      'Plain-English overview of Transactional Analysis psychotherapy: ego states, life scripts, and practical Adult-to-Adult counselling in Willerby, Hull & online.',
    heading: 'Transactional Analysis (TA) Theory',
    summary:
      'A plain-English overview of what Transactional Analysis does in therapy, followed by interactive guides to the PAC Model, the Drama and Winner Triangles, and Life Scripts, Drivers and Injunctions.',
  },
  {
    route: 'pac-model',
    breadcrumbLabel: 'The PAC Model',
    title: 'The PAC Model Explained (Parent, Adult, Child) | Talk With Liam',
    description:
      "A straightforward guide to Eric Berne's Parent-Adult-Child (PAC) ego states in Transactional Analysis, and how spotting these patterns eases everyday friction.",
    heading: 'How We Work: The PAC Model',
    summary:
      'Transactional Analysis psychoeducation guide by Liam Doran (UKCP Trainee Psychotherapeutic Counsellor) showing how Parent, Adult, and Child ego states operate internally and in relationships.',
  },
  {
    route: 'drama-triangle',
    breadcrumbLabel: 'The Drama Triangle',
    title: "The Drama Triangle & Winner's Triangle Explained | Talk With Liam",
    description:
      "Explore Karpman's Drama Triangle (Persecutor, Rescuer, Victim) and how shifting into Adult-to-Adult communication breaks repeating relationship cycles.",
    heading: 'The Drama Triangle',
    summary:
      'How we get stuck in repeating arguments and how to step off the loop: an interactive Transactional Analysis guide by Liam Doran.',
  },
  {
    route: 'life-scripts',
    breadcrumbLabel: 'Life Scripts & Drivers',
    title: 'Life Scripts, Drivers & Injunctions (TA) | Talk With Liam',
    description:
      "Understand how early life scripts, Kahler's 5 Drivers, and Goulding's 12 Injunctions shape adult habits and relationships with Adrienne Lee's Drowning Person.",
    heading: 'Life Scripts, Drivers & Injunctions',
    summary:
      "Interactive Transactional Analysis guide to Adrienne Lee's Drowning Person metaphor, the 5 Counter-Script Drivers, the 12 classic Goulding Injunctions, and Adult Permission.",
  },
  {
    route: 'stroke-economy',
    breadcrumbLabel: 'The Stroke Economy',
    title: 'The Stroke Economy Explained (Claude Steiner, TA) | Talk With Liam',
    description:
      "Plain-English interactive guide to Claude Steiner's Stroke Economy in Transactional Analysis: why compliments feel awkward, asking for support and Adult permission.",
    heading: 'The Stroke Economy',
    summary:
      "Interactive Transactional Analysis guide to Claude Steiner's five unspoken rules of the Stroke Economy and letting genuine warmth land.",
  },
  {
    route: 'ok-corral',
    breadcrumbLabel: 'The OK Corral',
    title: 'The OK Corral & Life Positions Explained (TA) | Talk With Liam',
    description:
      "Plain-English interactive guide to Franklin Ernst's OK Corral in Transactional Analysis: I'm OK, You're OK and the defensive stances we drift into under pressure.",
    heading: 'The OK Corral',
    summary:
      "Interactive Transactional Analysis guide to Franklin Ernst's four life positions and returning to an Adult-to-Adult baseline.",
  },
  {
    route: 'time-structuring',
    breadcrumbLabel: 'Time Structuring',
    title: 'Time Structuring Explained (Eric Berne, TA) | Talk With Liam',
    description:
      "Plain-English interactive guide to Eric Berne's six ways of structuring time in Transactional Analysis, from withdrawal and busyness to real intimacy.",
    heading: 'Time Structuring',
    summary:
      "Interactive Transactional Analysis guide to Eric Berne's six ways we fill time: Withdrawal, Rituals, Pastimes, Activities, Games and Intimacy.",
  },
  {
    route: 'counselling-willerby-hull',
    breadcrumbLabel: 'Willerby & Hull',
    title: 'Counselling in Willerby & Hull | In-Person Therapy (£30) | Talk With Liam',
    description:
      'Plain-spoken, relational counselling in Willerby (near Hull, HU10 7UA) for £30 per 50-minute session. Free initial chat, free parking nearby and no waiting lists.',
    heading: 'Counselling in Willerby and Hull',
    summary:
      'In-person Transactional Analysis psychotherapeutic counselling at 1b The Square, Willerby (HU10 7UA) for Hull, Cottingham, Hessle, Anlaby, Kirk Ella, Swanland and North Ferriby.',
  },
  {
    route: 'online-counselling-uk',
    breadcrumbLabel: 'Online UK',
    title: 'Affordable Online Counselling UK (£30) | Relational TA Therapy | Talk With Liam',
    description:
      'Affordable UK-wide online counselling via Google Meet for £30 per 50-minute session. Relational Transactional Analysis therapy with a free initial chat and no waiting lists.',
    heading: 'Affordable online counselling across the UK',
    summary:
      'UK-wide online video counselling via Google Meet for £30 per 50-minute session with concession slots available and no waiting list.',
  },
  {
    route: 'free-child',
    breadcrumbLabel: 'The Free Child',
    title: 'The Camera & The Free Child | Talk With Liam UK',
    description:
      "Transactional Analysis essay on Eric Berne's Free Child and Adapted Child ego states alongside 35mm street photography from Hull and East Yorkshire.",
    heading: 'The Camera and The Free Child',
    summary:
      'Transactional Analysis reflections on curiosity, spontaneity, and reclaiming the Free Child in everyday life.',
    ogImage: `${SITE_BASE_URL}/favicon1.jpeg`,
    ogImageAlt: 'The Camera and The Free Child - Talk With Liam',
  },
];

export const SLIDE_INDEX_TO_ROUTE = [
  'how-we-work',
  'approach',
  'areas-of-work',
  'fees',
  'contact',
  'faq',
] as const;

export function getSeoMetaForRoute(route: string): SeoRouteMeta {
  const normalized = route.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!normalized) return ROOT_SEO_META;
  return PUBLIC_ROUTE_PAGES.find((p) => p.route === normalized) || ROOT_SEO_META;
}
