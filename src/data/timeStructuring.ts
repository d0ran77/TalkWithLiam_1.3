export interface TimeStructuringMode {
  id: string;
  step: string;
  title: string;
  riskLevel: number; // 1 to 6
  strokeIntensity: string;
  everydayExample: string;
  whatItGives: string;
  theCatch: string;
}

export const TIME_STRUCTURING_MODES: TimeStructuringMode[] = [
  {
    id: 'withdrawal',
    step: '01',
    title: 'Withdrawal',
    riskLevel: 1,
    strokeIntensity: 'Very low risk · Quiet reset',
    everydayExample:
      'Sitting quietly on your own with a brew, going for a solo walk or zoning out after a loud day.',
    whatItGives:
      'Genuinely necessary breathing room to let your nervous system settle and gather your thoughts.',
    theCatch:
      'Too much withdrawal turns into isolation. You stay safe from rejection, yet completely starved of connection.',
  },
  {
    id: 'rituals',
    step: '02',
    title: 'Rituals',
    riskLevel: 2,
    strokeIntensity: 'Low risk · Predictable warmth',
    everydayExample:
      '"Morning, you alright?" "Yeah, not bad, you?" — safe, familiar exchanges where everyone knows their lines.',
    whatItGives:
      'A gentle acknowledgement that you exist and are welcome in the room without having to open up.',
    theCatch:
      'If every relationship stays stuck at polite small talk, nobody ever gets to know the real you.',
  },
  {
    id: 'pastimes',
    step: '03',
    title: 'Pastimes',
    riskLevel: 3,
    strokeIntensity: 'Gentle risk · Testing the water',
    everydayExample:
      'Chatting about the weather, football, TV or moaning about traffic with colleagues or neighbours.',
    whatItGives:
      'Easy, low-stakes company and a way to check whether someone feels safe enough to get closer to.',
    theCatch:
      'You can talk for two hours and walk away realising you never actually said how you were doing.',
  },
  {
    id: 'activities',
    step: '04',
    title: 'Activities',
    riskLevel: 4,
    strokeIntensity: 'Moderate · Focused on tasks',
    everydayExample:
      'Working, sorting the kids\' tea, DIY, organising the house or ticking off a to-do list.',
    whatItGives:
      'Purpose, structure and a sense of getting things done alongside other people.',
    theCatch:
      'Many burnt-out adults live almost entirely here. Being flat-out busy keeps big feelings at bay, while leaving you quietly lonely.',
  },
  {
    id: 'games',
    step: '05',
    title: 'Games',
    riskLevel: 5,
    strokeIntensity: 'High emotional heat · Predictable sting',
    everydayExample:
      'Repeating rows, silent treatment or Drama Triangle loops where both people end up feeling hurt or annoyed in the exact same way.',
    whatItGives:
      'Intense contact when genuine closeness feels too scary. In TA, a painful stroke still feels less frightening than being ignored.',
    theCatch:
      'Leaves everyone drained and reinforces old beliefs like "nobody ever listens to me."',
  },
  {
    id: 'intimacy',
    step: '06',
    title: 'Intimacy',
    riskLevel: 6,
    strokeIntensity: 'Highest honesty · Real connection',
    everydayExample:
      'Sitting with someone you trust and saying plainly what you feel, without armour, hidden hooks or performing.',
    whatItGives:
      'Deep, nourishing human contact. You feel genuinely seen and met as yourself.',
    theCatch:
      'It carries real vulnerability because there is no script to hide behind. Therapy is often the practice room where it starts to feel safe again.',
  },
];
