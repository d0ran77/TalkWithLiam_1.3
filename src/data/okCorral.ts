export type OkCorralId = 'ok-ok' | 'not-ok-ok' | 'ok-not-ok' | 'not-ok-not-ok';

export interface OkCorralPosition {
  id: OkCorralId;
  title: string;
  shortLabel: string;
  ernstAction: string;
  tone: 'healthy' | 'defensive';
  innerVoice: string;
  inTheBody: string;
  everydayPattern: string;
  adultShift: string;
}

export const OK_CORRAL_POSITIONS: OkCorralPosition[] = [
  {
    id: 'ok-ok',
    title: "I'm OK, You're OK",
    shortLabel: 'Get On With',
    ernstAction: 'Healthy Adult stance',
    tone: 'healthy',
    innerVoice: '"We both have equal worth here. We can disagree and still treat each other fairly."',
    inTheBody: 'Steady breathing, shoulders dropped, able to listen without bracing',
    everydayPattern:
      'Asking directly for what you need, hearing a no without collapsing, and holding boundaries without snapping.',
    adultShift:
      'This isn\'t about feeling cheerful all the time. It\'s a quiet baseline of mutual respect that you can keep returning to.',
  },
  {
    id: 'not-ok-ok',
    title: "I'm Not OK, You're OK",
    shortLabel: 'Get Away From',
    ernstAction: 'One-down stance',
    tone: 'defensive',
    innerVoice: '"Everyone else seems to have it together. I\'m the problem here."',
    inTheBody: 'Stomach tight, shrinking back, apologising before you\'ve even done anything wrong',
    everydayPattern:
      'Over-apologising, people-pleasing, staying quiet in meetings or walking away from conflict because you assume you\'ll lose.',
    adultShift:
      'Notice the moment you put someone else on a pedestal. Ask yourself: what facts am I discounting about my own worth right now?',
  },
  {
    id: 'ok-not-ok',
    title: "I'm OK, You're Not OK",
    shortLabel: 'Get Rid Of',
    ernstAction: 'One-up stance',
    tone: 'defensive',
    innerVoice: '"People always let you down. If I don\'t take control, nothing gets done properly."',
    inTheBody: 'Jaw clenched, chest forward, scanning for mistakes or betrayal',
    everydayPattern:
      'Snapping, lecturing, cutting people off early or keeping everyone at arm\'s length so nobody can disappoint you.',
    adultShift:
      'Often a coat of armour over an older hurt. Softening the armour starts with noticing what you\'re actually worried will happen if you step down.',
  },
  {
    id: 'not-ok-not-ok',
    title: "I'm Not OK, You're Not OK",
    shortLabel: 'Get Nowhere With',
    ernstAction: 'Hopeless / shut-down stance',
    tone: 'defensive',
    innerVoice: '"What\'s the point? Nothing changes and nobody can really help anyway."',
    inTheBody: 'Heavy limbs, flat energy, staring at the wall, wanting to pull the duvet up',
    everydayPattern:
      'Withdrawing completely, giving up on conversations before they start, feeling numb or stuck in a dead end.',
    adultShift:
      'When everything feels grey, don\'t aim for a giant leap. One tiny grounded step with one safe person is enough to crack the freeze.',
  },
];
