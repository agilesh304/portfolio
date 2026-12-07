export interface SketchPiece {
  id: string;
  indexLabel: string;
  title: string;
  medium: string;
  caption: string;
  src: string;
  alt: string;
  isPortrait?: boolean;
  rotate?: -90;
  featured?: boolean;
  cardImageClass?: string;
}

export const SKETCH_PIECES: SketchPiece[] = [
  {
    id: 'kalam-desk',
    indexLabel: '01',
    title: 'Dr. A.P.J. Abdul Kalam',
    medium: 'Graphite on Grid Paper',
    caption:
      'Desk flat-lay study paired with a handwritten Tamil verse — “Even if what you dream is the sky, your effort brings it to you.”',
    src: '/assets/sketch-kalam-desk.webp',
    alt: 'Graphite portrait of Dr. A.P.J. Abdul Kalam on grid paper surrounded by drawing pencils, ruler, and glasses',
    isPortrait: true,
    featured: true,
  },
  {
    id: 'radha-krishna',
    indexLabel: '02',
    title: 'Radha & Krishna',
    medium: 'Graphite on Grid Paper',
    caption: 'Proportion-grid graphite study exploring soft tonal shading and halo geometry.',
    src: '/assets/sketch-radha-krishna.webp',
    alt: 'Graphite drawing of Radha and Krishna on proportion grid paper',
    isPortrait: true,
  },
  {
    id: 'rajini',
    indexLabel: '03',
    title: 'Superstar Rajinikanth',
    medium: 'Graphite Portrait · Sep 2021',
    caption: 'Early graphite character portrait built around quiet posture and expressive line weight.',
    src: '/assets/sketch-rajini.webp',
    alt: 'Graphite portrait sketch of Superstar Rajinikanth from September 2021',
    isPortrait: true,
  },
  {
    id: 'starboy-ink',
    indexLabel: '04',
    title: 'Starboy',
    medium: 'Blue Ballpoint Cross-Hatching',
    caption: 'Portrait and emblem textured entirely with layered blue ballpoint pen strokes on grid paper.',
    src: '/assets/sketch-starboy-ink.webp',
    alt: 'Blue ballpoint pen cross-hatched Starboy portrait on grid paper',
    isPortrait: true,
    cardImageClass: 'scale-[1.07] object-top',
  },
  {
    id: 'peacock',
    indexLabel: '05',
    title: 'Peacock',
    medium: 'Color & Brush Study',
    caption: 'Ornamental feather geometry and color balance study.',
    src: '/assets/sketch-peacock.webp',
    alt: 'Color and brush study painting of a peacock framed by golden vines',
    isPortrait: false,
  },
  {
    id: 'spider-man',
    indexLabel: '06',
    title: 'Spider-Man',
    medium: 'Graphite on Grid Paper',
    caption: 'Andrew Garfield portrait study balancing web-suit perspective lines and graphite shading.',
    src: '/assets/sketch-portrait-6.webp',
    alt: 'Graphite drawing of Andrew Garfield as Spider-Man on grid paper',
    isPortrait: true,
    rotate: -90,
    cardImageClass: 'scale-[1.14] object-center',
  },
];
