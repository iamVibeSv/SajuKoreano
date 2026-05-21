// ============================================================
// SAJU CALCULATION ENGINE
// ============================================================
import {
  heavenlyStems, earthlyBranches, getTenGod,
  elementProduces, elementControls,
  type Element, type TenGodKey,
} from '../data/sajuData';

// ---------- INTERFACES ----------
export interface Pillar {
  stem: number;   // index into heavenlyStems
  branch: number; // index into earthlyBranches
}

export interface SajuChart {
  yearPillar: Pillar;
  monthPillar: Pillar;
  dayPillar: Pillar;
  hourPillar: Pillar;
  gender: 'M' | 'F';
  birthDate: string;
  birthTime: string;
}

export interface ElementCount {
  Wood: number;
  Fire: number;
  Earth: number;
  Metal: number;
  Water: number;
}

export interface TenGodMap {
  yearStem: TenGodKey;
  monthStem: TenGodKey;
  hourStem: TenGodKey;
  yearBranch: TenGodKey;
  monthBranch: TenGodKey;
  dayBranch: TenGodKey;
  hourBranch: TenGodKey;
}

export interface LuckPillar {
  stem: number;
  branch: number;
  startAge: number;
  endAge: number;
}

// ---------- SOLAR TERM BOUNDARIES (approximate month stem calculation) ----------
// Month stems follow: for year stem index Y, month 1 (寅) stem = (Y*2 + 2) % 10
// Month branches: month 1=寅(2), 2=卯(3), ..., 12=丑(1)
const monthBranchForMonth = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 1];
// Solar term approximate start dates (month i starts at solarTermDates[i])
const solarTermDates = [
  { m: 2, d: 4 },   // 1: 입춘 Start of Spring ~Feb 4
  { m: 3, d: 6 },   // 2: 경칩 ~Mar 6
  { m: 4, d: 5 },   // 3: 청명 ~Apr 5
  { m: 5, d: 6 },   // 4: 입하 ~May 6
  { m: 6, d: 6 },   // 5: 망종 ~Jun 6
  { m: 7, d: 7 },   // 6: 소서 ~Jul 7
  { m: 8, d: 7 },   // 7: 입추 ~Aug 7
  { m: 9, d: 8 },   // 8: 백로 ~Sep 8
  { m: 10, d: 8 },  // 9: 한로 ~Oct 8
  { m: 11, d: 7 },  // 10: 입동 ~Nov 7
  { m: 12, d: 7 },  // 11: 대설 ~Dec 7
  { m: 1, d: 6 },   // 12: 소한 ~Jan 6
];

// ---------- YEAR PILLAR ----------
function getYearPillar(year: number, month: number, day: number): Pillar {
  // Before 입춘 (Start of Spring ~Feb 4), the year pillar belongs to previous year
  let adjustedYear = year;
  if (month < 2 || (month === 2 && day < 4)) {
    adjustedYear = year - 1;
  }
  // Sexagenary year: 1984 = 甲子 (stem=0, branch=0)
  const offset = adjustedYear - 1984;
  const stem = ((offset % 10) + 10) % 10;
  const branch = ((offset % 12) + 12) % 12;
  return { stem, branch };
}

// ---------- MONTH PILLAR ----------
function getSolarMonth(month: number, day: number): number {
  // Returns 1-12 based on solar terms
  for (let i = 11; i >= 0; i--) {
    const st = solarTermDates[i];
    if (month > st.m || (month === st.m && day >= st.d)) {
      return (i % 12) + 1;
    }
  }
  return 12; // Before Jan 6 = month 12 of prev year
}

function getMonthPillar(yearStem: number, month: number, day: number): Pillar {
  const solarMonth = getSolarMonth(month, day);
  const branch = monthBranchForMonth[solarMonth - 1];
  // Month stem formula: stem = (yearStem * 2 + solarMonth) % 10
  const stem = (yearStem * 2 + solarMonth) % 10;
  return { stem, branch };
}

// ---------- DAY PILLAR ----------
// Using Julian Day Number algorithm
function getJulianDayNumber(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}

function getDayPillar(year: number, month: number, day: number): Pillar {
  const jdn = getJulianDayNumber(year, month, day);
  // JDN 2458511 = 2019-01-27 = 甲子 day (stem=0, branch=0)
  const offset = jdn - 2458511;
  const stem = ((offset % 10) + 10) % 10;
  const branch = ((offset % 12) + 12) % 12;
  return { stem, branch };
}

// ---------- HOUR PILLAR ----------
function getHourBranch(hour: number): number {
  // 23:00-01:00 = 子(0), 01:00-03:00 = 丑(1), etc.
  if (hour >= 23 || hour < 1) return 0;
  return Math.floor((hour + 1) / 2);
}

function getHourPillar(dayStem: number, hour: number): Pillar {
  const branch = getHourBranch(hour);
  // Hour stem formula: stem = (dayStem * 2 + branch) % 10
  const stem = (dayStem * 2 + branch) % 10;
  return { stem, branch };
}

// ---------- MAIN CHART CALCULATION ----------
export function calculateSajuChart(
  birthDate: string,  // YYYY-MM-DD
  birthTime: string,  // HH:MM
  gender: 'M' | 'F'
): SajuChart {
  const [year, month, day] = birthDate.split('-').map(Number);
  const [hour] = birthTime.split(':').map(Number);

  const yearPillar = getYearPillar(year, month, day);
  const monthPillar = getMonthPillar(yearPillar.stem, month, day);
  const dayPillar = getDayPillar(year, month, day);
  const hourPillar = getHourPillar(dayPillar.stem, hour);

  return { yearPillar, monthPillar, dayPillar, hourPillar, gender, birthDate, birthTime };
}

// ---------- ELEMENT COUNT ----------
export function countElements(chart: SajuChart): ElementCount {
  const count: ElementCount = { Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0 };
  const pillars = [chart.yearPillar, chart.monthPillar, chart.dayPillar, chart.hourPillar];

  for (const p of pillars) {
    count[heavenlyStems[p.stem].element] += 1;
    count[earthlyBranches[p.branch].element] += 1;
    // Count hidden stems
    for (const hs of earthlyBranches[p.branch].hiddenStems) {
      count[heavenlyStems[hs].element] += 0.5; // Hidden stems have partial weight
    }
  }
  return count;
}

// ---------- YIN-YANG BALANCE ----------
export function countYinYang(chart: SajuChart): { yin: number; yang: number } {
  let yin = 0, yang = 0;
  const pillars = [chart.yearPillar, chart.monthPillar, chart.dayPillar, chart.hourPillar];
  for (const p of pillars) {
    heavenlyStems[p.stem].polarity === 'Yang' ? yang++ : yin++;
    earthlyBranches[p.branch].polarity === 'Yang' ? yang++ : yin++;
  }
  return { yin, yang };
}

// ---------- TEN GODS MAP ----------
export function calculateTenGods(chart: SajuChart): TenGodMap {
  const dm = heavenlyStems[chart.dayPillar.stem];
  const calc = (stemIdx: number) => {
    const s = heavenlyStems[stemIdx];
    return getTenGod(dm.element, dm.polarity, s.element, s.polarity);
  };
  const calcBranch = (branchIdx: number) => {
    const b = earthlyBranches[branchIdx];
    // Use branch's main hidden stem for ten god
    const mainHidden = heavenlyStems[b.hiddenStems[0]];
    return getTenGod(dm.element, dm.polarity, mainHidden.element, mainHidden.polarity);
  };

  return {
    yearStem: calc(chart.yearPillar.stem),
    monthStem: calc(chart.monthPillar.stem),
    hourStem: calc(chart.hourPillar.stem),
    yearBranch: calcBranch(chart.yearPillar.branch),
    monthBranch: calcBranch(chart.monthPillar.branch),
    dayBranch: calcBranch(chart.dayPillar.branch),
    hourBranch: calcBranch(chart.hourPillar.branch),
  };
}

// ---------- LUCK PILLARS (대운) ----------
export function calculateLuckPillars(chart: SajuChart): LuckPillar[] {
  const yearStem = heavenlyStems[chart.yearPillar.stem];
  // Forward if (Yang male or Yin female), reverse otherwise
  const forward = (yearStem.polarity === 'Yang' && chart.gender === 'M') ||
                  (yearStem.polarity === 'Yin' && chart.gender === 'F');

  const pillars: LuckPillar[] = [];
  let currentStem = chart.monthPillar.stem;
  let currentBranch = chart.monthPillar.branch;

  // Calculate start age (simplified: ~3 year approximation)
  const [, month, day] = chart.birthDate.split('-').map(Number);
  const solarMonth = getSolarMonth(month, day);
  const stIdx = solarMonth - 1;
  const nextSt = solarTermDates[(stIdx + (forward ? 1 : 11)) % 12];
  let nextStDate: Date;
  const [year] = chart.birthDate.split('-').map(Number);
  if (forward) {
    const nm = nextSt.m;
    const ny = nm <= month ? year + 1 : year;
    nextStDate = new Date(ny, nm - 1, nextSt.d);
  } else {
    const prevSt = solarTermDates[(stIdx + 11) % 12];
    const nm = prevSt.m;
    const ny = nm >= month ? year - 1 : year;
    nextStDate = new Date(ny, nm - 1, prevSt.d);
  }
  const birthDateObj = new Date(year, month - 1, day);
  const daysDiff = Math.abs(Math.round((nextStDate.getTime() - birthDateObj.getTime()) / (1000 * 60 * 60 * 24)));
  const startAge = Math.max(1, Math.round(daysDiff / 3));

  for (let i = 0; i < 10; i++) {
    if (forward) {
      currentStem = (currentStem + 1) % 10;
      currentBranch = (currentBranch + 1) % 12;
    } else {
      currentStem = (currentStem + 9) % 10;
      currentBranch = (currentBranch + 11) % 12;
    }
    pillars.push({
      stem: currentStem,
      branch: currentBranch,
      startAge: startAge + i * 10,
      endAge: startAge + (i + 1) * 10 - 1,
    });
  }
  return pillars;
}

// ---------- MISSING ELEMENTS ----------
export function getMissingElements(count: ElementCount): Element[] {
  const elements: Element[] = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
  return elements.filter(e => count[e] < 0.5);
}

// ---------- DOMINANT ELEMENT ----------
export function getDominantElement(count: ElementCount): Element {
  const elements: Element[] = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
  return elements.reduce((a, b) => count[a] >= count[b] ? a : b);
}

// ---------- FAVORABLE / UNFAVORABLE ELEMENTS ----------
export function getFavorableElements(dayMasterElement: Element, count: ElementCount): { favorable: Element[]; unfavorable: Element[] } {
  const total = Object.values(count).reduce((a, b) => a + b, 0);
  const dmCount = count[dayMasterElement];
  const dmRatio = dmCount / total;
  const isStrong = dmRatio > 0.25;

  if (isStrong) {
    // Strong DM → favor elements that weaken: output (produces), wealth (controls), authority (controlled by)
    return {
      favorable: [elementProduces[dayMasterElement], elementControls[dayMasterElement], elementControls[elementProduces[dayMasterElement]]!].filter((v, i, a) => a.indexOf(v) === i) as Element[],
      unfavorable: [dayMasterElement, Object.entries(elementProduces).find(([, v]) => v === dayMasterElement)?.[0] as Element].filter(Boolean) as Element[],
    };
  } else {
    // Weak DM → favor elements that strengthen: resource (produced by), companion (same)
    return {
      favorable: [dayMasterElement, Object.entries(elementProduces).find(([, v]) => v === dayMasterElement)?.[0] as Element].filter(Boolean) as Element[],
      unfavorable: [elementProduces[dayMasterElement], elementControls[dayMasterElement]].filter(Boolean) as Element[],
    };
  }
}

// ---------- BRANCH INTERACTIONS ----------
export interface BranchInteraction {
  type: 'combination' | 'clash' | 'harm' | 'punishment' | 'destruction';
  branches: [number, number];
  description: string;
}

const sixCombinations: [number, number, string][] = [
  [0, 1, 'Rata-Buey: Combinación de Tierra — atracción mutua, estabilidad'],
  [2, 11, 'Tigre-Cerdo: Combinación de Madera — cooperación, crecimiento'],
  [3, 10, 'Conejo-Perro: Combinación de Fuego — pasión, transformación'],
  [4, 9, 'Dragón-Gallo: Combinación de Metal — fuerza, cosecha'],
  [5, 8, 'Serpiente-Mono: Combinación de Agua — inteligencia, adaptación'],
  [6, 7, 'Caballo-Cabra: Combinación de Fuego — armonía, complemento'],
];

const sixClashes: [number, number, string][] = [
  [0, 6, 'Rata-Caballo: Choque de Agua y Fuego — conflicto emocional intenso'],
  [1, 7, 'Buey-Cabra: Choque de Tierras — obstinación mutua, desacuerdo'],
  [2, 8, 'Tigre-Mono: Choque de Madera y Metal — competencia feroz'],
  [3, 9, 'Conejo-Gallo: Choque de Madera y Metal — tensión en relaciones'],
  [4, 10, 'Dragón-Perro: Choque de Tierras — lucha de poder'],
  [5, 11, 'Serpiente-Cerdo: Choque de Fuego y Agua — inestabilidad'],
];

export function findBranchInteractions(chart: SajuChart): BranchInteraction[] {
  const branches = [
    chart.yearPillar.branch,
    chart.monthPillar.branch,
    chart.dayPillar.branch,
    chart.hourPillar.branch,
  ];
  const interactions: BranchInteraction[] = [];

  for (let i = 0; i < branches.length; i++) {
    for (let j = i + 1; j < branches.length; j++) {
      const a = branches[i], b = branches[j];
      for (const [x, y, desc] of sixCombinations) {
        if ((a === x && b === y) || (a === y && b === x)) {
          interactions.push({ type: 'combination', branches: [a, b], description: desc });
        }
      }
      for (const [x, y, desc] of sixClashes) {
        if ((a === x && b === y) || (a === y && b === x)) {
          interactions.push({ type: 'clash', branches: [a, b], description: desc });
        }
      }
    }
  }
  return interactions;
}

// ---------- SPECIAL STARS (신살 / Sinsal) ----------
export interface SpecialStar {
  name: string;
  korean: string;
  description: string;
  positive: boolean;
}

export function findSpecialStars(chart: SajuChart): SpecialStar[] {
  const stars: SpecialStar[] = [];
  const yb = chart.yearPillar.branch;
  const branches = [chart.yearPillar.branch, chart.monthPillar.branch, chart.dayPillar.branch, chart.hourPillar.branch];

  // 천을귀인 (Heavenly Noble / 天乙貴人)
  const nobleMap: Record<number, number[]> = {
    0: [1, 7], 1: [0, 8], 2: [11, 9], 3: [11, 9], 4: [1, 7],
    5: [0, 8], 6: [7, 1], 7: [2, 6], 8: [3, 5], 9: [5, 3],
  };
  const dayNobles = nobleMap[chart.dayPillar.stem] || [];
  for (const b of branches) {
    if (dayNobles.includes(b)) {
      stars.push({ name: 'Estrella del Noble Celestial', korean: '천을귀인 (天乙貴人)', description: 'Personas nobles y poderosas te ayudarán en momentos de crisis. Tienes una protección especial del cielo que atraerá benefactores a tu vida.', positive: true });
      break;
    }
  }

  // 도화 (Peach Blossom / 桃花)
  const peachMap: Record<number, number> = { 2: 3, 6: 3, 10: 3, 8: 9, 0: 9, 4: 9, 5: 6, 9: 6, 1: 6, 11: 0, 3: 0, 7: 0 };
  const peachBranch = peachMap[yb];
  if (peachBranch !== undefined && branches.includes(peachBranch)) {
    stars.push({ name: 'Flor de Durazno', korean: '도화 (桃花)', description: 'Posees un carisma y atractivo romántico natural. Atraes relaciones fácilmente. Cuidado con los excesos románticos.', positive: true });
  }

  // 역마 (Travelling Horse / 驛馬)
  const horseMap: Record<number, number> = { 2: 8, 6: 8, 10: 8, 8: 2, 0: 2, 4: 2, 5: 11, 9: 11, 1: 11, 11: 5, 3: 5, 7: 5 };
  const horseBranch = horseMap[yb];
  if (horseBranch !== undefined && branches.includes(horseBranch)) {
    stars.push({ name: 'Caballo Viajero', korean: '역마 (驛馬)', description: 'Tienes una energía de movimiento constante. Viajarás mucho, cambiarás de residencia y tendrás una vida activa y dinámica.', positive: true });
  }

  // 문창 (Academic Star / 文昌)
  const academicMap: Record<number, number> = { 0: 5, 1: 6, 2: 8, 3: 9, 4: 8, 5: 9, 6: 11, 7: 0, 8: 2, 9: 3 };
  const acaBranch = academicMap[chart.dayPillar.stem];
  if (acaBranch !== undefined && branches.includes(acaBranch)) {
    stars.push({ name: 'Estrella Académica', korean: '문창 (文昌)', description: 'Tienes un talento natural para el estudio, la escritura y la intelectualidad. Destacarás en campos académicos y literarios.', positive: true });
  }

  // 금여 (Golden Carriage / 金輿)
  const goldenMap: Record<number, number> = { 0: 4, 1: 5, 2: 2, 3: 3, 4: 2, 5: 3, 6: 8, 7: 9, 8: 11, 9: 0 };
  const goldenBranch = goldenMap[chart.dayPillar.stem];
  if (goldenBranch !== undefined && branches.includes(goldenBranch)) {
    stars.push({ name: 'Carruaje Dorado', korean: '금여 (金輿)', description: 'Disfrutarás de lujos y comodidades materiales. Tu vida tiende a la prosperidad material y el estatus elevado.', positive: true });
  }

  // 양인 (Sword / 羊刃) — can be difficult
  const swordMap: Record<number, number> = { 0: 3, 1: 4, 2: 6, 3: 7, 4: 6, 5: 7, 6: 9, 7: 10, 8: 0, 9: 1 };
  const swordBranch = swordMap[chart.dayPillar.stem];
  if (swordBranch !== undefined && branches.includes(swordBranch)) {
    stars.push({ name: 'Hoja de Espada', korean: '양인 (羊刃)', description: 'Posees una energía intensa y cortante. Gran determinación y agresividad. Puede ser una fuerza poderosa si se canaliza correctamente, pero peligrosa si no se controla.', positive: false });
  }

  // 화개 (Artistic Star / 華蓋)
  const artMap: Record<number, number> = { 2: 10, 6: 10, 10: 10, 8: 4, 0: 4, 4: 4, 5: 1, 9: 1, 1: 1, 11: 7, 3: 7, 7: 7 };
  const artBranch = artMap[yb];
  if (artBranch !== undefined && branches.includes(artBranch)) {
    stars.push({ name: 'Dosel Florido', korean: '화개 (華蓋)', description: 'Talento artístico y espiritual excepcional. Tendencia a la introspección, la espiritualidad y las artes. Puede indicar genio creativo pero también soledad.', positive: true });
  }

  // 고신/과숙 (Solitary Stars)
  const solitaryMap: Record<number, number> = { 2: 5, 6: 5, 10: 5, 8: 11, 0: 11, 4: 11, 5: 2, 9: 2, 1: 2, 11: 8, 3: 8, 7: 8 };
  const solBranch = solitaryMap[yb];
  if (solBranch !== undefined && branches.includes(solBranch)) {
    stars.push({ name: 'Estrella Solitaria', korean: '고신 (孤辰)', description: 'Tendencia a la soledad y al aislamiento. Puede indicar independencia extrema o dificultad en relaciones cercanas. La soledad puede ser productiva si se canaliza.', positive: false });
  }

  // 장성 (General Star / 將星)
  const generalMap: Record<number, number> = { 2: 6, 6: 6, 10: 6, 8: 0, 0: 0, 4: 0, 5: 9, 9: 9, 1: 9, 11: 3, 3: 3, 7: 3 };
  const genBranch = generalMap[yb];
  if (genBranch !== undefined && branches.includes(genBranch)) {
    stars.push({ name: 'Estrella del General', korean: '장성 (將星)', description: 'Capacidad de liderazgo militar y ejecutivo. Autoridad natural, carisma de mando y la capacidad de dirigir grandes grupos.', positive: true });
  }

  if (stars.length === 0) {
    stars.push({ name: 'Sin estrellas especiales prominentes', korean: '', description: 'Tu carta no muestra estrellas especiales dominantes, lo que indica un camino de vida más autodeterminado donde tu esfuerzo personal es el factor más importante.', positive: true });
  }

  return stars;
}

// ---------- COMPATIBILITY ----------
export function calculateCompatibility(chart1: SajuChart, dayMaster2Element: Element): { score: number; description: string } {
  const dm1 = heavenlyStems[chart1.dayPillar.stem].element;

  if (dm1 === dayMaster2Element) return { score: 70, description: 'Misma energía: se entienden pero pueden competir. Buenos amigos, socios complicados.' };
  if (elementProduces[dm1] === dayMaster2Element) return { score: 85, description: 'Tú nutres al otro naturalmente. Relación donde das más de lo que recibes pero te satisface.' };
  if (elementProduces[dayMaster2Element] === dm1) return { score: 85, description: 'El otro te nutre. Te sientes apoyado y fortalecido en esta relación.' };
  if (elementControls[dm1] === dayMaster2Element) return { score: 60, description: 'Tú controlas al otro. Relación de poder que puede funcionar si hay respeto mutuo.' };
  if (elementControls[dayMaster2Element] === dm1) return { score: 55, description: 'El otro te controla. Puede ser desafiante pero también transformador si se maneja bien.' };
  return { score: 65, description: 'Relación neutral con potencial de crecimiento mutuo.' };
}
