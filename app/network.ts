type Point = [number, number, number];

// Partition both clouds in the same order to keep travel local during the morph.
function pair(brain: Point[], logo: Point[]) {
  const targets: Point[] = [];
  function split(indices: number[], destinations: Point[], axis: number) {
    if (indices.length <= 12) {
      indices.sort((a, b) => brain[a][2] - brain[b][2]);
      destinations.sort((a, b) => a[2] - b[2]);
      indices.forEach((index, i) => {
        targets[index] = destinations[i];
      });
      return;
    }
    indices.sort((a, b) => brain[a][axis] - brain[b][axis]);
    destinations.sort((a, b) => a[axis] - b[axis]);
    const mid = indices.length >> 1;
    split(indices.slice(0, mid), destinations.slice(0, mid), 1 - axis);
    split(indices.slice(mid), destinations.slice(mid), 1 - axis);
  }
  split(
    brain.map((_, i) => i),
    logo,
    0,
  );
  return targets.flat();
}

// Quads in the header SVG's 44 by 32 coordinate system.
// Each row gives left/right extents at the top and bottom, then the y range.
const strokes = [
  [1, 7, 1, 7, 2, 30],
  [7, 7, 19, 19, 2, 19],
  [19, 25, 19, 25, 2, 30],
  [25, 43, 25, 39, 2, 8],
  [28, 39, 28, 35, 13, 19],
];
const outline = [
  [
    [1, 30],
    [1, 2],
    [7, 2],
    [19, 19],
    [19, 2],
    [43, 2],
    [39, 8],
    [25, 8],
    [25, 30],
    [19, 30],
    [7, 13],
    [7, 30],
    [1, 30],
  ],
  [
    [28, 13],
    [39, 13],
    [35, 19],
    [28, 19],
    [28, 13],
  ],
];
function monogram(n: number, rand: () => number) {
  const logo: Point[] = [];
  function add(x: number, y: number, z: number) {
    logo.push([(x - 22) * 0.089, (16 - y) * 0.089, z]);
  }
  for (const path of outline) {
    for (let j = 1; j < path.length; j++) {
      const [x, y] = path[j - 1],
        dx = path[j][0] - x,
        dy = path[j][1] - y;
      const steps = Math.ceil((Math.hypot(dx, dy) * n) / 1450);
      for (let i = 0; i < steps; i++)
        add(x + (dx * i) / steps, y + (dy * i) / steps, 0.12);
    }
  }
  while (logo.length < n) {
    const p = rand() * 620;
    const index = p < 168 ? 0 : p < 300 ? 1 : p < 468 ? 2 : p < 564 ? 3 : 4;
    const [a, b, c, d, top, bottom] = strokes[index];
    const u = rand(),
      v = rand();
    const left = a + (c - a) * v,
      right = b + (d - b) * v;
    // The diagonal runs from (7,2) to (19,19) with an 11-unit vertical span.
    add(
      left + u * (right - left),
      top + v * (bottom - top) + (index === 1 ? 11 * u : 0),
      0.24 * (rand() - 0.5),
    );
  }
  return logo;
}

const { cos, sin, PI } = Math;
// Crests of the frontal, parietal and occipital folds in surface coordinates.
const ridges = [
  [
    [0.13, 0.24],
    [0.23, 0.58],
    [0.16, 0.82],
    [0.4, 0.92],
    [0.63, 0.82],
    [0.52, 0.67],
    [0.33, 0.69],
  ],
  [
    [0.88, 0.73],
    [0.76, 0.52],
    [0.5, 0.48],
    [0.38, 0.33],
    [0.52, 0.21],
    [0.73, 0.3],
  ],
  [
    [0.97, 0.26],
    [0.86, 0.08],
    [0.6, 0.02],
    [0.49, -0.16],
    [0.29, -0.19],
    [0.18, 0.01],
    [0.32, 0.12],
  ],
  [
    [0.93, -0.1],
    [0.78, -0.21],
    [0.75, -0.43],
    [0.59, -0.51],
    [0.38, -0.4],
    [0.15, -0.48],
  ],
  [
    [0.12, -0.28],
    [0.1, -0.66],
    [0.3, -0.84],
    [0.46, -0.69],
    [0.34, -0.58],
  ],
  [
    [0.91, -0.53],
    [0.73, -0.68],
    [0.66, -0.87],
    [0.44, -0.95],
  ],
];
function spline(path: number[][], t: number, axis: number) {
  const i = Math.floor(t),
    f = t - i;
  const value = (offset: number) =>
    path[Math.max(0, Math.min(path.length - 1, i + offset))][axis];
  const a = value(-1),
    b = value(0),
    c = value(1),
    d = value(2);
  return (
    b +
    0.5 *
      f *
      (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)))
  );
}
function signedPower(x: number, p: number) {
  return Math.sign(x) * Math.abs(x) ** p;
}

// Two rounded hemispheres with a narrow medial fissure and winding cortical folds.
function cortex(
  side: number,
  latitude: number,
  longitude: number,
  crest = false,
): Point {
  const y = sin(latitude),
    r = cos(latitude),
    u = cos(longitude),
    v = sin(longitude);
  const x = 0.89 + signedPower(u, 0.78) * 0.83;
  const a =
    3.5 * x + 0.65 * sin(5 * y + side * 0.4) + 0.32 * sin(9 * y + 3 * x);
  const b = 5.6 * y + 0.68 * cos(5 * x + 2 * y) + 0.38 * sin(8 * x + side);
  const groove = Math.abs(sin(b + 0.8 * sin(a * 2)) + 0.45 * cos(a * 3));
  const fold = crest ? 0 : 0.095 * Math.exp(-groove * groove * 10);
  const ripple =
    0.058 * sin(19 * y + 0.5 * side + u * 4) + 0.03 * cos(27 * y + u * 5);
  const width = (0.98 + 0.09 * y) * r ** 0.8;
  return [
    side *
      (0.048 +
        0.49 * (1 - r ** 0.42) +
        (x - 0.06) * width +
        (ripple - fold) * Math.max(0, u) +
        0.015 * sin(16 * y)),
    1.64 * y - 0.075 * (x - 0.75) ** 2 * y + 0.04 * sin(8 * x + side) * y,
    (1.01 * r ** 0.8 - fold * 2.5) * signedPower(v, 0.74),
  ];
}

export function network(lean = false) {
  let seed = 41;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const rows = lean ? 32 : 48,
    cols = lean ? 40 : 60;
  const brain: Point[] = [],
    size: number[] = [],
    edges: number[] = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < rows; i++) {
      const lat = Math.asin((2 * (i + 0.5)) / rows - 1);
      for (let j = 0; j < cols; j++) {
        const angle = (2 * PI * (j + rand() * 0.75)) / cols;
        const k = brain.length;
        brain.push(cortex(side, lat + (rand() - 0.5) * 0.047, angle));
        size.push(rand() < 0.04 ? 3 + rand() * 2 : 0.95 + rand() * 1.6);
        if (j && rand() < 0.46) edges.push(k, k - 1);
        if (i && rand() < 0.32) edges.push(k, k - cols);
        if (i && j && rand() < 0.1) edges.push(k, k - cols - 1);
      }
    }
    for (const path of ridges) {
      const samples = lean ? 16 : 38;
      for (let j = 0; j < (path.length - 1) * samples; j++) {
        const t = j / samples;
        const y =
          spline(path, t, 1) +
          0.022 * sin(t * 4 + side) +
          (rand() - 0.5) * 0.048;
        const x =
          spline(path, t, 0) +
          0.016 * sin(t * 5 + side) +
          (rand() - 0.5) * 0.05;
        const point = cortex(side, Math.asin(y), Math.acos(2 * x - 1), true);
        point[2] += 0.045 + rand() * 0.09;
        if (j) edges.push(brain.length - 1, brain.length);
        brain.push(point);
        size.push(1.2 + rand() * 1.6);
      }
    }
  }
  return {
    vertices: brain.flat(),
    targets: pair(brain, monogram(brain.length, rand)),
    size,
    edges,
  };
}
