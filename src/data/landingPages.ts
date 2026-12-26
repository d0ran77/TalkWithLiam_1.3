export interface LandingSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LandingPageContent {
  route: 'counselling-willerby-hull' | 'online-counselling-uk';
  kicker: string;
  headline: string;
  intro: string[];
  quickFacts: { label: string; value: string }[];
  sections: LandingSection[];
  closingHeading: string;
  closingText: string;
}

export const WILLERBY_HULL_CONTENT: LandingPageContent = {
  route: 'counselling-willerby-hull',
  kicker: 'IN-PERSON COUNSELLING · WILLERBY & HULL',
  headline: 'Counselling in Willerby and Hull',
  intro: [
    "If you're looking for a counsellor near Hull and the thought of sitting across from someone with a clipboard makes your stomach drop, you're in the right place.",
    "I see clients face to face at The Willerby Practice, 1b The Square in Willerby (HU10 7UA). Sessions are £30 for 50 minutes, with a free initial chat first and no waiting list.",
  ],
  quickFacts: [
    { label: 'Location', value: '1b The Square, Willerby, Hull (HU10 7UA)' },
    { label: 'Fee', value: '£30 per 50-minute session (concessions available)' },
    { label: 'First step', value: 'Free informal intro chat, zero obligation' },
    { label: 'Hours', value: 'Monday to Thursday, 8:00am to 8:00pm' },
  ],
  sections: [
    {
      heading: 'Two adults in a room',
      paragraphs: [
        "I work as a relational Transactional Analysis (TA) psychotherapeutic counsellor and UKCP trainee. Put plainly, I sit down with you as another human being rather than an expert looking down from a pedestal.",
        "Instead of handing out generic worksheets or rushing to stick a label on you, we slow things down and look at what's actually happening. Most of the habits that wear us out as adults made complete sense once. They were ways of getting through what happened earlier in life. Together we unpick those old survival patterns and notice how they still show up in your body, your head and your relationships.",
      ],
    },
    {
      heading: 'What people usually bring',
      paragraphs: [
        "You don't need a tidy summary of your symptoms before you walk through the door. Half the time people start by saying they just feel worn out, on edge or stuck, and they can't quite put their finger on why.",
      ],
      bullets: [
        'Anxiety, panic and a nervous system that never seems to switch off',
        'Burnout from keeping every plate spinning and feeling like you can never drop the ball',
        'Repeating arguments, walking on eggshells or shutting down in close relationships',
        'Low mood, heaviness, grief or a big life change that has knocked the wind out of you',
        'A harsh inner critic, shame or feeling like you never quite fit in',
      ],
    },
    {
      heading: 'Getting to The Willerby Practice',
      paragraphs: [
        "The consulting room is quiet, private and right on The Square in Willerby (HU10 7UA), on the second floor via stairs. It's an easy ten to fifteen minute drive from West Hull, Cottingham, Hessle, Anlaby, Kirk Ella, Swanland and North Ferriby.",
        "There is free parking around The Square and on nearby side streets, and East Yorkshire buses run regularly along Kingston Road and Beverley Road if you're coming from Hull city centre or surrounding villages. If you'd rather not drive or stairs are tricky, I also work online on Google Meet.",
      ],
    },
    {
      heading: 'Fees, confidentiality and starting out',
      paragraphs: [
        "Sessions are £30 for 50 minutes, paid by bank transfer. I also hold concession slots for students, counselling trainees and people on low or unwaged incomes. Everything we talk about stays strictly confidential under the UKCP Ethical Framework and doesn't go on your NHS medical record.",
        "Before you commit to anything, we can have a free, relaxed intro chat. You can tell me a bit about what's going on, ask whatever questions you have and see if talking to me feels comfortable.",
      ],
    },
  ],
  closingHeading: 'Want to see if we fit?',
  closingText:
    "Send a quick message on WhatsApp, text or email, or use the contact form to arrange a free introductory chat. No pressure and no sales pitch.",
};

export const ONLINE_UK_CONTENT: LandingPageContent = {
  route: 'online-counselling-uk',
  kicker: 'UK-WIDE ONLINE COUNSELLING · £30 PER SESSION',
  headline: 'Affordable online counselling across the UK',
  intro: [
    "Good therapy shouldn't only be open to people who can afford £70 or £90 every week, and sitting on a long waiting list for a brief block of worksheets leaves plenty of people feeling brushed off.",
    "I offer 50-minute online psychotherapeutic counselling sessions across the UK via Google Meet for £30 a session, with concession slots available and a free introductory chat before you commit.",
  ],
  quickFacts: [
    { label: 'Format', value: 'Online video via Google Meet (UK-wide)' },
    { label: 'Fee', value: '£30 per 50-minute session (concessions available)' },
    { label: 'Waiting list', value: 'None, direct self-referral, no GP needed' },
    { label: 'Hours', value: 'Monday to Thursday, 8:00am to 8:00pm UK time' },
  ],
  sections: [
    {
      heading: 'Why online sessions work properly',
      paragraphs: [
        "Online therapy gives you the exact same weekly 50-minute space and the same clinical confidentiality as meeting in person, without the commute or sitting in a waiting room.",
        "People join from wherever feels private to them: a quiet bedroom, a home office, or even a parked car on a lunch break. All you need is a phone or laptop and somewhere you won't be overheard.",
      ],
    },
    {
      heading: 'Plain-spoken Transactional Analysis',
      paragraphs: [
        "I train and practise in relational Transactional Analysis (TA) as a UKCP trainee member. That means we work Adult-to-Adult. I won't hide behind clinical jargon or tell you to just think positively.",
        "A lot of people I work with already understand logically why they struggle, yet their chest still tightens, their mind still races or they still find themselves pulled into the same arguments. We look at those deeper scripts, internal drivers and body responses together so change actually lands in day-to-day life.",
      ],
    },
    {
      heading: 'Who I work with',
      paragraphs: [
        "I work one to one with adults across England, Scotland, Wales and Northern Ireland. People often get in touch when they're tired of holding everything together on their own or when previous short-term therapy felt too tick-box.",
      ],
      bullets: [
        'Working-class grounded, straight-talking therapy without pretension',
        'Support for anxiety, panic, workplace burnout and exhaustion',
        'Unpicking repeating relationship loops, people-pleasing and boundaries',
        'Working through low mood, grief, family history or feeling stuck',
      ],
    },
    {
      heading: 'Transparent fees and privacy',
      paragraphs: [
        "Every 50-minute online session is £30, with concession slots held for students, trainees and anyone on a low income. You don't need a GP referral or a diagnosis, and your sessions stay completely separate from your NHS medical record. I'm registered with the ICO and work under regular UKCP-accredited clinical supervision.",
      ],
    },
  ],
  closingHeading: 'Start with a free intro chat',
  closingText:
    "If you want to get a feel for how I work before spending a penny, drop me a message on WhatsApp, text or email to arrange a free introductory video call.",
};
