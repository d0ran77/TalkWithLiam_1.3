export type LifeScriptStance = 'script' | 'permission';
export type LifeScriptFocusZone = 'driver' | 'injunction';

export type DriverId =
  | 'be-perfect'
  | 'please-others'
  | 'be-strong'
  | 'try-hard'
  | 'hurry-up';

export type InjunctionId =
  | 'dont-exist'
  | 'dont-be-you'
  | 'dont-be-a-child'
  | 'dont-grow-up'
  | 'dont-make-it'
  | 'dont-act'
  | 'dont-be-important'
  | 'dont-belong'
  | 'dont-be-close'
  | 'dont-be-well'
  | 'dont-think'
  | 'dont-feel';

export interface DriverItem {
  id: DriverId;
  index: string;
  label: string;
  shortHint: string;
  internalRule: string;
  relationalCost: string;
  adultPermission: string;
  oftenMasksInjunctionIds: InjunctionId[];
}

export interface InjunctionItem {
  id: InjunctionId;
  index: string;
  label: string;
  subtitle: string;
  unspokenMessage: string;
  adultImpact: string;
  adultPermission: string;
  commonDriverIds: DriverId[];
}

export const LIFE_SCRIPTS_INTRO = {
  kickerAuthors: 'ADRIENNE LEE · KAHLER · GOULDING',
  title: 'Life Scripts, Drivers & Injunctions',
  subtitle: 'Why trying harder keeps us treading water, and how Adult Permission brings us back to solid ground',
  paragraphs: [
    'Created by Transactional Analyst Adrienne Lee, the Drowning Person diagram captures how we can stay trapped inside an old life script while working flat out just to survive. Beneath the surface sit Injunctions: early, mostly unspoken "Don\'t" messages that act like heavy weights pulling us down.',
    'Above the waterline sit Drivers: the five "Do" rules identified by Taibi Kahler and Hedges Capers. They look like good advice on the surface and can help us keep our head above water for a while, until exhaustion sets in and the underlying script takes hold again.',
  ],
  promptLine:
    'Start with the overview diagram below, then explore the five Drivers and twelve Injunctions one step at a time.',
} as const;

export const TA_DRIVERS: DriverItem[] = [
  {
    id: 'be-perfect',
    index: '01',
    label: 'Be Perfect',
    shortHint: 'No room for mistakes',
    internalRule: "If I don't make a mistake, I won't be criticised or rejected.",
    relationalCost:
      'Over-thinking every text, struggling to relax, or quietly judging partners who do things differently.',
    adultPermission:
      'I am allowed to be human, get things wrong, and still be worth loving.',
    oftenMasksInjunctionIds: ['dont-make-it', 'dont-be-you', 'dont-be-important'],
  },
  {
    id: 'please-others',
    index: '02',
    label: 'Please Others',
    shortHint: 'Everyone else first',
    internalRule: "Everyone else's comfort comes before mine.",
    relationalCost:
      'Losing track of what you actually want, building silent resentment, and feeling invisible.',
    adultPermission:
      "My needs matter just as much as theirs, and saying 'no' honestly builds real trust.",
    oftenMasksInjunctionIds: ['dont-be-important', 'dont-belong', 'dont-be-you'],
  },
  {
    id: 'be-strong',
    index: '03',
    label: 'Be Strong',
    shortHint: 'Carry it all alone',
    internalRule: 'Never show weakness, need help, or let them see you struggling.',
    relationalCost:
      'Emotional distance; partners feel locked out while you carry everything alone.',
    adultPermission:
      "Letting someone in doesn't make me weak; it makes real connection possible.",
    oftenMasksInjunctionIds: ['dont-feel', 'dont-be-close', 'dont-be-a-child'],
  },
  {
    id: 'try-hard',
    index: '04',
    label: 'Try Hard',
    shortHint: 'Struggle proves worth',
    internalRule: "Struggling proves I care; if it feels easy, it doesn't count.",
    relationalCost:
      'Over-complicating conversations, chasing unavailable people, or feeling chronically burned out.',
    adultPermission:
      "Things don't have to be an uphill battle to be worthwhile.",
    oftenMasksInjunctionIds: ['dont-make-it', 'dont-act', 'dont-think'],
  },
  {
    id: 'hurry-up',
    index: '05',
    label: 'Hurry Up',
    shortHint: 'Never slow down',
    internalRule:
      "Do everything fast; if you slow down, you'll have to feel what's actually going on.",
    relationalCost:
      'Interrupting, rushing emotional moments, and never feeling fully present with the person in front of you.',
    adultPermission:
      'I have enough time to slow down, breathe, and take things at my own pace.',
    oftenMasksInjunctionIds: ['dont-feel', 'dont-exist', 'dont-be-well'],
  },
];

export const TA_INJUNCTIONS: InjunctionItem[] = [
  {
    id: 'dont-exist',
    index: '01',
    label: "Don't exist",
    subtitle: 'Feeling like a burden',
    unspokenMessage:
      'Deep down, a quiet sense that taking up space is an imposition or that life would be easier for others if you were not here.',
    adultImpact:
      'Chronic self-erasure, staying small, neglecting your own safety, or feeling you have to justify your right to be in the room.',
    adultPermission:
      'I have a right to be here, to take up space, and to live a full life.',
    commonDriverIds: ['please-others', 'hurry-up', 'be-perfect'],
  },
  {
    id: 'dont-be-you',
    index: '02',
    label: "Don't be you",
    subtitle: 'Not who you really are',
    unspokenMessage:
      'An early message that who you naturally are (your temperament, gender, pace, or sensitivity) was not quite what was wanted.',
    adultImpact:
      'Shapeshifting to match whoever you are with, harsh self-comparison, and a nagging sense of being an imposter in your own skin.',
    adultPermission:
      'I am allowed to be exactly who I am, without performing a different version of myself.',
    commonDriverIds: ['please-others', 'be-perfect'],
  },
  {
    id: 'dont-be-a-child',
    index: '03',
    label: "Don't be a child",
    subtitle: 'Grow up too fast',
    unspokenMessage:
      'Having to be the sensible, quiet, or capable one early on, leaving little room for play, mess, or needing care.',
    adultImpact:
      'Feeling guilty when resting, struggling to let your guard down, and carrying responsibility for everyone else in the room.',
    adultPermission:
      'I am allowed to rest, play, be curious, and enjoy life without earning it first.',
    commonDriverIds: ['be-strong', 'be-perfect'],
  },
  {
    id: 'dont-grow-up',
    index: '04',
    label: "Don't grow up",
    subtitle: 'Stay dependent or small',
    unspokenMessage:
      'A subtle pull to stay reliant on others, as though stepping into full adult independence might break a bond or feel unsafe.',
    adultImpact:
      'Second-guessing big decisions, waiting for someone else to take the lead, or feeling uneasy owning your own authority.',
    adultPermission:
      'I can grow into my own strength and independence while still staying connected to people I love.',
    commonDriverIds: ['please-others', 'try-hard'],
  },
  {
    id: 'dont-make-it',
    index: '05',
    label: "Don't make it",
    subtitle: 'Holding back from success',
    unspokenMessage:
      'A learned belief that succeeding, finishing well, or outshining those around you will invite resentment, pressure, or isolation.',
    adultImpact:
      'Self-sabotaging near the finish line, downplaying real achievements, or working endlessly without ever letting something land.',
    adultPermission:
      'I am allowed to succeed, finish what I start, and enjoy the results of my own effort.',
    commonDriverIds: ['be-perfect', 'try-hard'],
  },
  {
    id: 'dont-act',
    index: '06',
    label: "Don't (act or decide)",
    subtitle: 'Hesitating to take steps',
    unspokenMessage:
      'An early atmosphere of fear or over-caution suggesting that taking initiative is risky and you are bound to get it wrong.',
    adultImpact:
      'Paralysis before starting, looping over choices for days, and feeling safer staying stuck than risking a wrong move.',
    adultPermission:
      'I am allowed to take steps, make choices, and learn as I go.',
    commonDriverIds: ['try-hard', 'be-perfect'],
  },
  {
    id: 'dont-be-important',
    index: '07',
    label: "Don't be important",
    subtitle: 'Stay in the background',
    unspokenMessage:
      'The unwritten rule not to make a fuss, not to ask for much, and to keep your own needs tucked out of sight.',
    adultImpact:
      'Apologising for speaking up, brushing off compliments, and shrinking whenever attention turns in your direction.',
    adultPermission:
      'My voice, my time, and my needs count just as much as anyone else\'s.',
    commonDriverIds: ['please-others', 'be-perfect'],
  },
  {
    id: 'dont-belong',
    index: '08',
    label: "Don't belong",
    subtitle: 'Always on the outside',
    unspokenMessage:
      'A lingering conviction that you are fundamentally different from the group and never truly part of the circle.',
    adultImpact:
      'Standing on the edge of friendships, pulling back before others can reject you, or feeling lonely even in a warm room.',
    adultPermission:
      'I can belong with people who genuinely meet me, without losing myself to fit in.',
    commonDriverIds: ['please-others', 'be-strong'],
  },
  {
    id: 'dont-be-close',
    index: '09',
    label: "Don't be close",
    subtitle: 'Keep people at arm\'s length',
    unspokenMessage:
      'An early lesson that intimacy leads to hurt, disappointment, or loss, so distance feels far safer than trust.',
    adultImpact:
      'Shutting down when relationships deepen, choosing emotionally unavailable partners, or staying self-contained under stress.',
    adultPermission:
      'It is safe to let trusted people close at a pace that feels steady and honest.',
    commonDriverIds: ['be-strong', 'hurry-up'],
  },
  {
    id: 'dont-be-well',
    index: '10',
    label: "Don't be well / sane",
    subtitle: 'Only noticed in crisis',
    unspokenMessage:
      'Growing up where care or attention mainly showed up during crisis, illness, or chaos rather than during calm everyday life.',
    adultImpact:
      'Running yourself into exhaustion before resting, feeling uneasy when things are calm, or doubting your own steadiness.',
    adultPermission:
      'I am allowed to be well, grounded, and cared for even when nothing is falling apart.',
    commonDriverIds: ['hurry-up', 'try-hard'],
  },
  {
    id: 'dont-think',
    index: '11',
    label: "Don't think",
    subtitle: 'Doubt your own judgement',
    unspokenMessage:
      'Being talked over, dismissed, or told how things were rather than being trusted to notice and make sense of reality.',
    adultImpact:
      'Going blank in tense moments, deferring automatically to louder voices, or second-guessing clear gut instincts.',
    adultPermission:
      'I can think clearly for myself, ask questions, and trust my own judgement.',
    commonDriverIds: ['try-hard', 'please-others'],
  },
  {
    id: 'dont-feel',
    index: '12',
    label: "Don't feel",
    subtitle: 'Push feelings underground',
    unspokenMessage:
      'A quiet ban on certain emotions (anger, sadness, fear, or even open joy) because they felt too much for the adults around you.',
    adultImpact:
      'Feeling numb or disconnected from your body, intellectualising pain, or being blindsided when bottled feelings spill over.',
    adultPermission:
      'My feelings are valid information; I can notice them safely without being swept away.',
    commonDriverIds: ['be-strong', 'hurry-up'],
  },
];

export const HOW_THEY_WORK_TOGETHER = [
  {
    index: '01',
    title: 'The coping dynamic',
    body: 'Injunctions act like heavy weights pulling you down, while Drivers act like strategies you use to stay afloat or earn "OK-ness" under stress. As long as you stay perfect, strong, or fast enough, you feel temporarily safe, yet the moment you tire, the old weight tugs again.',
  },
  {
    index: '02',
    title: 'Redecision and Adult Permission',
    body: 'Because injunctions and drivers were learned survival decisions rather than fixed personality traits, they can be updated. In Transactional Analysis therapy, we build quiet awareness, offer Adult Permission for what was once forbidden, and practise steadier choices in the present.',
  },
] as const;
