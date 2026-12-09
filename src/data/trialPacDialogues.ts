export type EgoStateKey = 'P' | 'A' | 'C';

export type StickPosture =
  | 'critical-parent'
  | 'adapted-child'
  | 'withdrawn'
  | 'projected-guard'
  | 'distant'
  | 'adult-open'
  | 'warm-presence';

export type ScenarioId = 'defensiveness' | 'withdrawal' | 'projection' | 'disconnection';

export interface DialogueTurn {
  turnNumber: number;
  speaker: 'partner' | 'self';
  fromState: EgoStateKey;
  toState: EgoStateKey;
  speakerStateName: string;
  listenerTriggeredState: EgoStateKey;
  listenerStateName: string;
  partnerPosture: StickPosture;
  selfPosture: StickPosture;
  transactionType: 'crossed' | 'protective-loop' | 'adult-to-adult';
  transactionLabel: string;
  spokenLine: string;
  listenerInternalNote: string;
  taLens: string;
}

export interface RelationshipScenario {
  id: ScenarioId;
  index: string;
  shortLabel: string;
  title: string;
  hookQuote: string;
  plainSummary: string;
  stuckSummary: string;
  adultShiftSummary: string;
  stuckLoop: DialogueTurn[];
  adultShift: DialogueTurn[];
}

export interface DisconnectionLoopStage {
  index: string;
  stage: string;
  external: string;
  internalTa: string;
  adultShift: string;
}

export interface MenRelationshipExperience {
  id: ScenarioId;
  index: string;
  title: string;
  hookQuote: string;
  description: string;
}

export const TRIAL_PHILOSOPHY_INTRO = {
  kicker: 'PRIVATE TRIAL · PAC DIALOGUE LAB',
  title: 'When conversations turn into a minefield',
  subtitle:
    'Two PAC stick figures showing what happens inside everyday relationship strain, and how one person shifting into Adult breaks the loop.',
  paragraphs: [
    'Many men coming into therapy for relationship strain are not looking for abstract self-improvement. They come because their partner is unhappy, everyday talks feel like walking on eggshells, and their default survival strategies (going quiet, getting defensive, or fixing things with logic) are accidentally pushing the person they care about further away.',
    'In Transactional Analysis, defensiveness, withdrawal, projection, and slow disconnection map cleanly onto Crossed Transactions, Rackets, and the Parent-Child protective loop (often driven by the Be Strong script). Watching which ego state lights up makes the whole pattern easier to spot in real time.',
  ],
};

export const RELATIONSHIP_SCENARIOS: RelationshipScenario[] = [
  {
    id: 'defensiveness',
    index: '01',
    shortLabel: 'Defensiveness',
    title: 'Defensiveness',
    hookQuote: '"Why does every conversation turn into a court case?"',
    plainSummary:
      'When feedback from a partner instantly hits your inner Adapted Child (feeling attacked or never good enough) or Critical Parent (counter-attacking with logic), you end up defending your intentions instead of hearing their impact.',
    stuckSummary: 'A plain request lands like a courtroom accusation and triggers a Parent-Child clash.',
    adultShiftSummary: 'Hearing the feedback as information rather than a verdict on your worth.',
    stuckLoop: [
      {
        turnNumber: 1,
        speaker: 'partner',
        fromState: 'A',
        toState: 'A',
        speakerStateName: 'Adult (tired, asking directly)',
        listenerTriggeredState: 'C',
        listenerStateName: 'Adapted Child (feeling blamed)',
        partnerPosture: 'adult-open',
        selfPosture: 'adapted-child',
        transactionType: 'protective-loop',
        transactionLabel: 'Trigger lands in Adapted Child · A -> C',
        spokenLine:
          'I feel like I have been carrying most of the admin and school stuff this week. Could we look at splitting it differently?',
        listenerInternalNote: 'Here we go again. Nothing I do is ever enough.',
        taLens:
          'Partner speaks from Adult about a practical load, but the words drop straight into an old Adapted Child script that hears "you are failing."',
      },
      {
        turnNumber: 2,
        speaker: 'self',
        fromState: 'P',
        toState: 'C',
        speakerStateName: 'Critical Parent (courtroom defence)',
        listenerTriggeredState: 'C',
        listenerStateName: 'Adapted Child (unheard, frustrated)',
        partnerPosture: 'adapted-child',
        selfPosture: 'critical-parent',
        transactionType: 'crossed',
        transactionLabel: 'Crossed Transaction · P -> C',
        spokenLine:
          'That is completely unfair. I worked fifty hours, sorted the car, and cooked Tuesday and Thursday. You only notice what I miss.',
        listenerInternalNote: 'I just asked for help and now I am being put on trial.',
        taLens:
          'To escape feeling small in Adapted Child, you jump up into Critical Parent and argue the facts. The transaction crosses, so neither person feels heard.',
      },
      {
        turnNumber: 3,
        speaker: 'partner',
        fromState: 'P',
        toState: 'C',
        speakerStateName: 'Critical Parent (escalating back)',
        listenerTriggeredState: 'C',
        listenerStateName: 'Adapted Child (trapped, braced)',
        partnerPosture: 'critical-parent',
        selfPosture: 'adapted-child',
        transactionType: 'crossed',
        transactionLabel: 'Parent-Child Lock · P <-> C',
        spokenLine:
          'I cannot bring up anything without you keeping score. Forget it, I will just do it myself.',
        listenerInternalNote: 'Every conversation turns into a court case I cannot win.',
        taLens:
          'Both people are now locked in protective armour. The original practical request has disappeared underneath defending intentions.',
      },
    ],
    adultShift: [
      {
        turnNumber: 1,
        speaker: 'partner',
        fromState: 'A',
        toState: 'A',
        speakerStateName: 'Adult (asking directly)',
        listenerTriggeredState: 'A',
        listenerStateName: 'Adult (pausing before reacting)',
        partnerPosture: 'adult-open',
        selfPosture: 'adult-open',
        transactionType: 'adult-to-adult',
        transactionLabel: 'Adult-to-Adult · A -> A',
        spokenLine:
          'I feel like I have been carrying most of the admin and school stuff this week. Could we look at splitting it differently?',
        listenerInternalNote: 'Notice the urge to defend. Hear the words as information, not a verdict.',
        taLens:
          'You catch the quick sting of defensiveness, take a breath, and stay in Adult instead of building a legal case.',
      },
      {
        turnNumber: 2,
        speaker: 'self',
        fromState: 'A',
        toState: 'A',
        speakerStateName: 'Adult (grounded, curious)',
        listenerTriggeredState: 'A',
        listenerStateName: 'Adult (relieved, open)',
        partnerPosture: 'adult-open',
        selfPosture: 'adult-open',
        transactionType: 'adult-to-adult',
        transactionLabel: 'Parallel Adult Response · A -> A',
        spokenLine:
          'I did not realise how stretched this week felt for you. I want to hear what is heaviest and work out what I can take off your plate.',
        listenerInternalNote: 'He actually heard me. We are on the same side again.',
        taLens:
          'A calm Adult response stays parallel. You do not collapse into guilt or counter-attack; you meet the actual issue in the room.',
      },
      {
        turnNumber: 3,
        speaker: 'partner',
        fromState: 'A',
        toState: 'A',
        speakerStateName: 'Adult (collaborative, warm)',
        listenerTriggeredState: 'A',
        listenerStateName: 'Adult (steady, present)',
        partnerPosture: 'warm-presence',
        selfPosture: 'warm-presence',
        transactionType: 'adult-to-adult',
        transactionLabel: 'Loop Broken · A <-> A',
        spokenLine:
          'Thanks for hearing me. If you could take the Thursday calls and the forms, I would feel a lot less buried.',
        listenerInternalNote: 'No courtroom. Two adults sorting something real in two minutes.',
        taLens:
          'One person holding steady in Adult changes the entire temperature of the room without needing perfection from either side.',
      },
    ],
  },
  {
    id: 'withdrawal',
    index: '02',
    shortLabel: 'Withdrawal',
    title: 'Withdrawal & Shutting Down',
    hookQuote: '"I go quiet so I don\'t make it worse"',
    plainSummary:
      'Often driven by the Be Strong script: holding everything in, going blank during conflict, or walking out to cool down, while your partner experiences your silence as coldness or abandonment.',
    stuckSummary: 'Be Strong freeze meets anxious pursuit, turning quiet self-protection into a wall.',
    adultShiftSummary: 'Naming overwhelm plainly and promising when you will return.',
    stuckLoop: [
      {
        turnNumber: 1,
        speaker: 'partner',
        fromState: 'C',
        toState: 'P',
        speakerStateName: 'Child (hurt, seeking reassurance)',
        listenerTriggeredState: 'C',
        listenerStateName: 'Adapted Child (flooded, Be Strong)',
        partnerPosture: 'adapted-child',
        selfPosture: 'withdrawn',
        transactionType: 'protective-loop',
        transactionLabel: 'Emotional distress hits Be Strong · C -> C',
        spokenLine:
          'You have been distant all weekend and barely looked up from your phone. Are we actually okay?',
        listenerInternalNote: 'My chest is tight. If I say the wrong thing it will blow up. Stay quiet.',
        taLens:
          'Underneath frustration, your partner is reaching out for reassurance. Inside, the Be Strong script tells you to hold it all in and freeze.',
      },
      {
        turnNumber: 2,
        speaker: 'self',
        fromState: 'C',
        toState: 'A',
        speakerStateName: 'Adapted Child (shutting down)',
        listenerTriggeredState: 'P',
        listenerStateName: 'Critical Parent (escalating to break silence)',
        partnerPosture: 'critical-parent',
        selfPosture: 'withdrawn',
        transactionType: 'crossed',
        transactionLabel: 'Crossed Withdrawal · C -> A',
        spokenLine:
          'I am fine. Honestly, there is nothing to talk about. I am going to finish sorting the garage.',
        listenerInternalNote: 'He does not even care that I am upset. He is shutting me out completely.',
        taLens:
          'Walking away feels like keeping the peace to your nervous system, but to your partner the closed door lands as coldness and rejection.',
      },
      {
        turnNumber: 3,
        speaker: 'partner',
        fromState: 'P',
        toState: 'C',
        speakerStateName: 'Critical Parent (pushing louder)',
        listenerTriggeredState: 'C',
        listenerStateName: 'Adapted Child (retreating further)',
        partnerPosture: 'critical-parent',
        selfPosture: 'withdrawn',
        transactionType: 'crossed',
        transactionLabel: 'Pursuer-Withdrawer Loop · P -> C',
        spokenLine:
          'You always do this! You just disappear the second anything real comes up.',
        listenerInternalNote: 'See? Talking only makes it worse. Best to say nothing.',
        taLens:
          'The more you withdraw to stay safe, the louder your partner pushes to be felt, confirming your old belief that opening up is dangerous.',
      },
    ],
    adultShift: [
      {
        turnNumber: 1,
        speaker: 'partner',
        fromState: 'C',
        toState: 'A',
        speakerStateName: 'Child (worried, asking)',
        listenerTriggeredState: 'A',
        listenerStateName: 'Adult (noticing overwhelm)',
        partnerPosture: 'adapted-child',
        selfPosture: 'adult-open',
        transactionType: 'adult-to-adult',
        transactionLabel: 'Catching the freeze in Adult · C -> A',
        spokenLine:
          'You have been distant all weekend and barely looked up from your phone. Are we actually okay?',
        listenerInternalNote: 'I feel flooded, not cold. Name what is happening instead of disappearing.',
        taLens:
          'You notice your body wanting to shut down, but instead of vanishing behind Be Strong, your Adult puts words to the moment.',
      },
      {
        turnNumber: 2,
        speaker: 'self',
        fromState: 'A',
        toState: 'A',
        speakerStateName: 'Adult (honest boundary with return)',
        listenerTriggeredState: 'A',
        listenerStateName: 'Adult (reassured, steady)',
        partnerPosture: 'adult-open',
        selfPosture: 'adult-open',
        transactionType: 'adult-to-adult',
        transactionLabel: 'Adult Reassurance · A -> A',
        spokenLine:
          'We are okay, and I care about this. My head is genuinely flooded right now, so give me fifteen minutes to clear it and I will come straight back to talk properly.',
        listenerInternalNote: 'He is not abandoning me. He is coming back.',
        taLens:
          'Naming overwhelm and giving a clear return time turns a disappearing act into trustworthy Adult self-regulation.',
      },
      {
        turnNumber: 3,
        speaker: 'partner',
        fromState: 'A',
        toState: 'A',
        speakerStateName: 'Adult (calm, trusting)',
        listenerTriggeredState: 'A',
        listenerStateName: 'Adult (grounded, present)',
        partnerPosture: 'warm-presence',
        selfPosture: 'warm-presence',
        transactionType: 'adult-to-adult',
        transactionLabel: 'Trust Restored · A <-> A',
        spokenLine:
          'Okay, thank you for telling me instead of just going quiet. Take fifteen minutes and I will make us a brew.',
        listenerInternalNote: 'I did not have to hide or blow up. Saying it straight worked.',
        taLens:
          'Honest Adult presence gives both nervous systems room to settle so the real conversation can happen without walls.',
      },
    ],
  },
  {
    id: 'projection',
    index: '03',
    shortLabel: 'Projection',
    title: 'Projection',
    hookQuote: '"They\'re angry / disappointed with me"',
    plainSummary:
      'Guessing what your partner is thinking based on old history rather than checking reality in the Adult, so you react to the version of them in your head instead of the person in front of you.',
    stuckSummary: 'Reacting to an imagined verdict from the past instead of checking the real room.',
    adultShiftSummary: 'Testing the story in your head with one plain Adult question.',
    stuckLoop: [
      {
        turnNumber: 1,
        speaker: 'partner',
        fromState: 'A',
        toState: 'A',
        speakerStateName: 'Adult (quiet, tired from work)',
        listenerTriggeredState: 'C',
        listenerStateName: 'Adapted Child (mind-reading threat)',
        partnerPosture: 'distant',
        selfPosture: 'projected-guard',
        transactionType: 'protective-loop',
        transactionLabel: 'Neutral silence projected onto · A -> C',
        spokenLine:
          '(Sighs quietly while unpacking groceries) Long day. My head is throbbing.',
        listenerInternalNote: 'That sigh was about me. She is furious I got home late again.',
        taLens:
          'A tired sigh gets filled in by old childhood radar. Instead of seeing a tired partner, Adapted Child projects an angry Parent.',
      },
      {
        turnNumber: 2,
        speaker: 'self',
        fromState: 'P',
        toState: 'C',
        speakerStateName: 'Critical Parent (pre-emptive strike)',
        listenerTriggeredState: 'C',
        listenerStateName: 'Child (confused, blindsided)',
        partnerPosture: 'adapted-child',
        selfPosture: 'critical-parent',
        transactionType: 'crossed',
        transactionLabel: 'Crossed Projection · P -> C',
        spokenLine:
          'If you are going to be in a mood with me all night, just say what I have done wrong instead of sighing around the kitchen.',
        listenerInternalNote: 'Where on earth did that come from? I just have a headache.',
        taLens:
          'Reacting to the imagined attack in your head creates the exact conflict you were trying to brace against.',
      },
      {
        turnNumber: 3,
        speaker: 'partner',
        fromState: 'P',
        toState: 'C',
        speakerStateName: 'Critical Parent (snapping back)',
        listenerTriggeredState: 'C',
        listenerStateName: 'Adapted Child (confirmed fear)',
        partnerPosture: 'critical-parent',
        selfPosture: 'projected-guard',
        transactionType: 'crossed',
        transactionLabel: 'Self-Fulfilling Loop · P <-> C',
        spokenLine:
          'Not everything is about you! Now I actually am annoyed.',
        listenerInternalNote: 'Knew it. She really was angry with me.',
        taLens:
          'The racket closes its circle: the projected fear provokes real anger, which then feels like proof that your guess was right all along.',
      },
    ],
    adultShift: [
      {
        turnNumber: 1,
        speaker: 'partner',
        fromState: 'A',
        toState: 'A',
        speakerStateName: 'Adult (tired, quiet)',
        listenerTriggeredState: 'A',
        listenerStateName: 'Adult (separating story from fact)',
        partnerPosture: 'distant',
        selfPosture: 'adult-open',
        transactionType: 'adult-to-adult',
        transactionLabel: 'Reality Check in Adult · A -> A',
        spokenLine:
          '(Sighs quietly while unpacking groceries) Long day. My head is throbbing.',
        listenerInternalNote: 'My gut assumes she is mad at me. Check what is actually true first.',
        taLens:
          'You spot the mind-reading reflex in time and ask your Adult to check reality rather than react to an old script.',
      },
      {
        turnNumber: 2,
        speaker: 'self',
        fromState: 'A',
        toState: 'A',
        speakerStateName: 'Adult (plain reality check)',
        listenerTriggeredState: 'A',
        listenerStateName: 'Adult (seen, softened)',
        partnerPosture: 'adult-open',
        selfPosture: 'adult-open',
        transactionType: 'adult-to-adult',
        transactionLabel: 'Direct Adult Check · A -> A',
        spokenLine:
          'Sounds like work took it out of you. Just checking in, are you worn out from today, or is there anything between us?',
        listenerInternalNote: 'That was easy to answer. Good to feel checked in on.',
        taLens:
          'One straightforward Adult question clears away ten minutes of silent guessing without blame or accusation.',
      },
      {
        turnNumber: 3,
        speaker: 'partner',
        fromState: 'A',
        toState: 'A',
        speakerStateName: 'Adult (clear, appreciative)',
        listenerTriggeredState: 'A',
        listenerStateName: 'Adult (relaxed, grounded)',
        partnerPosture: 'warm-presence',
        selfPosture: 'warm-presence',
        transactionType: 'adult-to-adult',
        transactionLabel: 'Reality Confirmed · A <-> A',
        spokenLine:
          'Nothing between us at all, just three back-to-back meetings. Thanks for asking.',
        listenerInternalNote: 'Old radar was wrong. Asking plainly beat guessing every time.',
        taLens:
          'Checking reality in the Adult builds real trust and retrains the nervous system to relate to the person actually in the room.',
      },
    ],
  },
  {
    id: 'disconnection',
    index: '04',
    shortLabel: 'Disconnection',
    title: 'Slow Disconnection',
    hookQuote: '"Living like housemates"',
    plainSummary:
      'When tough conversations get avoided for months or years to keep the peace, both people retreat behind polite surface logistics, leaving them feeling lonely in the same room.',
    stuckSummary: 'Polite logistics keep the peace while both people stay behind closed walls.',
    adultShiftSummary: 'Small, honest, low-stakes presence that invites warmth back into the room.',
    stuckLoop: [
      {
        turnNumber: 1,
        speaker: 'partner',
        fromState: 'A',
        toState: 'A',
        speakerStateName: 'Adult (surface logistics only)',
        listenerTriggeredState: 'C',
        listenerStateName: 'Adapted Child (keeping the peace)',
        partnerPosture: 'distant',
        selfPosture: 'distant',
        transactionType: 'protective-loop',
        transactionLabel: 'Polite Distance · Surface Only',
        spokenLine:
          'Did the plumber text back about Friday? Also we need milk.',
        listenerInternalNote: 'Everything is polite, nothing is wrong, yet we barely feel close.',
        taLens:
          'Both people stick strictly to safe household admin because real feelings have started to feel risky or exhausting.',
      },
      {
        turnNumber: 2,
        speaker: 'self',
        fromState: 'C',
        toState: 'A',
        speakerStateName: 'Adapted Child (playing it safe)',
        listenerTriggeredState: 'C',
        listenerStateName: 'Child (quietly lonely)',
        partnerPosture: 'distant',
        selfPosture: 'distant',
        transactionType: 'protective-loop',
        transactionLabel: 'Zero Free Child Warmth · C -> A',
        spokenLine:
          'Yeah, he said ten o clock. I will grab milk on the way back. Right, I am going to catch up on emails.',
        listenerInternalNote: 'We are just managing a house together now.',
        taLens:
          'Avoiding friction keeps tonight calm on the surface, but quietly widens the gap until neither person reaches across it.',
      },
      {
        turnNumber: 3,
        speaker: 'partner',
        fromState: 'C',
        toState: 'C',
        speakerStateName: 'Adapted Child (resigned distance)',
        listenerTriggeredState: 'C',
        listenerStateName: 'Adapted Child (quietly isolated)',
        partnerPosture: 'distant',
        selfPosture: 'distant',
        transactionType: 'protective-loop',
        transactionLabel: 'Parallel Walls · Housemate Drift',
        spokenLine:
          'Okay. Night then.',
        listenerInternalNote: 'Same sofa, miles apart.',
        taLens:
          'With zero Free Child warmth and no Adult check-ins, both people protect themselves behind polite walls and feel lonely side by side.',
      },
    ],
    adultShift: [
      {
        turnNumber: 1,
        speaker: 'partner',
        fromState: 'A',
        toState: 'A',
        speakerStateName: 'Adult (usual logistics)',
        listenerTriggeredState: 'A',
        listenerStateName: 'Adult (noticing the drift)',
        partnerPosture: 'distant',
        selfPosture: 'adult-open',
        transactionType: 'adult-to-adult',
        transactionLabel: 'Noticing the drift · A -> A',
        spokenLine:
          'Did the plumber text back about Friday? Also we need milk.',
        listenerInternalNote: 'We have been on autopilot all month. Step out of logistics for two minutes.',
        taLens:
          'Reconnection rarely starts with a huge dramatic talk. It starts with one person noticing the housemate drift in Adult.',
      },
      {
        turnNumber: 2,
        speaker: 'self',
        fromState: 'A',
        toState: 'A',
        speakerStateName: 'Adult with warmth (low-stakes honesty)',
        listenerTriggeredState: 'A',
        listenerStateName: 'Adult (surprised, leaning in)',
        partnerPosture: 'adult-open',
        selfPosture: 'warm-presence',
        transactionType: 'adult-to-adult',
        transactionLabel: 'Honest Presence · A -> A',
        spokenLine:
          'Sorted for ten, and I will grab milk. Actually, before I disappear into emails, I have missed properly talking to you this week. Fancy sitting down for twenty minutes with no phones?',
        listenerInternalNote: 'He noticed too. I have been missing us as well.',
        taLens:
          'Plain, low-pressure Adult honesty lowers both walls at once and opens space for warmth to return naturally.',
      },
      {
        turnNumber: 3,
        speaker: 'partner',
        fromState: 'C',
        toState: 'C',
        speakerStateName: 'Adult & Free Child (warmth returning)',
        listenerTriggeredState: 'A',
        listenerStateName: 'Adult & Free Child (connected)',
        partnerPosture: 'warm-presence',
        selfPosture: 'warm-presence',
        transactionType: 'adult-to-adult',
        transactionLabel: 'Connection Reopened · A <-> A',
        spokenLine:
          'I would really like that. Honestly, it has felt a bit like passing ships lately.',
        listenerInternalNote: 'Honest presence beats polite distance every single time.',
        taLens:
          'Two adults talking plainly creates enough safety for genuine Free Child warmth and closeness to come back into the room.',
      },
    ],
  },
];

export const DISCONNECTION_LOOP_STAGES: DisconnectionLoopStage[] = [
  {
    index: '01',
    stage: 'The Trigger',
    external: 'Partner brings up something that is not working.',
    internalTa: 'Heard through Adapted Child ("I am failing / I am in trouble").',
    adultShift: 'Hearing the words as information, not a verdict on your worth.',
  },
  {
    index: '02',
    stage: 'Defensiveness & Projection',
    external: 'Arguing the facts, listing what you do get right, or assuming they are against you.',
    internalTa: 'Critical Parent vs. Child protective armour; projecting past criticism onto now.',
    adultShift: 'Pausing before reacting: "What am I actually defending against right now?"',
  },
  {
    index: '03',
    stage: 'Withdrawal',
    external: 'Going quiet, shutting down, or retreating into work or screens.',
    internalTa: 'Be Strong driver + nervous system freeze ("If I say nothing, I cannot get it wrong").',
    adultShift: 'Naming the overwhelm instead of disappearing: "I am flooded, give me 15 minutes and I will come back."',
  },
  {
    index: '04',
    stage: 'Disconnection',
    external: 'Polite distance; feeling like housemates rather than partners.',
    internalTa: 'Both people protecting themselves behind walls; zero Free Child warmth.',
    adultShift: 'Rebuilding honest, low-stakes presence: two adults talking plainly.',
  },
];

export const MEN_RELATIONSHIP_EXPERIENCES: MenRelationshipExperience[] = [
  {
    id: 'defensiveness',
    index: '01',
    title: 'Defensiveness',
    hookQuote: '"Why does every conversation turn into a court case?"',
    description:
      'When feedback from a partner instantly triggers your inner Adapted Child (feeling attacked or never good enough) or Critical Parent (counter-attacking with logic), you end up defending your intentions instead of hearing their impact.',
  },
  {
    id: 'withdrawal',
    index: '02',
    title: 'Withdrawal & Shutting Down',
    hookQuote: '"I go quiet so I don\'t make it worse"',
    description:
      'Often driven by the Be Strong script: holding everything in, going blank during conflict, or walking out of the room to cool down, while your partner experiences your silence as abandonment or coldness.',
  },
  {
    id: 'projection',
    index: '03',
    title: 'Projection',
    hookQuote: '"They\'re angry / disappointed with me"',
    description:
      'Guessing what your partner is thinking based on old history rather than checking reality in the Adult, reacting to the version of them in your head instead of the person standing in front of you.',
  },
  {
    id: 'disconnection',
    index: '04',
    title: 'Slow Disconnection',
    hookQuote: '"Living like housemates"',
    description:
      'When tough conversations get avoided for months or years to keep the peace, leaving both people feeling quietly lonely in the same room.',
  },
];
