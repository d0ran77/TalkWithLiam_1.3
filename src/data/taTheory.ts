export type TaTheoryGuideId =
  | 'pac-model'
  | 'drama-triangle'
  | 'life-scripts'
  | 'stroke-economy'
  | 'ok-corral'
  | 'time-structuring';

export type TaTheoryGlyphId = 'pac' | 'triangle' | 'waves' | 'strokes' | 'grid' | 'clock';

export interface TaCoreBelief {
  index: string;
  title: string;
  description: string;
}

export interface TaTheoryGuide {
  id: TaTheoryGuideId;
  indexLabel: string;
  href: string;
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  glyph: TaTheoryGlyphId;
  chooserPrompt: string;
}

export const TA_THEORY_INTRO = {
  kicker: 'TRANSACTIONAL ANALYSIS',
  headline: 'A plain-English map for how we relate.',
  lede:
    'Transactional Analysis (TA) is a straightforward, practical way of understanding how we communicate, why familiar patterns keep repeating, and where real choice sits in the present.',
  paragraphs: [
    'Developed by psychiatrist Eric Berne, TA was built from the start to be shared openly between therapist and client rather than kept behind clinical jargon. Instead of analysing you from a distance, we look at the map together on level ground.',
    'In therapy, TA gives us an everyday language for noticing what is happening inside you and between people, so old survival habits become visible and easier to update.',
  ],
} as const;

export const TA_CORE_BELIEFS: TaCoreBelief[] = [
  {
    index: '01',
    title: "I'm OK, You're OK",
    description:
      'We meet as equals with equal worth. There are no pedestals in the room, and no rushing in to rescue, fix, or talk down to you.',
  },
  {
    index: '02',
    title: 'Everyone can think',
    description:
      'You are the expert on your own life. Therapy supports your own capacity to weigh up what is happening and decide what fits.',
  },
  {
    index: '03',
    title: 'Old patterns can be updated',
    description:
      'Many reactions that cause friction today started as smart ways to stay safe years ago. Once you can see them clearly, you can choose differently.',
  },
];

export const TA_THEORY_GUIDES: TaTheoryGuide[] = [
  {
    id: 'pac-model',
    indexLabel: '01',
    href: '/pac-model',
    kicker: 'Ego States & Everyday Modes',
    title: 'The PAC Model',
    subtitle: 'Parent, Adult & Child + Functional Model',
    description:
      'See how we shift between absorbed rules, steady present-day thinking, and raw emotional reactions, both inside our own head and in conversation.',
    ctaLabel: 'Explore The PAC Model',
    glyph: 'pac',
    chooserPrompt: 'Harsh inner critic, or feeling suddenly small?',
  },
  {
    id: 'drama-triangle',
    indexLabel: '02',
    href: '/drama-triangle',
    kicker: 'Conflict Loops & Boundaries',
    title: "The Drama & Winner's Triangle",
    subtitle: 'Persecutor, Rescuer & Victim to Assertive, Caring & Vulnerable',
    description:
      'Notice how tension pulls us into familiar roles that leave everyone drained, and how small, honest shifts help you step off the loop cleanly.',
    ctaLabel: 'Explore The Drama Triangle',
    glyph: 'triangle',
    chooserPrompt: 'Caught in the same repeating arguments?',
  },
  {
    id: 'life-scripts',
    indexLabel: '03',
    href: '/life-scripts',
    kicker: 'The Drowning Person Metaphor',
    title: 'Life Scripts, Drivers & Injunctions',
    subtitle: "Kahler's 5 Drivers, Goulding's 12 Injunctions & Adult Permission",
    description:
      'Explore Adrienne Lee\'s tug-of-war between unspoken "Don\'t" weights below the surface, exhausting "Do" rules keeping us afloat, and the Adult Permission that softens them.',
    ctaLabel: 'Explore Life Scripts & Drivers',
    glyph: 'waves',
    chooserPrompt: 'Running on empty to keep everyone happy?',
  },
  {
    id: 'stroke-economy',
    indexLabel: '04',
    href: '/stroke-economy',
    kicker: 'Recognition, Warmth & Self-Worth',
    title: 'The Stroke Economy',
    subtitle: "Claude Steiner's 5 Unspoken Rules & Adult Permission",
    description:
      'Look at why genuine compliments can feel uncomfortable, why asking for support feels hard, and how to stop rationing warmth.',
    ctaLabel: 'Explore The Stroke Economy',
    glyph: 'strokes',
    chooserPrompt: 'Compliments feel awkward, or you minimise your needs?',
  },
  {
    id: 'ok-corral',
    indexLabel: '05',
    href: '/ok-corral',
    kicker: 'Life Positions & Self-Worth',
    title: 'The OK Corral',
    subtitle: "Franklin Ernst's 4 Life Positions",
    description:
      'Explore the four stances we drift into under pressure: shrinking one-down, armouring up one-up, shutting down or staying level.',
    ctaLabel: 'Explore The OK Corral',
    glyph: 'grid',
    chooserPrompt: 'Feeling one-down or guarded around other people?',
  },
  {
    id: 'time-structuring',
    indexLabel: '06',
    href: '/time-structuring',
    kicker: 'Busyness, Distance & Closeness',
    title: 'Time Structuring',
    subtitle: "Eric Berne's 6 Ways We Fill Time",
    description:
      'See why you can be flat-out busy all week and still feel quietly lonely, moving from withdrawal and small talk to genuine intimacy.',
    ctaLabel: 'Explore Time Structuring',
    glyph: 'clock',
    chooserPrompt: 'Flat-out busy all week, yet still feeling lonely?',
  },
];
