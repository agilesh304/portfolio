export interface WorldClip {
  id: string;
  label: string;
  caption: string;
  video: string;
  poster: string;
  thumb: string;
}

const worldClip = (id: string, label: string, caption: string): WorldClip => ({
  id,
  label,
  caption,
  video: `/assets/work/world-${id}.mp4`,
  poster: `/assets/work/world-${id}.webp`,
  thumb: `/assets/work/world-${id}-thumb.webp`,
});

/** Short silent recordings of the real game */
export const WORLD_CLIPS: WorldClip[] = [
  worldClip('daynight', 'Day to night', 'The Main Block as the lights come on.'),
  worldClip('gate', 'Main gate', 'Every visit starts outside the college gate.'),
  worldClip('canteen', 'Canteen', 'The hangout corner, with a campus dog for company.'),
  worldClip('bench', 'Pen Fight', 'Flick the other pen off the bench. First to two wins.'),
  worldClip('league', 'Ground League', 'The arena for 4v4, 2v2 and 1v1 matches.'),
];

export interface Shot {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export const MVIT_CODE_SHOT: Shot = {
  src: '/assets/work/code-1280.webp',
  width: 1280,
  height: 800,
  alt: 'MVIT CODE home page. The headline reads “Solve problems. Build a bot.” above a row of robots that gain parts at each milestone.',
};

export const NFC_SHOT: Shot = {
  src: '/assets/work/nfc-960.webp',
  width: 960,
  height: 600,
  alt: 'The kitchen display with three table orders, beside the menu on a customer’s phone.',
};

export const NEET_SHOT: Shot = {
  src: '/assets/work/neet-960.webp',
  width: 960,
  height: 600,
  alt: 'Three NEET Pace screens on phones: the chapter plan, today’s tasks and the progress page.',
};

export const UPI_SHOT: Shot = {
  src: '/assets/work/upi-960.webp',
  width: 960,
  height: 600,
  alt: 'UPI Intelligence demo. Sample bank messages on the left, one sorted into Food & Dining on the right.',
};
