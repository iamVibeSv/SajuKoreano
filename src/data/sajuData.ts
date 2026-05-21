// ============================================================
// SAJU DATA — Stems, Branches, Elements, Relationships
// ============================================================

// ---------- FIVE ELEMENTS (五行 / 오행) ----------
export type Element = 'Wood' | 'Fire' | 'Earth' | 'Metal' | 'Water';
export type Polarity = 'Yang' | 'Yin';

export const elementKorean: Record<Element, string> = {
  Wood: '목 (木)', Fire: '화 (火)', Earth: '토 (土)', Metal: '금 (金)', Water: '수 (水)',
};
export const elementEmoji: Record<Element, string> = {
  Wood: '🌳', Fire: '🔥', Earth: '⛰️', Metal: '⚔️', Water: '💧',
};
export const elementColor: Record<Element, string> = {
  Wood: '#22c55e', Fire: '#ef4444', Earth: '#d97706', Metal: '#a3a3a3', Water: '#3b82f6',
};
export const elementBg: Record<Element, string> = {
  Wood: 'bg-green-900/40', Fire: 'bg-red-900/40', Earth: 'bg-amber-900/40', Metal: 'bg-gray-700/40', Water: 'bg-blue-900/40',
};
export const elementBorder: Record<Element, string> = {
  Wood: 'border-green-600/50', Fire: 'border-red-600/50', Earth: 'border-amber-600/50', Metal: 'border-gray-500/50', Water: 'border-blue-600/50',
};

// ---------- TEN HEAVENLY STEMS (天干 / 천간) ----------
export interface HeavenlyStem {
  index: number;
  chinese: string;
  korean: string;
  romanized: string;
  element: Element;
  polarity: Polarity;
  meaning: string;
}

export const heavenlyStems: HeavenlyStem[] = [
  { index: 0, chinese: '甲', korean: '갑', romanized: 'Gap', element: 'Wood', polarity: 'Yang', meaning: 'Gran árbol, pilar firme, líder natural' },
  { index: 1, chinese: '乙', korean: '을', romanized: 'Eul', element: 'Wood', polarity: 'Yin', meaning: 'Hierba flexible, adaptable, suave pero resiliente' },
  { index: 2, chinese: '丙', korean: '병', romanized: 'Byeong', element: 'Fire', polarity: 'Yang', meaning: 'Sol brillante, carisma, energía radiante' },
  { index: 3, chinese: '丁', korean: '정', romanized: 'Jeong', element: 'Fire', polarity: 'Yin', meaning: 'Vela, llama íntima, pasión controlada' },
  { index: 4, chinese: '戊', korean: '무', romanized: 'Mu', element: 'Earth', polarity: 'Yang', meaning: 'Montaña, estabilidad, confiable e inamovible' },
  { index: 5, chinese: '己', korean: '기', romanized: 'Gi', element: 'Earth', polarity: 'Yin', meaning: 'Tierra fértil, nutritiva, acogedora y productiva' },
  { index: 6, chinese: '庚', korean: '경', romanized: 'Gyeong', element: 'Metal', polarity: 'Yang', meaning: 'Espada, determinación, justicia, fuerza cortante' },
  { index: 7, chinese: '辛', korean: '신', romanized: 'Sin', element: 'Metal', polarity: 'Yin', meaning: 'Joya pulida, belleza refinada, sensible' },
  { index: 8, chinese: '壬', korean: '임', romanized: 'Im', element: 'Water', polarity: 'Yang', meaning: 'Océano, sabiduría profunda, fluir poderoso' },
  { index: 9, chinese: '癸', korean: '계', romanized: 'Gye', element: 'Water', polarity: 'Yin', meaning: 'Lluvia/rocío, intuición sutil, nutrición silenciosa' },
];

// ---------- TWELVE EARTHLY BRANCHES (地支 / 지지) ----------
export interface EarthlyBranch {
  index: number;
  chinese: string;
  korean: string;
  romanized: string;
  animal: string;
  animalEmoji: string;
  element: Element;
  polarity: Polarity;
  hiddenStems: number[]; // indices into heavenlyStems
  month: number; // 1-12 (0 if not primary)
  hours: string;
}

export const earthlyBranches: EarthlyBranch[] = [
  { index: 0,  chinese: '子', korean: '자', romanized: 'Ja',   animal: 'Rata',    animalEmoji: '🐀', element: 'Water', polarity: 'Yang', hiddenStems: [9],    month: 11, hours: '23:00-01:00' },
  { index: 1,  chinese: '丑', korean: '축', romanized: 'Chuk', animal: 'Buey',    animalEmoji: '🐂', element: 'Earth', polarity: 'Yin',  hiddenStems: [5,9,7], month: 12, hours: '01:00-03:00' },
  { index: 2,  chinese: '寅', korean: '인', romanized: 'In',   animal: 'Tigre',   animalEmoji: '🐅', element: 'Wood',  polarity: 'Yang', hiddenStems: [0,2,4], month: 1,  hours: '03:00-05:00' },
  { index: 3,  chinese: '卯', korean: '묘', romanized: 'Myo',  animal: 'Conejo',  animalEmoji: '🐇', element: 'Wood',  polarity: 'Yin',  hiddenStems: [1],    month: 2,  hours: '05:00-07:00' },
  { index: 4,  chinese: '辰', korean: '진', romanized: 'Jin',  animal: 'Dragón',  animalEmoji: '🐉', element: 'Earth', polarity: 'Yang', hiddenStems: [4,1,9], month: 3,  hours: '07:00-09:00' },
  { index: 5,  chinese: '巳', korean: '사', romanized: 'Sa',   animal: 'Serpiente',animalEmoji: '🐍', element: 'Fire',  polarity: 'Yin',  hiddenStems: [2,4,6], month: 4,  hours: '09:00-11:00' },
  { index: 6,  chinese: '午', korean: '오', romanized: 'O',    animal: 'Caballo', animalEmoji: '🐴', element: 'Fire',  polarity: 'Yang', hiddenStems: [3,5],  month: 5,  hours: '11:00-13:00' },
  { index: 7,  chinese: '未', korean: '미', romanized: 'Mi',   animal: 'Cabra',   animalEmoji: '🐑', element: 'Earth', polarity: 'Yin',  hiddenStems: [5,3,1], month: 6,  hours: '13:00-15:00' },
  { index: 8,  chinese: '申', korean: '신', romanized: 'Sin',  animal: 'Mono',    animalEmoji: '🐒', element: 'Metal', polarity: 'Yang', hiddenStems: [6,4,8], month: 7,  hours: '15:00-17:00' },
  { index: 9,  chinese: '酉', korean: '유', romanized: 'Yu',   animal: 'Gallo',   animalEmoji: '🐓', element: 'Metal', polarity: 'Yin',  hiddenStems: [7],    month: 8,  hours: '17:00-19:00' },
  { index: 10, chinese: '戌', korean: '술', romanized: 'Sul',  animal: 'Perro',   animalEmoji: '🐕', element: 'Earth', polarity: 'Yang', hiddenStems: [4,7,3], month: 9,  hours: '19:00-21:00' },
  { index: 11, chinese: '亥', korean: '해', romanized: 'Hae',  animal: 'Cerdo',   animalEmoji: '🐖', element: 'Water', polarity: 'Yin',  hiddenStems: [8,0],  month: 10, hours: '21:00-23:00' },
];

// ---------- SEXAGENARY CYCLE (六十甲子 / 육십갑자) ----------
export interface SexagenaryCombination {
  index: number;
  stem: number;
  branch: number;
}

export const sexagenaryCycle: SexagenaryCombination[] = Array.from({ length: 60 }, (_, i) => ({
  index: i,
  stem: i % 10,
  branch: i % 12,
}));

// ---------- TEN GODS (十神 / 십성) ----------
export type TenGodKey = 'BW' | 'RW' | 'EG' | 'HO' | 'DW' | 'IW' | 'DO' | 'SK' | 'DR' | 'IR';

export interface TenGod {
  key: TenGodKey;
  chinese: string;
  korean: string;
  english: string;
  spanish: string;
  description: string;
  lifeAspect: string;
}

export const tenGods: Record<TenGodKey, TenGod> = {
  BW: { key: 'BW', chinese: '比肩', korean: '비견', english: 'Companion', spanish: 'Compañero',
    description: 'Mismo elemento, misma polaridad que el Day Master. Representa hermanos, amigos, competidores y la fuerza del yo.',
    lifeAspect: 'Identidad, hermanos, competencia, independencia' },
  RW: { key: 'RW', chinese: '劫財', korean: '겁재', english: 'Rob Wealth', spanish: 'Roba Riqueza',
    description: 'Mismo elemento, polaridad opuesta. Rivalidad, competencia intensa, pérdida potencial pero también determinación.',
    lifeAspect: 'Rivalidad, competencia, agresión, ambición desmedida' },
  EG: { key: 'EG', chinese: '食神', korean: '식신', english: 'Eating God', spanish: 'Dios Alimenticio',
    description: 'Elemento producido por el Day Master, misma polaridad. Creatividad, disfrute, talentos artísticos y expresión.',
    lifeAspect: 'Creatividad, placer, hijos (mujeres), expresión artística' },
  HO: { key: 'HO', chinese: '傷官', korean: '상관', english: 'Hurting Officer', spanish: 'Oficial Herido',
    description: 'Elemento producido por el Day Master, polaridad opuesta. Rebeldía creativa, inconformismo, genialidad.',
    lifeAspect: 'Rebeldía, innovación, hijos (mujeres), desafío a la autoridad' },
  DW: { key: 'DW', chinese: '正財', korean: '정재', english: 'Direct Wealth', spanish: 'Riqueza Directa',
    description: 'Elemento controlado por el Day Master, polaridad opuesta. Riqueza estable, esposa (hombres), finanzas.',
    lifeAspect: 'Finanzas estables, esposa, propiedades, ingresos regulares' },
  IW: { key: 'IW', chinese: '偏財', korean: '편재', english: 'Indirect Wealth', spanish: 'Riqueza Indirecta',
    description: 'Elemento controlado por el Day Master, misma polaridad. Riqueza inesperada, padre, negocios.',
    lifeAspect: 'Ganancias inesperadas, padre, inversiones, especulación' },
  DO: { key: 'DO', chinese: '正官', korean: '정관', english: 'Direct Officer', spanish: 'Oficial Directo',
    description: 'Elemento que controla al Day Master, polaridad opuesta. Autoridad, disciplina, carrera, esposo (mujeres).',
    lifeAspect: 'Carrera, jefe, gobierno, esposo, ley, estructura' },
  SK: { key: 'SK', chinese: '七殺', korean: '칠살', english: 'Seven Killings', spanish: 'Siete Asesinatos',
    description: 'Elemento que controla al Day Master, misma polaridad. Poder agresivo, presión, transformación forzada.',
    lifeAspect: 'Presión, poder, enemigos, transformación, peligro y oportunidad' },
  DR: { key: 'DR', chinese: '正印', korean: '정인', english: 'Direct Resource', spanish: 'Recurso Directo',
    description: 'Elemento que produce al Day Master, polaridad opuesta. Madre, educación, protección, conocimiento.',
    lifeAspect: 'Madre, estudios, protección, sabiduría, salud' },
  IR: { key: 'IR', chinese: '偏印', korean: '편인', english: 'Indirect Resource', spanish: 'Recurso Indirecto',
    description: 'Elemento que produce al Day Master, misma polaridad. Conocimiento no convencional, intuición, soledad productiva.',
    lifeAspect: 'Intuición, conocimiento oculto, espiritualidad, madrastra' },
};

// Element production/control cycle
export const elementProduces: Record<Element, Element> = {
  Wood: 'Fire', Fire: 'Earth', Earth: 'Metal', Metal: 'Water', Water: 'Wood',
};
export const elementControls: Record<Element, Element> = {
  Wood: 'Earth', Fire: 'Metal', Earth: 'Water', Metal: 'Wood', Water: 'Fire',
};
export const elementProducedBy: Record<Element, Element> = {
  Wood: 'Water', Fire: 'Wood', Earth: 'Fire', Metal: 'Earth', Water: 'Metal',
};
export const elementControlledBy: Record<Element, Element> = {
  Wood: 'Metal', Fire: 'Water', Earth: 'Wood', Metal: 'Fire', Water: 'Earth',
};

// Calculate Ten God relationship
export function getTenGod(dayMasterElement: Element, dayMasterPolarity: Polarity, targetElement: Element, targetPolarity: Polarity): TenGodKey {
  const samePolarity = dayMasterPolarity === targetPolarity;
  if (targetElement === dayMasterElement) return samePolarity ? 'BW' : 'RW';
  if (targetElement === elementProduces[dayMasterElement]) return samePolarity ? 'EG' : 'HO';
  if (targetElement === elementControls[dayMasterElement]) return samePolarity ? 'IW' : 'DW';
  if (targetElement === elementControlledBy[dayMasterElement]) return samePolarity ? 'SK' : 'DO';
  if (targetElement === elementProducedBy[dayMasterElement]) return samePolarity ? 'IR' : 'DR';
  return 'BW';
}

// ---------- TWELVE STAGES OF ENERGY (十二運星 / 십이운성) ----------
export const twelveStages = [
  { name: '장생 (長生)', spanish: 'Nacimiento', meaning: 'Inicio de vida, energía fresca, nuevos comienzos llenos de potencial.' },
  { name: '목욕 (沐浴)', spanish: 'Baño', meaning: 'Purificación, vulnerabilidad, periodo de aprendizaje e inocencia.' },
  { name: '관대 (冠帶)', spanish: 'Vestimenta', meaning: 'Preparación, adquirir habilidades, listo para el mundo.' },
  { name: '건록 (建祿)', spanish: 'Prosperidad', meaning: 'Establecimiento, éxito temprano, independencia y confianza.' },
  { name: '제왕 (帝旺)', spanish: 'Emperador', meaning: 'Máximo poder, apogeo de fuerza, dominancia y liderazgo.' },
  { name: '쇠 (衰)',    spanish: 'Declive', meaning: 'Energía menguante, madurez, sabiduría adquirida por experiencia.' },
  { name: '병 (病)',    spanish: 'Enfermedad', meaning: 'Debilidad, introspección, necesidad de cuidado y reflexión.' },
  { name: '사 (死)',    spanish: 'Muerte', meaning: 'Fin de un ciclo, transformación, soltar lo viejo para renacer.' },
  { name: '묘 (墓)',    spanish: 'Tumba', meaning: 'Almacenamiento, tesoros ocultos, potencial latente guardado.' },
  { name: '절 (絕)',    spanish: 'Extinción', meaning: 'Vacío total, reset, momento antes de un nuevo ciclo.' },
  { name: '태 (胎)',    spanish: 'Concepción', meaning: 'Semilla plantada, nueva vida germinando, potencial futuro.' },
  { name: '양 (養)',    spanish: 'Nutrición', meaning: 'Gestación, crecimiento silencioso, preparación para nacer.' },
];

// Stage order for each Day Stem
// Starting stage index for Yang stems: Wood=寅(2), Fire=巳(5), Earth=巳(5), Metal=申(8), Water=亥(11)
// Yin stems count backwards
const yangStageStart: Record<Element, number> = { Wood: 11, Fire: 2, Earth: 2, Metal: 5, Water: 8 };

export function getEnergyStage(stemIndex: number, branchIndex: number): number {
  const stem = heavenlyStems[stemIndex];
  const startBranch = yangStageStart[stem.element];
  if (stem.polarity === 'Yang') {
    return (branchIndex - startBranch + 12) % 12;
  } else {
    return (startBranch - branchIndex + 12) % 12;
  }
}

// ---------- DAY MASTER DESCRIPTIONS ----------
export const dayMasterDescriptions: Record<number, { title: string; personality: string; strengths: string[]; weaknesses: string[]; career: string; love: string; health: string }> = {
  0: {
    title: '甲木 (Gap Mok) — El Gran Árbol',
    personality: 'Eres como un gran árbol: firme, recto, con raíces profundas y ramas que se extienden hacia el cielo. Tienes una moral inquebrantable, un fuerte sentido de justicia y una tendencia natural al liderazgo. Creces constantemente hacia arriba, buscando la luz.',
    strengths: ['Liderazgo natural y carisma', 'Integridad moral fuerte', 'Perseverancia y resiliencia', 'Visión a largo plazo', 'Capacidad de proteger a otros'],
    weaknesses: ['Terquedad e inflexibilidad', 'Dificultad para adaptarse a cambios', 'Orgullo excesivo', 'Tendencia a ser demasiado rígido'],
    career: 'Excelente en roles de liderazgo, gobierno, educación, derecho. Prosperas donde puedas crecer y guiar a otros.',
    love: 'En el amor eres leal y protector, pero necesitas aprender a ceder. Tu pareja ideal te complementa con flexibilidad y ternura.',
    health: 'Atención al hígado y al sistema nervioso. El estrés por rigidez puede afectar tu salud. La actividad física al aire libre te beneficia enormemente.',
  },
  1: {
    title: '乙木 (Eul Mok) — La Hierba Flexible',
    personality: 'Eres como la hierba o las flores: te doblas con el viento pero nunca te quiebras. Tu fortaleza reside en tu adaptabilidad y tu gracia. Donde otros se rompen, tú simplemente te ajustas y sigues creciendo. Eres diplomático, artístico y socialmente hábil.',
    strengths: ['Adaptabilidad extraordinaria', 'Gracia y diplomacia social', 'Talento artístico natural', 'Resiliencia suave pero poderosa', 'Capacidad de negociación'],
    weaknesses: ['Indecisión y dependencia', 'Tendencia a agradar demasiado', 'Falta de firmeza en decisiones', 'Puede ser manipulable'],
    career: 'Sobresales en arte, diseño, diplomacia, relaciones públicas, consejería. Tu encanto natural abre puertas.',
    love: 'Romántico y devoto. Necesitas una pareja fuerte que te dé seguridad sin sofocarte. Eres seductor natural.',
    health: 'Cuida tu hígado y vesícula. La ansiedad puede afectarte. Yoga y tai chi son ideales para ti.',
  },
  2: {
    title: '丙火 (Byeong Hwa) — El Sol Brillante',
    personality: 'Eres el sol: iluminas todo a tu alrededor con tu calidez, entusiasmo y carisma magnético. Tu energía es contagiosa y tu optimismo es inquebrantable. Donde entras, la oscuridad desaparece. Eres generoso, apasionado y naturalmente carismático.',
    strengths: ['Carisma magnético e irresistible', 'Generosidad sin límites', 'Optimismo contagioso', 'Energía vital poderosa', 'Capacidad de inspirar masas'],
    weaknesses: ['Impulsividad y temperamento explosivo', 'Tendencia a quemar energía rápidamente', 'Puede ser dominante sin notarlo', 'Necesidad excesiva de atención'],
    career: 'Liderazgo, entretenimiento, política, ventas, cualquier campo donde tu carisma brille. Eres un líder nato.',
    love: 'Apasionado e intenso. Tu amor es como el sol: cálido pero puede quemar. Necesitas una pareja que soporte tu intensidad.',
    health: 'Corazón y sistema circulatorio son tu punto sensible. Evita el exceso y aprende a descansar. El agua y la calma te equilibran.',
  },
  3: {
    title: '丁火 (Jeong Hwa) — La Llama de la Vela',
    personality: 'Eres como la llama de una vela: íntima, cálida, llena de luz suave. No necesitas alumbrar todo el mundo, solo iluminar tu espacio con profundidad y significado. Eres perceptivo, intuitivo y emocionalmente profundo. Tu calidez atrae a las almas que necesitan guía.',
    strengths: ['Intuición profunda y perceptiva', 'Calidez emocional genuina', 'Inteligencia refinada', 'Capacidad de iluminar problemas complejos', 'Elegancia natural'],
    weaknesses: ['Melancolía y preocupación excesiva', 'Tendencia a la inseguridad', 'Sensibilidad que se convierte en herida', 'Celos y posesividad'],
    career: 'Psicología, arte, investigación, escritura, cualquier trabajo que requiera profundidad e intuición.',
    love: 'Profundamente romántico y devoto. Tu amor es intenso pero necesitas sentirte seguro. La confianza es esencial.',
    health: 'Corazón e intestino delgado. El estrés emocional te afecta físicamente. La meditación es tu mejor medicina.',
  },
  4: {
    title: '戊土 (Mu To) — La Gran Montaña',
    personality: 'Eres la montaña: imponente, estable, confiable e inmutable. Tu presencia da seguridad a todos los que te rodean. Eres el pilar sobre el cual otros se apoyan. Tu fuerza es silenciosa pero absoluta. La paciencia es tu mayor virtud.',
    strengths: ['Estabilidad emocional inquebrantable', 'Confiabilidad absoluta', 'Generosidad protectora', 'Paciencia excepcional', 'Presencia imponente y respetada'],
    weaknesses: ['Terquedad extrema', 'Resistencia al cambio', 'Lentitud para actuar', 'Puede volverse aislado y distante'],
    career: 'Gestión, bienes raíces, banca, agricultura, cualquier campo que requiera estabilidad y confianza a largo plazo.',
    love: 'Leal hasta el final. Tu amor es protector y estable. Necesitas alguien que aprecie tu constancia y no la confunda con aburrimiento.',
    health: 'Estómago y sistema digestivo. La preocupación constante afecta tu digestión. Caminar en la naturaleza te sana.',
  },
  5: {
    title: '己土 (Gi To) — La Tierra Fértil',
    personality: 'Eres como la tierra fértil: nutritiva, acogedora, capaz de hacer crecer cualquier semilla que se plante en ti. Tu naturaleza es cuidadora y tu instinto maternal/paternal es poderoso. Absorbes y transformas, nutriendo todo lo que tocas.',
    strengths: ['Capacidad de nutrir y desarrollar a otros', 'Humildad genuina', 'Adaptabilidad terrenal', 'Pensamiento práctico', 'Generosidad callada pero constante'],
    weaknesses: ['Tendencia a preocuparse en exceso', 'Dificultad para decir no', 'Acumular problemas ajenos', 'Baja autoestima en momentos difíciles'],
    career: 'Educación, agricultura, gastronomía, cuidado de salud, recursos humanos. Todo donde nutrir y desarrollar sea clave.',
    love: 'Devoto y sacrificado. Tu amor es incondicional pero debes aprender a recibir tanto como das. Evita relaciones donde solo das.',
    health: 'Bazo y sistema linfático. La humedad y el exceso de preocupación te afectan. Alimentación equilibrada es esencial.',
  },
  6: {
    title: '庚金 (Gyeong Geum) — La Espada',
    personality: 'Eres la espada: cortante, preciso, valiente y decidido. Tu sentido de la justicia es absoluto y tu determinación, inquebrantable. No temes el conflicto cuando es necesario y tu lealtad es de acero. Eres un guerrero nato con un código de honor estricto.',
    strengths: ['Determinación de acero', 'Sentido de justicia absoluto', 'Valentía excepcional', 'Lealtad inquebrantable', 'Capacidad de tomar decisiones difíciles'],
    weaknesses: ['Frialdad emocional', 'Agresividad cuando se siente amenazado', 'Rigidez en sus principios', 'Dificultad para mostrar ternura'],
    career: 'Militar, derecho, cirugía, finanzas, ingeniería. Todo lo que requiera precisión, decisión y valentía.',
    love: 'Leal pero emocionalmente reservado. Tu pareja debe entender que tu amor se muestra con hechos, no con palabras.',
    health: 'Pulmones e intestino grueso. El aire puro y la respiración consciente son tu medicina. Evita ambientes tóxicos.',
  },
  7: {
    title: '辛金 (Sin Geum) — La Joya Pulida',
    personality: 'Eres como una joya preciosa: bella, refinada, única y valiosa. Tu sensibilidad es tu mayor don y tu estética es impecable. Tienes un gusto exquisito y un ojo para la belleza que otros envidian. Bajo tu superficie pulida hay una fortaleza sorprendente.',
    strengths: ['Sensibilidad artística excepcional', 'Elegancia y refinamiento natural', 'Mente aguda y perspicaz', 'Estándares altos de calidad', 'Belleza interior y exterior'],
    weaknesses: ['Perfeccionismo paralizante', 'Sensibilidad excesiva a las críticas', 'Tendencia a la melancolía', 'Puede ser vanidoso o superficial'],
    career: 'Joyería, moda, arte, cirugía estética, finanzas. Cualquier campo que requiera precisión y sentido estético.',
    love: 'Romántico y exigente. Buscas la perfección en el amor, lo que puede ser difícil. Aprende a amar las imperfecciones.',
    health: 'Pulmones y piel. Tu sensibilidad se refleja en tu piel. Cuida tu respiración y evita la contaminación.',
  },
  8: {
    title: '壬水 (Im Su) — El Gran Océano',
    personality: 'Eres el océano: vasto, profundo, misterioso y poderoso. Tu inteligencia es oceánica — profunda y sin límites aparentes. Tu adaptabilidad es total: puedes ser ola suave o tsunami destructor. Tu sabiduría viene de tus profundidades.',
    strengths: ['Inteligencia profunda y vasta', 'Adaptabilidad total', 'Visión estratégica excepcional', 'Carisma magnético', 'Capacidad de influir en masas'],
    weaknesses: ['Impredecibilidad emocional', 'Tendencia a la inestabilidad', 'Puede ser manipulador', 'Dificultad para comprometerse'],
    career: 'Negocios internacionales, filosofía, estrategia, transporte, comercio. Todo lo que fluya y conecte mundos.',
    love: 'Apasionado pero cambiante como las mareas. Necesitas una pareja que entienda tu profundidad y no tema tu intensidad.',
    health: 'Riñones y vejiga. El agua es tu elemento: bebe mucha, nada, vive cerca del agua. El frío excesivo te afecta.',
  },
  9: {
    title: '癸水 (Gye Su) — La Lluvia y el Rocío',
    personality: 'Eres la lluvia que nutre silenciosamente la tierra y el rocío que aparece con la primera luz. Tu poder no es obvio pero es vital. Sin ti, nada crece. Tu intuición es extraordinaria y tu sensibilidad percibe lo que otros ignoran. Eres el agua que se filtra suavemente a través de todo.',
    strengths: ['Intuición casi psíquica', 'Sensibilidad empática profunda', 'Inteligencia silenciosa pero aguda', 'Capacidad de nutrir sin ser notado', 'Espiritualidad natural'],
    weaknesses: ['Inseguridad y dudas constantes', 'Tendencia a la melancolía profunda', 'Pasividad excesiva', 'Dificultad para hacerse escuchar'],
    career: 'Investigación, espiritualidad, psicología, enfermería, arte. Todo lo que requiera profundidad invisible.',
    love: 'Profundamente sensible y devoto. Tu amor es silencioso pero omnipresente. Necesitas alguien que vea tu profundidad.',
    health: 'Riñones y sistema reproductivo. El agua tibia, la meditación y el descanso profundo son tus aliados.',
  },
};

// ---------- PILLAR LIFE AREAS ----------
export const pillarAreas = {
  year: { korean: '년주 (年柱)', name: 'Pilar del Año', ages: '0-15 años', aspect: 'Ancestros, infancia, imagen social, abuelos, raíces familiares', description: 'Representa tus raíces, herencia familiar, tu infancia y cómo te percibe la sociedad en general. Es la energía que heredas de tus ancestros.' },
  month: { korean: '월주 (月柱)', name: 'Pilar del Mes', ages: '16-32 años', aspect: 'Padres, carrera, juventud, logros, entorno social', description: 'Gobierna tu vida profesional, la relación con tus padres, y la energía dominante de tu juventud y vida adulta temprana. Es el pilar más importante para la carrera.' },
  day: { korean: '일주 (日柱)', name: 'Pilar del Día', ages: '33-48 años', aspect: 'Tu yo verdadero, cónyuge, madurez, relación de pareja', description: 'El pilar más importante: el Tronco Celeste del Día (Day Master/일간) eres TÚ. La Rama Terrestre representa a tu cónyuge y la calidad de tu relación.' },
  hour: { korean: '시주 (時柱)', name: 'Pilar de la Hora', ages: '49+ años', aspect: 'Hijos, mundo interior, vejez, legado, espiritualidad', description: 'Representa tu mundo interno, tus hijos, tu vejez y el legado que dejarás. También revela tus deseos más ocultos y tu espiritualidad.' },
};

// ---------- ELEMENT BALANCE DESCRIPTIONS ----------
export const elementDescriptions: Record<Element, { strong: string; weak: string; balanced: string; bodyPart: string; emotion: string; season: string }> = {
  Wood: {
    strong: 'Mucha Madera indica exceso de crecimiento, ambición descontrolada, ira frecuente. Puede manifestarse como terquedad e impaciencia. Necesitas Metal para podar y dar forma.',
    weak: 'Poca Madera indica falta de dirección, indecisión, dificultad para crecer y avanzar. Necesitas Agua para nutrir tu crecimiento y encontrar tu propósito.',
    balanced: 'Madera equilibrada te da visión clara, crecimiento orgánico, benevolencia y la capacidad de planificar a largo plazo.',
    bodyPart: 'Hígado, vesícula biliar, ojos, tendones',
    emotion: 'Ira (exceso), indecisión (deficiencia), benevolencia (equilibrio)',
    season: 'Primavera',
  },
  Fire: {
    strong: 'Mucho Fuego indica exceso de pasión, impulsividad, ansiedad y temperamento volátil. Puede quemar relaciones y agotar tu energía. Necesitas Agua para refrescarte.',
    weak: 'Poco Fuego indica falta de pasión, frialdad emocional, falta de motivación y alegría. Necesitas Madera para alimentar tu llama interior.',
    balanced: 'Fuego equilibrado te da carisma, alegría genuina, pasión controlada y la capacidad de iluminar a otros sin quemarte.',
    bodyPart: 'Corazón, intestino delgado, lengua, vasos sanguíneos',
    emotion: 'Alegría excesiva/manía (exceso), depresión (deficiencia), alegría genuina (equilibrio)',
    season: 'Verano',
  },
  Earth: {
    strong: 'Mucha Tierra indica exceso de preocupación, terquedad, estancamiento y tendencia a acumular. Puede hacer que te sientas pesado y atrapado. Necesitas Madera para moverte.',
    weak: 'Poca Tierra indica inestabilidad, falta de centro, dificultad para sentirse anclado. Necesitas Fuego para crear más tierra y encontrar tu centro.',
    balanced: 'Tierra equilibrada te da estabilidad emocional, confiabilidad, generosidad y la capacidad de ser el centro estable para otros.',
    bodyPart: 'Estómago, bazo, boca, músculos',
    emotion: 'Preocupación (exceso), inseguridad (deficiencia), compasión (equilibrio)',
    season: 'Cambio de estaciones',
  },
  Metal: {
    strong: 'Mucho Metal indica rigidez, frialdad, juicio excesivo y tendencia a cortar relaciones. Puede hacerte inflexible y distante. Necesitas Fuego para suavizarte.',
    weak: 'Poco Metal indica falta de estructura, indisciplina, dificultad para tomar decisiones y límites débiles. Necesitas Tierra para fortalecer tu estructura.',
    balanced: 'Metal equilibrado te da claridad mental, justicia, disciplina sana y la capacidad de tomar decisiones precisas.',
    bodyPart: 'Pulmones, intestino grueso, nariz, piel',
    emotion: 'Tristeza (exceso), falta de límites (deficiencia), justicia (equilibrio)',
    season: 'Otoño',
  },
  Water: {
    strong: 'Mucha Agua indica exceso de emociones, miedos, indecisión y tendencia a dejarse llevar. Puede hacerte impredecible e inestable. Necesitas Tierra para contener el flujo.',
    weak: 'Poca Agua indica falta de flexibilidad, rigidez mental, dificultad para adaptarse y conectar con las emociones. Necesitas Metal para generar más agua.',
    balanced: 'Agua equilibrada te da sabiduría profunda, intuición aguda, adaptabilidad y la capacidad de fluir con los cambios de la vida.',
    bodyPart: 'Riñones, vejiga, oídos, huesos',
    emotion: 'Miedo (exceso), temeridad (deficiencia), sabiduría (equilibrio)',
    season: 'Invierno',
  },
};

// ---------- LUCK CYCLE (대운) DESCRIPTIONS ----------
export const luckCycleElementMeaning: Record<Element, string> = {
  Wood: 'Este período trae crecimiento, expansión y nuevos comienzos. Es tiempo de plantar semillas, iniciar proyectos y expandir tu visión. La energía de la Madera te impulsa hacia arriba y hacia adelante.',
  Fire: 'Este período trae pasión, visibilidad y reconocimiento. Es tiempo de brillar, expresarte y ser visto. La energía del Fuego ilumina tu camino y atrae atención hacia tus talentos.',
  Earth: 'Este período trae estabilidad, consolidación y nutrición. Es tiempo de construir bases sólidas, estabilizar tus finanzas y fortalecer relaciones. La Tierra te ancla y te da seguridad.',
  Metal: 'Este período trae disciplina, estructura y cosecha. Es tiempo de cortar lo innecesario, organizar tu vida y cosechar los frutos de tu esfuerzo. El Metal te da claridad y precisión.',
  Water: 'Este período trae sabiduría, flujo y transformación. Es tiempo de aprender, adaptarte y fluir con los cambios. El Agua te da profundidad y la capacidad de navegar lo desconocido.',
};
