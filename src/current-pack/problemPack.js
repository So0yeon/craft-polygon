// src/current-pack/problemPack.js
// 단원: 다각형의 둘레와 넓이 (초등 6학년)
// App.jsx는 problemPack.title 과 problemPack.generateProblem(diff) 만 사용합니다.

const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function makeChoices(correct, ...distractors) {
  const corrStr = String(correct);
  const pool = [corrStr];
  for (const d of distractors) {
    const s = String(Math.max(1, Math.round(d)));
    if (s !== corrStr && !pool.includes(s) && pool.length < 4) pool.push(s);
  }
  const pcts = [0.1, 0.2, 0.3, 0.4, -0.1, -0.2, -0.3];
  let g = 0;
  while (pool.length < 4 && g++ < 60) {
    const c = String(Math.max(1, Math.round(correct * (1 + pick(pcts)))));
    if (!pool.includes(c)) pool.push(c);
  }
  for (const o of [1, 2, 3, 5, 10, 20]) {
    if (pool.length >= 4) break;
    const c = String(Math.max(1, correct + o));
    if (!pool.includes(c)) pool.push(c);
  }
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return { choices: pool.slice(0, 4), answer: pool.indexOf(corrStr) };
}

// ── 둘레 문제들 ──
function makeTrianglePerim(diff) {
  const maxSide = diff <= 2 ? 6 : 12;
  let a = ri(2, maxSide), b = ri(2, maxSide), c = ri(2, maxSide);
  if (a + b <= c) c = a + b - 1;
  if (a + c <= b) b = a + c - 1;
  if (b + c <= a) a = b + c - 1;
  const correct = a + b + c;
  const { choices, answer } = makeChoices(correct, a + b, Math.max(a, b, c) * 3, correct + 2);
  const text = pick([
    `🔺 변의 길이가 ${a}cm, ${b}cm, ${c}cm인 삼각형의 둘레는 몇 cm일까요?`,
    `✏️ 삼각형의 세 변이 각각 ${a}cm, ${b}cm, ${c}cm일 때 둘레를 구하세요.`,
  ]);
  return { kind: 'tri_perim', diff, promptParts: [text], choices, answer, sig: `tp|${a}|${b}|${c}` };
}

function makeRectanglePerim(diff) {
  const max = diff <= 2 ? 8 : 15;
  const l = ri(2, max), w = ri(2, max);
  const correct = 2 * (l + w);
  const { choices, answer } = makeChoices(correct, l + w, l * w, correct + 4);
  const text = pick([
    `▭ 가로 ${l}cm, 세로 ${w}cm인 직사각형의 둘레는 몇 cm일까요?`,
    `🏫 책상 상판이 가로 ${l}cm, 세로 ${w}cm일 때 둘레는 몇 cm일까요?`,
  ]);
  return { kind: 'rect_perim', diff, promptParts: [text], choices, answer, sig: `rp|${l}|${w}` };
}

function makeParallelogramPerim(diff) {
  const max = diff <= 3 ? 10 : 16;
  const a = ri(2, max), b = ri(2, max);
  const correct = 2 * (a + b);
  const { choices, answer } = makeChoices(correct, a + b, a * b, correct - 2);
  const text = pick([
    `📐 한 변의 길이가 ${a}cm이고 이웃한 변의 길이가 ${b}cm인 평행사변형의 둘레는 몇 cm일까요?`,
    `🏷️ 평행사변형의 두 변이 ${a}cm, ${b}cm일 때 둘레를 구하세요.`,
  ]);
  return { kind: 'para_perim', diff, promptParts: [text], choices, answer, sig: `pp|${a}|${b}` };
}

function makeRhombusPerim(diff) {
  const a = ri(2, diff <= 2 ? 8 : 14);
  const correct = 4 * a;
  const { choices, answer } = makeChoices(correct, a * 2, correct + 4, correct - 2);
  const text = pick([
    `♦ 한 변의 길이가 ${a}cm인 마름모의 둘레는 몇 cm일까요?`,
    `🔷 마름모의 한 변이 ${a}cm일 때 둘레를 구하세요.`,
  ]);
  return { kind: 'rhomb_perim', diff, promptParts: [text], choices, answer, sig: `rp2|${a}` };
}

function makeRegularPerim(diff) {
  const n = ri(3, diff <= 2 ? 6 : 12);
  const s = ri(1, diff <= 2 ? 6 : 12);
  const correct = n * s;
  const { choices, answer } = makeChoices(correct, n + s, n * (s + 1), correct + 3);
  const text = pick([
    `🔷 변의 길이가 ${s}cm이고 변의 개수가 ${n}개인 정다각형의 둘레는 몇 cm일까요?`,
    `✳ 한 변이 ${s}cm인 ${n}각형의 둘레를 구하세요.`,
  ]);
  return { kind: 'reg_perim', diff, promptParts: [text], choices, answer, sig: `regp|${n}|${s}` };
}

// ── 넓이 문제들 ──
function makeRectangleArea(diff) {
  const max = diff <= 2 ? 12 : 20;
  const l = ri(1, max), w = ri(1, max);
  const correct = l * w;
  const { choices, answer } = makeChoices(correct, l + w, l * w + Math.max(1, Math.round(correct * 0.2)), correct - 2);
  const text = pick([
    `▭ 가로 ${l}cm, 세로 ${w}cm인 직사각형의 넓이는 몇 cm²일까요?`,
    `📐 직사각형 모양 종이의 가로가 ${l}cm, 세로가 ${w}cm일 때 넓이를 구하세요.`,
  ]);
  return { kind: 'rect_area', diff, promptParts: [text], choices, answer, sig: `ra|${l}|${w}` };
}

function makeSquareArea(diff) {
  const a = ri(1, diff <= 2 ? 10 : 18);
  const correct = a * a;
  const { choices, answer } = makeChoices(correct, a * 2, correct + 5, correct - 3);
  const text = pick([
    `⬛ 한 변의 길이가 ${a}cm인 정사각형의 넓이는 몇 cm²일까요?`,
    `🏠 정사각형 타일 한 장의 한 변이 ${a}cm일 때 넓이를 구하세요.`,
  ]);
  return { kind: 'sq_area', diff, promptParts: [text], choices, answer, sig: `sa|${a}` };
}

function makeParallelogramArea(diff) {
  const base = ri(2, diff <= 3 ? 12 : 18);
  const height = ri(1, diff <= 3 ? 8 : 12);
  const correct = base * height;
  const { choices, answer } = makeChoices(correct, base + height, base * height + 3, Math.max(1, correct - 4));
  const text = pick([
    `📐 밑변이 ${base}cm, 높이가 ${height}cm인 평행사변형의 넓이는 몇 cm²일까요?`,
    `🔷 평행사변형의 밑변 ${base}cm, 높이 ${height}cm일 때 넓이를 구하세요.`,
  ]);
  return { kind: 'para_area', diff, promptParts: [text], choices, answer, sig: `paa|${base}|${height}` };
}

function makeTriangleArea(diff) {
  const base = ri(2, diff <= 3 ? 12 : 18);
  let height = ri(1, diff <= 3 ? 8 : 12);
  if ((base * height) % 2 !== 0) height += 1;
  const correct = (base * height) / 2;
  const { choices, answer } = makeChoices(correct, base * height, Math.max(1, correct - 2), correct + 3);
  const text = pick([
    `🔺 밑변이 ${base}cm이고 높이가 ${height}cm인 삼각형의 넓이는 몇 cm²일까요?`,
    `✏️ 삼각형의 밑변 ${base}cm, 높이 ${height}cm일 때 넓이를 구하세요.`,
  ]);
  return { kind: 'tri_area', diff, promptParts: [text], choices, answer, sig: `taa|${base}|${height}` };
}

function makeTrapezoidArea(diff) {
  const a = ri(2, diff <= 3 ? 12 : 18);
  const b = ri(2, diff <= 3 ? 12 : 18);
  let h = ri(1, diff <= 3 ? 8 : 12);
  if (((a + b) * h) % 2 !== 0) h += 1;
  const correct = ((a + b) * h) / 2;
  const { choices, answer } = makeChoices(correct, a * h, b * h, Math.max(1, correct + 4));
  const text = pick([
    `🔷 윗변 ${a}cm, 밑변 ${b}cm, 높이 ${h}cm인 사다리꼴의 넓이는 몇 cm²일까요?`,
    `📏 사다리꼴의 두 밑변이 ${a}cm, ${b}cm이고 높이가 ${h}cm일 때 넓이를 구하세요.`,
  ]);
  return { kind: 'trap_area', diff, promptParts: [text], choices, answer, sig: `tra|${a}|${b}|${h}` };
}

function makeRhombusArea(diff) {
  const d1 = ri(2, diff <= 3 ? 12 : 18);
  let d2 = ri(2, diff <= 3 ? 12 : 18);
  if ((d1 * d2) % 2 !== 0) d2 += 1;
  const correct = (d1 * d2) / 2;
  const { choices, answer } = makeChoices(correct, d1 + d2, Math.max(1, correct - 2), correct + 3);
  const text = pick([
    `♦ 두 대각선의 길이가 ${d1}cm, ${d2}cm인 마름모의 넓이는 몇 cm²일까요?`,
    `🔷 마름모의 한 대각선이 ${d1}cm이고 다른 대각선이 ${d2}cm일 때 넓이를 구하세요.`,
  ]);
  return { kind: 'rhomb_area', diff, promptParts: [text], choices, answer, sig: `rha|${d1}|${d2}` };
}

// ── 단위 및 변환 문제 (cm², m², km²) ──
function makeUnitConversion(diff) {
  const modes = ['cm2_to_m2', 'm2_to_cm2', 'm2_to_km2'];
  const mode = pick(modes);
  if (mode === 'cm2_to_m2') {
    const correct = ri(1, diff <= 2 ? 5 : 20);
    const cm2 = correct * 10000;
    const { choices, answer } = makeChoices(correct, Math.round(cm2 / 100), Math.round(cm2 / 1000), correct + 1);
    const text = `🔁 ${cm2} cm²는 몇 m²일까요?`;
    return { kind: 'unit_cm2_m2', diff, promptParts: [text], choices, answer, sig: `u1|${cm2}` };
  }
  if (mode === 'm2_to_cm2') {
    const m2 = ri(1, diff <= 2 ? 50 : 500);
    const correct = m2 * 10000;
    const { choices, answer } = makeChoices(correct, m2 * 1000, m2 * 100000, correct + 50);
    const text = `🔁 ${m2} m²는 몇 cm²일까요?`;
    return { kind: 'unit_m2_cm2', diff, promptParts: [text], choices, answer, sig: `u2|${m2}` };
  }
  const correct = ri(1, diff <= 2 ? 3 : 10);
  const m2 = correct * 1_000_000;
  const { choices, answer } = makeChoices(correct, Math.round(m2 / 1000), correct + 1, Math.round(m2 / 10000));
  const text = `🔁 ${m2} m²는 몇 km²일까요?`;
  return { kind: 'unit_m2_km2', diff, promptParts: [text], choices, answer, sig: `u3|${m2}` };
}

// ── 비교 문제: 둘레 또는 넓이 차이
function makeCompare(diff) {
  const useArea = Math.random() < 0.6;
  if (useArea) {
    const a1 = ri(2, diff <= 3 ? 12 : 20), b1 = ri(2, diff <= 3 ? 12 : 20);
    const a2 = ri(2, diff <= 3 ? 12 : 20), b2 = ri(2, diff <= 3 ? 12 : 20);
    const v1 = a1 * b1; const v2 = a2 * b2;
    const diffv = Math.abs(v1 - v2);
    if (diffv === 0) return makeCompare(diff);
    const pairText = `▭ A: ${a1}cm × ${b1}cm\n▭ B: ${a2}cm × ${b2}cm\n두 모양의 넓이 차이는 몇 cm²일까요?`;
    const { choices, answer } = makeChoices(diffv, Math.max(v1, v2), diffv + 2);
    return { kind: 'compare_area', diff, promptParts: [pairText], choices, answer, sig: `cpa|${a1}|${b1}|${a2}|${b2}` };
  }
  const l1 = ri(2, diff <= 3 ? 12 : 20), w1 = ri(2, diff <= 3 ? 12 : 20);
  const l2 = ri(2, diff <= 3 ? 12 : 20), w2 = ri(2, diff <= 3 ? 12 : 20);
  const p1 = 2 * (l1 + w1), p2 = 2 * (l2 + w2);
  const diffp = Math.abs(p1 - p2);
  if (diffp === 0) return makeCompare(diff);
  const pairText = `▭ A: ${l1}cm × ${w1}cm\n▭ B: ${l2}cm × ${w2}cm\n두 모양의 둘레 차이는 몇 cm일까요?`;
  const { choices, answer } = makeChoices(diffp, Math.max(p1, p2), diffp + 2);
  return { kind: 'compare_perim', diff, promptParts: [pairText], choices, answer, sig: `cpp|${l1}|${w1}|${l2}|${w2}` };
}

function generateProblem(diff) {
  const r = Math.random();
  switch (diff) {
    case 1:
      return r < 0.35 ? makeRectanglePerim(1) : r < 0.65 ? makeSquareArea(1) : makeTrianglePerim(1);
    case 2:
      return r < 0.25 ? makeRectangleArea(2) : r < 0.5 ? makeTriangleArea(2) : r < 0.7 ? makeParallelogramPerim(2) : makeRegularPerim(2);
    case 3:
      return r < 0.2 ? makeParallelogramArea(3) : r < 0.45 ? makeTrapezoidArea(3) : r < 0.7 ? makeRhombusArea(3) : makeUnitConversion(3);
    case 4:
      return r < 0.28 ? makeRegularPerim(4) : r < 0.55 ? makeCompare(4) : r < 0.8 ? makeTriangleArea(4) : makeParallelogramArea(4);
    case 5:
      return r < 0.25 ? makeTrapezoidArea(5) : r < 0.5 ? makeUnitConversion(5) : r < 0.8 ? makeCompare(5) : makeRegularPerim(5);
    default:
      return makeRectanglePerim(1);
  }
}

export const problemPack = {
  id: 'polygon',
  title: '다각형의 둘레와 넓이',
  generateProblem,
};
