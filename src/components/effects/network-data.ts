/*
 * The research network behind the Home banner, in the 1440 x 900 space of the
 * Figma frame. `delay` is when a node first swells, in seconds, within the 8 s loop.
 */
export const edges =
  'M966.5 28.5L844.5 2.5L674.5 25.5L754.5 95.5M806.5 522.5L726.5 412.5L719.5 208.5L754.5 95.5M754.5 95.5L844.5 2.5M754.5 95.5L966.5 28.5M719.5 208.5L796.5 320.5M796.5 320.5L726.5 412.5M796.5 320.5L1302.5 222.5M806.5 522.5L714.5 638.5M806.5 522.5L962.5 708.5M714.5 638.5L832.5 752.5M962.5 708.5L832.5 752.5H594.5L714.5 638.5M1302.5 222.5L1330.5 94.5L1209.5 32.5L1084.5 0.5L966.5 28.5M1209.5 32.5L1302.5 222.5M1250.5 702.5L1290.5 456.5L1356.5 352.5L1302.5 222.5M962.5 708.5L1116.5 742.5L1250.5 702.5L1348.5 592.5L1290.5 456.5M16.5 40.5L0.5 222.5L34.5 360.5';

export const nodes = [
  { x: 720, y: 135, colour: 'teal', delay: 0.16 },
  { x: 800, y: 205, colour: 'teal', delay: 0.61 },
  { x: 765, y: 318, colour: 'teal', delay: 1.06 },
  { x: 842, y: 430, colour: 'teal', delay: 1.51 },
  { x: 772, y: 522, colour: 'teal', delay: 1.96 },
  { x: 852, y: 632, colour: 'teal', delay: 2.41 },
  { x: 760, y: 748, colour: 'teal', delay: 2.86 },
  { x: 890, y: 112, colour: 'rose', delay: 2.26 },
  { x: 1012, y: 138, colour: 'rose', delay: 2.68 },
  { x: 1130, y: 110, colour: 'rose', delay: 3.1 },
  { x: 1255, y: 142, colour: 'rose', delay: 3.52 },
  { x: 1376, y: 204, colour: 'rose', delay: 3.94 },
  { x: 1348, y: 332, colour: 'rose', delay: 4.36 },
  { x: 1402, y: 462, colour: 'rose', delay: 4.78 },
  { x: 1336, y: 566, colour: 'rose', delay: 5.2 },
  { x: 1394, y: 702, colour: 'amber', delay: 6.86 },
  { x: 1296, y: 812, colour: 'amber', delay: 6.31 },
  { x: 1162, y: 852, colour: 'amber', delay: 5.76 },
  { x: 1008, y: 818, colour: 'amber', delay: 5.21 },
  { x: 878, y: 862, colour: 'amber', delay: 4.66 },
  { x: 62, y: 150, colour: 'violet', delay: 2.86 },
  { x: 46, y: 332, colour: 'violet', delay: 2.16 },
  { x: 80, y: 470, colour: 'violet', delay: 1.46 },
] as const;

/** The rings that spread from a node when a pulse arrives. */
export const ripples = [
  { x: 760, y: 748, colour: 'teal', delay: 0 },
  { x: 1336, y: 566, colour: 'rose', delay: 2.34 },
  { x: 1394, y: 702, colour: 'amber', delay: 4 },
  { x: 62, y: 150, colour: 'violet', delay: 0 },
] as const;
