import { skillAreas } from '../content/skills';

// Geometry for the half-circle skills graph: ten hubs fan out from the bottom centre, each with its skills.
export const WIDTH = 1100;
export const HEIGHT = 480;
export const CENTER = { x: 550, y: 476 };
const RADIUS = 430;
const LEAF_RADII = [0.66, 0.8, 0.93, 0.73, 0.87, 0.98];

type Anchor = 'start' | 'middle' | 'end';

interface Label {
  text: string;
  dx: number;
  dy: number;
  anchor: Anchor;
}

interface Node {
  x: number;
  y: number;
  label: Label;
}

export interface Hub extends Node {
  color: string;
  leaves: Node[];
}

export const rings = [0.4, 0.62, 0.82, 1].map((f) => {
  const r = RADIUS * f;
  return `M${CENTER.x - r} ${CENTER.y} A${r} ${r} 0 0 1 ${CENTER.x + r} ${CENTER.y}`;
});

const round = (n: number) => Math.round(n * 10) / 10;

const point = (angle: number, r: number) => ({
  x: round(CENTER.x + r * RADIUS * Math.cos(angle)),
  y: round(CENTER.y - r * RADIUS * Math.sin(angle)),
});

function makeNode(text: string, angle: number, r: number, isHub: boolean): Node {
  const cos = Math.cos(angle);
  const label: Label =
    cos > 0.3
      ? { text, anchor: 'start', dx: 8, dy: 4 }
      : cos < -0.3
        ? { text, anchor: 'end', dx: -8, dy: 4 }
        : { text, anchor: 'middle', dx: 0, dy: isHub ? -12 : -9 };
  return { ...point(angle, r), label };
}

/** Nudges labels up or down until they clear the dots and each other. Hub labels are placed first. */
function separateLabels(hubs: Hub[]) {
  const dot = ({ x, y }: Node, r: number) => [x - r, y - r, x + r, y + r];
  const placed = hubs.flatMap((hub) => [dot(hub, 3), ...hub.leaves.map((leaf) => dot(leaf, 1))]);
  const place = ({ x, y, label }: Node, charWidth: number) => {
    const w = label.text.length * charWidth;
    const left = x + label.dx - (label.anchor === 'end' ? w : label.anchor === 'middle' ? w / 2 : 0);
    const box = (offset: number) => [left, y + label.dy + offset - 12, left + w, y + label.dy + offset + 3];
    const isFree = (b: number[]) =>
      !placed.some((p) => b[0] < p[2] + 3 && b[2] > p[0] - 3 && b[1] < p[3] + 2 && b[3] > p[1] - 2);
    const offset = [0, -14, 14, -28, 28, -42, 42, -56, 56].find((o) => isFree(box(o))) ?? 0;
    label.dy += offset;
    placed.push(box(0));
  };
  hubs.forEach((hub) => place(hub, 7.4));
  hubs.forEach((hub) => hub.leaves.forEach((leaf) => place(leaf, 6.5)));
}

function buildHubs(): Hub[] {
  const sector = Math.PI / skillAreas.length;
  const hubs = skillAreas.map(({ name, color, skills }, i) => {
    const angle = Math.PI - sector * (i + 0.5);
    const step = Math.min((sector * 0.8) / Math.max(skills.length - 1, 1), 0.13);
    return {
      ...makeNode(name, angle, [0.3, 0.4, 0.5][i % 3], true),
      color,
      leaves: skills.map((skill, j) =>
        makeNode(skill, angle + ((skills.length - 1) / 2 - j) * step, LEAF_RADII[j % LEAF_RADII.length], false),
      ),
    };
  });
  separateLabels(hubs);
  return hubs;
}

export const hubs = buildHubs();
