export interface StrokeRuleItem {
  id: string;
  number: string;
  rule: string;
  everydayExample: string;
  whatItCosts: string;
  adultPermission: string;
}

export const STROKE_ECONOMY_RULES: StrokeRuleItem[] = [
  {
    id: 'dont-give',
    number: '01',
    rule: "Don't give strokes when you have them to give",
    everydayExample:
      'Noticing someone did a genuinely kind thing, or thinking how much you appreciate them, then biting your tongue so you don\'t seem soft or awkward.',
    whatItCosts:
      'Relationships slowly run dry when warmth goes unspoken. People are left guessing whether they matter to you.',
    adultPermission: 'I can offer honest appreciation when I genuinely feel it.',
  },
  {
    id: 'dont-ask',
    number: '02',
    rule: "Don't ask for strokes when you need them",
    everydayExample:
      'Having a brutal week and hoping someone will magically notice, because asking for a hug or a bit of reassurance feels needy.',
    whatItCosts:
      'You end up resentful that nobody read your mind, or running on empty while insisting you\'re fine.',
    adultPermission: 'Asking directly for warmth, support or feedback is healthy, not weak.',
  },
  {
    id: 'dont-accept',
    number: '03',
    rule: "Don't accept strokes if you want them",
    everydayExample:
      'Someone says "you handled that really well" and you immediately bat it away with "oh, it was nothing" or point out the one tiny mistake you made.',
    whatItCosts:
      'Good moments bounce straight off you. Even when appreciation is right in front of you, you stay starved of it.',
    adultPermission: 'I can pause, say thank you and actually let a kind word land.',
  },
  {
    id: 'dont-reject',
    number: '04',
    rule: "Don't reject strokes when you don't want them",
    everydayExample:
      'Swallowing a backhanded compliment, a patronising comment or unwanted flattery with a polite smile so you don\'t rock the boat.',
    whatItCosts:
      'You override your own gut feeling to keep someone else comfortable, which quietly erodes self-trust.',
    adultPermission: 'I am allowed to turn down comments or attention that feel off or insincere.',
  },
  {
    id: 'dont-give-self',
    number: '05',
    rule: "Don't give yourself strokes",
    everydayExample:
      'Finishing something hard and immediately moving the goalpost instead of letting yourself feel proud for five seconds.',
    whatItCosts:
      'You become completely dependent on outside approval to feel OK about yourself.',
    adultPermission: 'I can recognise my own effort and be on my own side without calling it arrogance.',
  },
];
