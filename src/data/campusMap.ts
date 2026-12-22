/**
 * Campus plan for the MVIT World preview, redrawn from the game's own layout.
 * Game axes: +x is east, +z runs out through the Main Gate. The plan is turned so the gate is on the left.
 */
export const MAP_WIDTH = 256;
export const MAP_HEIGHT = 168;

type GamePoint = [x: number, z: number];

export const toMap = ([x, z]: GamePoint): { x: number; y: number } => ({ x: 62 - z, y: x + 42 });

export interface CampusPlace {
  id: string;
  label: string;
  title: string;
  detail: string;
  at: GamePoint;
  labelSide: 'above' | 'below';
}

export const CAMPUS_PLACES: CampusPlace[] = [
  {
    id: 'gate',
    label: 'Gate',
    title: 'Main Gate',
    detail: 'The slate gate portal. Every visit starts on the brick apron just outside it.',
    at: [0, 11.9],
    labelSide: 'below',
  },
  {
    id: 'park',
    label: 'Park',
    title: 'Central Park',
    detail: 'Statue plaza, paths and flower beds beside the gate road.',
    at: [6.6, 45],
    labelSide: 'below',
  },
  {
    id: 'tower',
    label: 'Glass Tower',
    title: 'Red Glass Tower',
    detail: 'Five glazed storeys at the front of the Main Block, just past the Buddha courtyard.',
    at: [0, -18.2],
    labelSide: 'above',
  },
  {
    id: 'apj',
    label: 'APJ Space',
    title: 'APJ Space',
    detail: 'A stepped brick terrace under black portal frames. The Pen Fight bench sits on its outer walk.',
    at: [33.8, -6.9],
    labelSide: 'below',
  },
  {
    id: 'canteen',
    label: 'Canteen',
    title: 'Small Canteen',
    detail: 'The hangout corner on the avenue, right beside the auditorium.',
    at: [2.4, -72.35],
    labelSide: 'above',
  },
  {
    id: 'auditorium',
    label: 'Auditorium',
    title: 'MVIT Auditorium',
    detail: 'The long finned hall across the avenue from the Main Block, with a walkable veranda.',
    at: [26.2, -76.4],
    labelSide: 'below',
  },
  {
    id: 'hostels',
    label: 'Hostels',
    title: 'Hostel Blocks',
    detail: 'Hostel blocks along the east road. They complete the skyline as backdrop.',
    at: [75, -59.4],
    labelSide: 'below',
  },
  {
    id: 'buses',
    label: 'Bus Yard',
    title: 'Bus Yard',
    detail: 'College buses parked in painted bays behind the auditorium.',
    at: [22, -124],
    labelSide: 'above',
  },
  {
    id: 'ground',
    label: 'Sports Ground',
    title: 'Sports Ground',
    detail: 'Home of Ground League: 4v4, 2v2 or 1v1, with bots filling any empty seats.',
    at: [102.8, -158.2],
    labelSide: 'above',
  },
];

/** Which places the constellation joins up */
export const CONSTELLATION_LINKS: [string, string][] = [
  ['park', 'gate'],
  ['gate', 'tower'],
  ['tower', 'apj'],
  ['tower', 'canteen'],
  ['apj', 'hostels'],
  ['canteen', 'auditorium'],
  ['auditorium', 'hostels'],
  ['auditorium', 'buses'],
  ['buses', 'ground'],
];

const rect = (x0: number, z0: number, x1: number, z1: number): GamePoint[] => [
  [x0, z0],
  [x1, z0],
  [x1, z1],
  [x0, z1],
];

const toPath = (points: GamePoint[], close: boolean): string =>
  points
    .map((point, idx) => {
      const { x, y } = toMap(point);
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ') + (close ? ' Z' : '');

const circle = ([x, z]: GamePoint, r: number): string => {
  const c = toMap([x, z]);
  return `M ${c.x - r} ${c.y} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z`;
};

const MAIN_BLOCK: GamePoint[] = [
  [-5.6, -15.2], [-26.6, 8.2], [-31.4, 5.6], [-34.6, 0.4], [-36.2, -5.4], [-35.5, -11.5],
  [-19, -27.5], [-29.5, -39.5], [-14.5, -52], [2.2, -37.2], [8.5, -35.5], [33, -35.5],
  [33, -47.8], [44.4, -47.8], [44.4, -29], [48.6, -29], [48.6, -13.2], [44, -8], [26, -14.5],
  [6.6, -17.4],
];

export const BUILDING_PATHS: string[] = [
  toPath(MAIN_BLOCK, true),
  toPath(rect(4.7, -83, 47.7, -69), true),
  toPath(rect(62.4, -72.4, 87.6, -46.4), true),
  toPath(rect(63.6, -37.4, 89, -11.6), true),
  toPath(rect(64.8, -3.6, 90.4, 19.4), true),
  toPath(rect(64, -138, 79, -92), true),
  toPath(rect(62, -172, 78, -146), true),
];

export const GROUND_PATHS: string[] = [
  circle([0, 0], 9.7),
  circle([0, -18.2], 4.3),
  circle([33.8, -6.9], 8.8),
  circle([6.6, 45], 10),
  toPath(rect(85.3, -183, 120.3, -133), true),
  toPath(rect(6, -146, 38, -108), true),
];

export const ROAD_PATHS: string[] = [
  toPath([[-33, 37], [-25.5, 34.2], [-17.5, 28], [-9.5, 21.4], [0, 18.4], [12, 17.2], [28, 16.9], [43, 17], [52, 19.4], [58.5, 26], [65, 37], [71.5, 50], [73, 60]], false),
  toPath([[53.2, 19.4], [53, 8], [53, -62], [52.6, -100], [51.6, -140], [51.4, -188]], false),
  toPath([[-31, -61.4], [53, -61.4]], false),
];
