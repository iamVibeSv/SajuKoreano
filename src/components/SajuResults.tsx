import { useState } from 'react';
import {
  ArrowLeft, Printer, ChevronDown, ChevronUp,
  Compass, Heart, Briefcase, Brain, Activity,
  Star, Shield, Flame, TrendingUp, BarChart3,
  Sparkles, Users, Swords, Moon
} from 'lucide-react';
import type { SajuChart } from '../utils/sajuCalculations';
import {
  countElements, countYinYang, calculateTenGods,
  calculateLuckPillars, getMissingElements, getDominantElement,
  getFavorableElements, findBranchInteractions, findSpecialStars,
} from '../utils/sajuCalculations';
import {
  heavenlyStems, earthlyBranches, tenGods,
  elementKorean, elementEmoji, elementColor, elementBg, elementBorder,
  elementDescriptions, dayMasterDescriptions, pillarAreas,
  twelveStages, getEnergyStage, luckCycleElementMeaning,
  elementControls,
  type Element, type TenGodKey,
} from '../data/sajuData';

interface Props {
  chart: SajuChart;
  onBack: () => void;
}

type Tab = 'pillars' | 'daymaster' | 'elements' | 'tengods' | 'luck' | 'stars' | 'life';

const tabList: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'pillars', label: 'Cuatro Pilares', icon: <Compass className="w-4 h-4" /> },
  { id: 'daymaster', label: 'Day Master', icon: <Brain className="w-4 h-4" /> },
  { id: 'elements', label: 'Cinco Elementos', icon: <Flame className="w-4 h-4" /> },
  { id: 'tengods', label: 'Diez Dioses', icon: <Users className="w-4 h-4" /> },
  { id: 'luck', label: 'Ciclos de Suerte', icon: <TrendingUp className="w-4 h-4" /> },
  { id: 'stars', label: 'Estrellas & Relaciones', icon: <Star className="w-4 h-4" /> },
  { id: 'life', label: 'Lectura de Vida', icon: <Heart className="w-4 h-4" /> },
];

export default function SajuResults({ chart, onBack }: Props) {
  const [tab, setTab] = useState<Tab>('pillars');

  const dm = heavenlyStems[chart.dayPillar.stem];
  const dmDesc = dayMasterDescriptions[chart.dayPillar.stem];
  const elements = countElements(chart);
  const yinYang = countYinYang(chart);
  const tg = calculateTenGods(chart);
  const luckPillars = calculateLuckPillars(chart);
  const missing = getMissingElements(elements);
  const dominant = getDominantElement(elements);
  const favorable = getFavorableElements(dm.element, elements);
  const interactions = findBranchInteractions(chart);
  const specialStars = findSpecialStars(chart);

  const pillars = [
    { key: 'year' as const, pillar: chart.yearPillar, stemGod: tg.yearStem, branchGod: tg.yearBranch },
    { key: 'month' as const, pillar: chart.monthPillar, stemGod: tg.monthStem, branchGod: tg.monthBranch },
    { key: 'day' as const, pillar: chart.dayPillar, stemGod: null, branchGod: tg.dayBranch },
    { key: 'hour' as const, pillar: chart.hourPillar, stemGod: tg.hourStem, branchGod: tg.hourBranch },
  ];

  const formatDate = (d: string) => { const [y, m, day] = d.split('-'); return `${day}/${m}/${y}`; };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="sticky top-0 z-50 glass border-b border-saju-900/50 no-print">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2 text-saju-500 hover:text-white transition-colors font-sans text-sm">
            <ArrowLeft className="w-4 h-4" /> Nueva Consulta
          </button>
          <h1 className="font-serif-kr text-lg gold-text font-bold hidden sm:block">사주 · Saju</h1>
          <button onClick={() => window.print()} className="flex items-center gap-2 text-saju-500 hover:text-white transition-colors font-sans text-sm">
            <Printer className="w-4 h-4" /> Imprimir
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 pt-6">
        {/* Profile Summary */}
        <div className="glass rounded-2xl p-6 mb-6 anim-fade-in-up">
          <div className="flex flex-col md:flex-row items-center gap-5">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-saju-600 to-saju-400 flex items-center justify-center shadow-lg shadow-saju-600/30 anim-glow border-2 border-gold-400/30">
              <span className="font-serif-kr text-3xl font-black text-white">{dm.chinese}</span>
            </div>
            <div className="text-center md:text-left flex-1">
              <h2 className="font-serif-kr text-2xl md:text-3xl font-bold text-white mb-1">{dmDesc.title}</h2>
              <p className="text-saju-400 font-sans text-sm">
                {formatDate(chart.birthDate)} · {chart.birthTime} hrs · {chart.gender === 'M' ? 'Masculino' : 'Femenino'}
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-3">
                <Badge label="Day Master" value={`${dm.chinese} ${dm.korean} ${elementEmoji[dm.element]}`} color={elementColor[dm.element]} />
                <Badge label="Elemento" value={elementKorean[dm.element]} color={elementColor[dm.element]} />
                <Badge label="Polaridad" value={dm.polarity === 'Yang' ? '☀ Yang' : '☽ Yin'} color={dm.polarity === 'Yang' ? '#fbbf24' : '#818cf8'} />
                <Badge label="Animal Año" value={`${earthlyBranches[chart.yearPillar.branch].animalEmoji} ${earthlyBranches[chart.yearPillar.branch].animal}`} color="#94a3b8" />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6 no-print overflow-x-auto">
          <div className="flex gap-1.5 pb-2 min-w-max">
            {tabList.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-sans text-xs whitespace-nowrap transition-all ${
                  tab === t.id ? 'bg-saju-600 text-white shadow-md shadow-saju-600/30' : 'bg-ink-700/60 text-saju-500 hover:text-white hover:bg-ink-600'
                }`}>
                {t.icon}{t.label}
              </button>
            ))}
          </div>
        </div>

        {/* ===== TAB: FOUR PILLARS ===== */}
        {tab === 'pillars' && (
          <div className="space-y-6 anim-fade-in">
            <SectionTitle icon={<Compass className="w-5 h-5 text-gold-400" />} title="Los Cuatro Pilares (사주)" subtitle="Cada pilar revela un aspecto diferente de tu vida. El Tronco Celeste (arriba) y la Rama Terrestre (abajo) forman cada pilar." />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {pillars.map(({ key, pillar, stemGod, branchGod }, i) => {
                const stem = heavenlyStems[pillar.stem];
                const branch = earthlyBranches[pillar.branch];
                const area = pillarAreas[key];
                const stageIdx = getEnergyStage(pillar.stem, pillar.branch);
                const stage = twelveStages[stageIdx];
                return (
                  <div key={key} className={`glass-card rounded-xl p-4 text-center anim-fade-in-up delay-${i + 1}`}>
                    <p className="text-saju-500 text-[10px] font-sans uppercase tracking-widest mb-1">{area.korean}</p>
                    <p className="text-saju-400 text-xs font-sans mb-3">{area.ages}</p>
                    {/* Stem */}
                    <div className={`rounded-lg p-3 mb-2 ${elementBg[stem.element]} border ${elementBorder[stem.element]}`}>
                      <p className="font-serif-kr text-3xl font-black" style={{ color: elementColor[stem.element] }}>{stem.chinese}</p>
                      <p className="text-xs font-sans text-saju-300 mt-1">{stem.korean} · {stem.romanized}</p>
                      <p className="text-[10px] font-sans mt-0.5" style={{ color: elementColor[stem.element] }}>
                        {elementEmoji[stem.element]} {elementKorean[stem.element]} · {stem.polarity}
                      </p>
                      {stemGod && (
                        <p className="text-[10px] font-sans text-gold-400 mt-1 font-medium">
                          {tenGods[stemGod].korean} ({tenGods[stemGod].spanish})
                        </p>
                      )}
                      {key === 'day' && <p className="text-[10px] text-gold-300 font-bold mt-1">★ DAY MASTER ★</p>}
                    </div>
                    {/* Branch */}
                    <div className={`rounded-lg p-3 ${elementBg[branch.element]} border ${elementBorder[branch.element]}`}>
                      <p className="text-2xl mb-1">{branch.animalEmoji}</p>
                      <p className="font-serif-kr text-2xl font-black" style={{ color: elementColor[branch.element] }}>{branch.chinese}</p>
                      <p className="text-xs font-sans text-saju-300 mt-1">{branch.korean} · {branch.animal}</p>
                      <p className="text-[10px] font-sans mt-0.5" style={{ color: elementColor[branch.element] }}>
                        {elementEmoji[branch.element]} {elementKorean[branch.element]} · {branch.polarity}
                      </p>
                      {branchGod && (
                        <p className="text-[10px] font-sans text-gold-400 mt-1 font-medium">
                          {tenGods[branchGod].korean} ({tenGods[branchGod].spanish})
                        </p>
                      )}
                    </div>
                    {/* Hidden Stems */}
                    <div className="mt-2">
                      <p className="text-[9px] text-saju-600 font-sans">Troncos Ocultos:</p>
                      <div className="flex justify-center gap-1 mt-1">
                        {branch.hiddenStems.map((hs, j) => {
                          const h = heavenlyStems[hs];
                          return <span key={j} className="text-xs px-1.5 py-0.5 rounded" style={{ background: elementColor[h.element] + '20', color: elementColor[h.element] }}>{h.chinese}</span>;
                        })}
                      </div>
                    </div>
                    {/* Energy Stage */}
                    <p className="text-[10px] text-saju-500 font-sans mt-2">{stage.name} — {stage.spanish}</p>
                  </div>
                );
              })}
            </div>

            {/* Pillar Meanings */}
            <div className="grid gap-3 md:grid-cols-2">
              {(['year', 'month', 'day', 'hour'] as const).map((key, i) => {
                const area = pillarAreas[key];
                return (
                  <div key={key} className={`glass-card rounded-xl p-4 anim-fade-in-up delay-${i + 5}`}>
                    <h4 className="font-serif-kr text-sm font-bold text-white mb-1">{area.name} ({area.korean})</h4>
                    <p className="text-saju-400 text-xs font-sans mb-1">{area.ages} — {area.aspect}</p>
                    <p className="text-saju-300 text-xs font-sans leading-relaxed">{area.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ===== TAB: DAY MASTER ===== */}
        {tab === 'daymaster' && (
          <div className="space-y-5 anim-fade-in">
            <SectionTitle icon={<Brain className="w-5 h-5 text-gold-400" />} title={`Tu Day Master: ${dmDesc.title}`} subtitle="El Tronco Celeste del Pilar del Día (일간) es la representación de tu yo más esencial — tu identidad fundamental." />

            <div className="glass-card rounded-xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg" style={{ background: elementColor[dm.element] + '30', border: `2px solid ${elementColor[dm.element]}` }}>
                  <span className="font-serif-kr text-3xl font-black" style={{ color: elementColor[dm.element] }}>{dm.chinese}</span>
                </div>
                <div>
                  <h3 className="font-serif-kr text-lg font-bold text-white">{dm.chinese} {dm.korean} — {dm.romanized}</h3>
                  <p className="text-sm font-sans" style={{ color: elementColor[dm.element] }}>{elementEmoji[dm.element]} {elementKorean[dm.element]} · {dm.polarity}</p>
                </div>
              </div>
              <p className="font-sans text-saju-200 text-sm leading-relaxed mb-4">{dmDesc.personality}</p>
              <p className="text-saju-400 text-xs font-sans italic">"{dm.meaning}"</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <InfoCard title="✦ Fortalezas" items={dmDesc.strengths} color="text-green-400" />
              <InfoCard title="⚡ Debilidades" items={dmDesc.weaknesses} color="text-red-400" />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <MiniCard icon={<Briefcase className="w-4 h-4 text-gold-400" />} title="Carrera" text={dmDesc.career} />
              <MiniCard icon={<Heart className="w-4 h-4 text-pink-400" />} title="Amor" text={dmDesc.love} />
              <MiniCard icon={<Activity className="w-4 h-4 text-green-400" />} title="Salud" text={dmDesc.health} />
            </div>
          </div>
        )}

        {/* ===== TAB: FIVE ELEMENTS ===== */}
        {tab === 'elements' && (
          <div className="space-y-5 anim-fade-in">
            <SectionTitle icon={<Flame className="w-5 h-5 text-gold-400" />} title="Balance de los Cinco Elementos (오행)" subtitle="El equilibrio de Madera, Fuego, Tierra, Metal y Agua determina tu salud, personalidad y fortuna." />

            {/* Element bars */}
            <div className="glass-card rounded-xl p-6">
              <div className="space-y-4">
                {(['Wood', 'Fire', 'Earth', 'Metal', 'Water'] as Element[]).map(el => {
                  const total = Object.values(elements).reduce((a, b) => a + b, 0);
                  const pct = total > 0 ? Math.round((elements[el] / total) * 100) : 0;
                  const desc = elementDescriptions[el];
                  const status = pct > 30 ? 'strong' : pct < 10 ? 'weak' : 'balanced';
                  return (
                    <div key={el}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-sans text-sm font-medium" style={{ color: elementColor[el] }}>
                          {elementEmoji[el]} {elementKorean[el]}
                        </span>
                        <span className="font-sans text-xs text-saju-400">{elements[el].toFixed(1)} pts ({pct}%)</span>
                      </div>
                      <div className="w-full h-3 bg-ink-800 rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${pct}%`, backgroundColor: elementColor[el] }} />
                      </div>
                      <p className="text-saju-500 text-[10px] font-sans mt-1">{desc[status]}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Yin Yang */}
            <div className="glass-card rounded-xl p-5">
              <h4 className="font-serif-kr text-sm font-bold text-white mb-3 flex items-center gap-2">
                <Moon className="w-4 h-4 text-saju-400" /> Balance Yin-Yang (음양)
              </h4>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex justify-between text-xs font-sans mb-1">
                    <span className="text-gold-400">☀ Yang: {yinYang.yang}</span>
                    <span className="text-indigo-400">☽ Yin: {yinYang.yin}</span>
                  </div>
                  <div className="w-full h-3 bg-ink-800 rounded-full overflow-hidden flex">
                    <div className="h-full bg-gold-500 rounded-l-full" style={{ width: `${(yinYang.yang / (yinYang.yang + yinYang.yin)) * 100}%` }} />
                    <div className="h-full bg-indigo-500 rounded-r-full flex-1" />
                  </div>
                </div>
              </div>
              <p className="text-saju-400 text-xs font-sans mt-2 leading-relaxed">
                {yinYang.yang > yinYang.yin
                  ? 'Predomina Yang: energía activa, extrovertida y dinámica. Tiendes a la acción, el liderazgo y la expresión directa.'
                  : yinYang.yin > yinYang.yang
                  ? 'Predomina Yin: energía receptiva, introspectiva y reflexiva. Tu fuerza reside en la observación, la paciencia y la profundidad.'
                  : 'Yin y Yang equilibrados: posees una armonía rara entre acción y reflexión, lo que te da gran versatilidad y sabiduría.'}
              </p>
            </div>

            {/* Favorable / Unfavorable */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="glass-card rounded-xl p-5">
                <h4 className="font-serif-kr text-sm font-bold text-green-400 mb-2">✦ Elementos Favorables</h4>
                <div className="flex flex-wrap gap-2 mb-2">
                  {favorable.favorable.map(el => (
                    <span key={el} className="text-sm px-3 py-1.5 rounded-lg font-sans font-medium" style={{ background: elementColor[el] + '20', color: elementColor[el], border: `1px solid ${elementColor[el]}40` }}>
                      {elementEmoji[el]} {elementKorean[el]}
                    </span>
                  ))}
                </div>
                <p className="text-saju-400 text-xs font-sans">Busca estos elementos en tu entorno, colores de ropa, alimentos y actividades para potenciar tu suerte.</p>
              </div>
              <div className="glass-card rounded-xl p-5">
                <h4 className="font-serif-kr text-sm font-bold text-red-400 mb-2">⚠ Elementos Desfavorables</h4>
                <div className="flex flex-wrap gap-2 mb-2">
                  {favorable.unfavorable.map(el => (
                    <span key={el} className="text-sm px-3 py-1.5 rounded-lg font-sans font-medium" style={{ background: elementColor[el] + '15', color: elementColor[el], border: `1px solid ${elementColor[el]}30` }}>
                      {elementEmoji[el]} {elementKorean[el]}
                    </span>
                  ))}
                </div>
                <p className="text-saju-400 text-xs font-sans">Estos elementos pueden desequilibrarte. No los evites completamente, pero sé consciente de su influencia.</p>
              </div>
            </div>

            {/* Missing / Dominant */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="glass-card rounded-xl p-5">
                <h4 className="font-serif-kr text-sm font-bold text-gold-400 mb-2">🏆 Elemento Dominante</h4>
                <span className="text-lg px-3 py-1.5 rounded-lg font-sans font-bold inline-block" style={{ background: elementColor[dominant] + '20', color: elementColor[dominant] }}>
                  {elementEmoji[dominant]} {elementKorean[dominant]}
                </span>
                <p className="text-saju-400 text-xs font-sans mt-2">{elementDescriptions[dominant].balanced}</p>
              </div>
              <div className="glass-card rounded-xl p-5">
                <h4 className="font-serif-kr text-sm font-bold text-orange-400 mb-2">❌ Elementos Ausentes o Débiles</h4>
                {missing.length > 0 ? (
                  <>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {missing.map(el => (
                        <span key={el} className="text-sm px-3 py-1.5 rounded-lg font-sans font-medium opacity-60" style={{ background: elementColor[el] + '10', color: elementColor[el] }}>
                          {elementEmoji[el]} {elementKorean[el]}
                        </span>
                      ))}
                    </div>
                    {missing.map(el => <p key={el} className="text-saju-400 text-xs font-sans">{elementDescriptions[el].weak}</p>)}
                  </>
                ) : (
                  <p className="text-saju-400 text-xs font-sans">¡Todos los elementos están presentes en tu carta! Esto indica un potencial de equilibrio natural.</p>
                )}
              </div>
            </div>

            {/* Body / Health */}
            <div className="glass-card rounded-xl p-5">
              <h4 className="font-serif-kr text-sm font-bold text-white mb-3">🏥 Mapa de Salud Elemental</h4>
              <div className="grid gap-3 md:grid-cols-5">
                {(['Wood', 'Fire', 'Earth', 'Metal', 'Water'] as Element[]).map(el => (
                  <div key={el} className="text-center">
                    <span className="text-lg">{elementEmoji[el]}</span>
                    <p className="text-xs font-sans font-medium mt-1" style={{ color: elementColor[el] }}>{elementKorean[el]}</p>
                    <p className="text-[10px] text-saju-400 font-sans mt-0.5">{elementDescriptions[el].bodyPart}</p>
                    <p className="text-[10px] text-saju-500 font-sans">{elementDescriptions[el].emotion}</p>
                    <p className="text-[10px] text-saju-600 font-sans">{elementDescriptions[el].season}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===== TAB: TEN GODS ===== */}
        {tab === 'tengods' && (
          <div className="space-y-5 anim-fade-in">
            <SectionTitle icon={<Users className="w-5 h-5 text-gold-400" />} title="Los Diez Dioses (십성 / 十神)" subtitle="Los Diez Dioses describen las relaciones entre tu Day Master y cada elemento de tu carta. Revelan cómo interactúas con la vida." />

            {/* Gods in chart */}
            <div className="glass-card rounded-xl p-5">
              <h4 className="font-serif-kr text-sm font-bold text-white mb-3">Diez Dioses en tu Carta</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {pillars.map(({ key, stemGod, branchGod }) => (
                  <div key={key} className="text-center bg-ink-800/50 rounded-lg p-3">
                    <p className="text-saju-500 text-[10px] font-sans uppercase tracking-wider mb-2">{pillarAreas[key].name}</p>
                    {stemGod && <GodBadge godKey={stemGod} label="Tronco" />}
                    {key === 'day' && <p className="text-[10px] text-gold-300 font-bold my-1">★ Day Master ★</p>}
                    <GodBadge godKey={branchGod} label="Rama" />
                  </div>
                ))}
              </div>
            </div>

            {/* Ten Gods reference */}
            <div className="grid gap-3 md:grid-cols-2">
              {(Object.keys(tenGods) as TenGodKey[]).map(key => {
                const g = tenGods[key];
                return (
                  <ExpandableCard key={key} title={`${g.chinese} ${g.korean} — ${g.spanish}`} subtitle={g.english}>
                    <p className="text-saju-300 text-xs font-sans leading-relaxed mb-2">{g.description}</p>
                    <p className="text-saju-500 text-[10px] font-sans">📌 Aspecto de vida: {g.lifeAspect}</p>
                  </ExpandableCard>
                );
              })}
            </div>
          </div>
        )}

        {/* ===== TAB: LUCK CYCLES ===== */}
        {tab === 'luck' && (
          <div className="space-y-5 anim-fade-in">
            <SectionTitle icon={<TrendingUp className="w-5 h-5 text-gold-400" />} title="Ciclos de Suerte — 대운 (Daeun)" subtitle="Tu vida se divide en ciclos de 10 años, cada uno gobernado por un Tronco y Rama diferentes. Estos ciclos determinan las oportunidades y desafíos de cada etapa." />

            <div className="overflow-x-auto">
              <div className="flex gap-3 min-w-max pb-2">
                {luckPillars.map((lp, i) => {
                  const stem = heavenlyStems[lp.stem];
                  const branch = earthlyBranches[lp.branch];
                  const now = new Date();
                  const birthYear = parseInt(chart.birthDate.split('-')[0]);
                  const currentAge = now.getFullYear() - birthYear;
                  const isCurrent = currentAge >= lp.startAge && currentAge <= lp.endAge;
                  return (
                    <div key={i} className={`glass-card rounded-xl p-4 text-center min-w-[140px] ${isCurrent ? 'ring-2 ring-gold-400/50 shadow-lg shadow-gold-400/10' : ''}`}>
                      {isCurrent && <p className="text-[10px] text-gold-400 font-sans font-bold mb-1">▶ ACTUAL</p>}
                      <p className="text-saju-500 text-[10px] font-sans">Edad {lp.startAge}-{lp.endAge}</p>
                      <div className="my-2">
                        <span className="font-serif-kr text-2xl font-black" style={{ color: elementColor[stem.element] }}>{stem.chinese}</span>
                        <span className="font-serif-kr text-2xl font-black ml-1" style={{ color: elementColor[branch.element] }}>{branch.chinese}</span>
                      </div>
                      <p className="text-xs font-sans text-saju-300">{stem.korean}{branch.korean}</p>
                      <p className="text-[10px] font-sans" style={{ color: elementColor[stem.element] }}>{elementEmoji[stem.element]} {elementKorean[stem.element]}</p>
                      <p className="text-lg mt-1">{branch.animalEmoji}</p>
                      <p className="text-[10px] text-saju-400 font-sans">{branch.animal}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Current cycle detail */}
            {(() => {
              const birthYear = parseInt(chart.birthDate.split('-')[0]);
              const currentAge = new Date().getFullYear() - birthYear;
              const current = luckPillars.find(lp => currentAge >= lp.startAge && currentAge <= lp.endAge);
              if (!current) return null;
              const stem = heavenlyStems[current.stem];
              const branch = earthlyBranches[current.branch];
              return (
                <div className="glass-card rounded-xl p-6">
                  <h4 className="font-serif-kr text-lg font-bold text-gold-400 mb-3">
                    Tu Ciclo Actual: {stem.chinese}{branch.chinese} ({stem.korean}{branch.korean}) — Edad {current.startAge} a {current.endAge}
                  </h4>
                  <p className="text-saju-300 text-sm font-sans leading-relaxed mb-3">{luckCycleElementMeaning[stem.element]}</p>
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="bg-ink-800/50 rounded-lg p-3">
                      <p className="text-xs font-sans text-saju-400 mb-1">Energía del Tronco</p>
                      <p className="text-sm font-sans" style={{ color: elementColor[stem.element] }}>{elementEmoji[stem.element]} {stem.meaning}</p>
                    </div>
                    <div className="bg-ink-800/50 rounded-lg p-3">
                      <p className="text-xs font-sans text-saju-400 mb-1">Energía de la Rama</p>
                      <p className="text-sm font-sans" style={{ color: elementColor[branch.element] }}>{branch.animalEmoji} {branch.animal} — {elementKorean[branch.element]}</p>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* ===== TAB: STARS & INTERACTIONS ===== */}
        {tab === 'stars' && (
          <div className="space-y-5 anim-fade-in">
            <SectionTitle icon={<Star className="w-5 h-5 text-gold-400" />} title="Estrellas Especiales (신살) e Interacciones" subtitle="Las estrellas especiales revelan talentos, protecciones y desafíos únicos. Las interacciones entre ramas muestran dinámicas internas." />

            {/* Special Stars */}
            <div className="space-y-3">
              <h4 className="font-serif-kr text-sm font-bold text-white flex items-center gap-2"><Sparkles className="w-4 h-4 text-gold-400" /> Estrellas Especiales en tu Carta</h4>
              {specialStars.map((star, i) => (
                <div key={i} className={`glass-card rounded-xl p-4 border-l-4 ${star.positive ? 'border-l-green-500' : 'border-l-red-500'}`}>
                  <div className="flex items-start gap-3">
                    <span className="text-lg">{star.positive ? '⭐' : '⚠️'}</span>
                    <div>
                      <h5 className="font-serif-kr text-sm font-bold text-white">{star.name}</h5>
                      {star.korean && <p className="text-saju-500 text-[10px] font-sans">{star.korean}</p>}
                      <p className="text-saju-300 text-xs font-sans leading-relaxed mt-1">{star.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Branch Interactions */}
            <div className="space-y-3">
              <h4 className="font-serif-kr text-sm font-bold text-white flex items-center gap-2"><Swords className="w-4 h-4 text-saju-400" /> Interacciones entre Ramas Terrestres</h4>
              {interactions.length > 0 ? (
                interactions.map((inter, i) => (
                  <div key={i} className={`glass-card rounded-xl p-4 border-l-4 ${inter.type === 'combination' ? 'border-l-green-500' : 'border-l-red-500'}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs px-2 py-0.5 rounded-full font-sans font-medium" style={{
                        background: inter.type === 'combination' ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)',
                        color: inter.type === 'combination' ? '#4ade80' : '#f87171',
                      }}>
                        {inter.type === 'combination' ? '🤝 Combinación' : '⚔️ Choque'}
                      </span>
                      <span className="text-xs font-sans text-saju-400">
                        {earthlyBranches[inter.branches[0]].animalEmoji} {earthlyBranches[inter.branches[0]].animal} ↔ {earthlyBranches[inter.branches[1]].animalEmoji} {earthlyBranches[inter.branches[1]].animal}
                      </span>
                    </div>
                    <p className="text-saju-300 text-xs font-sans leading-relaxed">{inter.description}</p>
                  </div>
                ))
              ) : (
                <div className="glass-card rounded-xl p-4 text-center">
                  <p className="text-saju-400 text-sm font-sans">No se detectaron combinaciones ni choques principales entre tus ramas. Esto indica fluidez y menor conflicto interno.</p>
                </div>
              )}
            </div>

            {/* Twelve Stages */}
            <div className="glass-card rounded-xl p-5">
              <h4 className="font-serif-kr text-sm font-bold text-white mb-3 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-saju-400" /> 12 Etapas de Energía (십이운성) en tus Pilares
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {pillars.map(({ key, pillar }) => {
                  const stageIdx = getEnergyStage(pillar.stem, pillar.branch);
                  const stage = twelveStages[stageIdx];
                  return (
                    <div key={key} className="bg-ink-800/50 rounded-lg p-3 text-center">
                      <p className="text-saju-500 text-[10px] font-sans uppercase">{pillarAreas[key].name}</p>
                      <p className="font-serif-kr text-sm font-bold text-gold-400 mt-1">{stage.name}</p>
                      <p className="text-saju-300 text-xs font-sans">{stage.spanish}</p>
                      <p className="text-saju-400 text-[10px] font-sans mt-1 leading-relaxed">{stage.meaning}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ===== TAB: LIFE READING ===== */}
        {tab === 'life' && (
          <div className="space-y-5 anim-fade-in">
            <SectionTitle icon={<Heart className="w-5 h-5 text-gold-400" />} title="Lectura Integral de Vida" subtitle="Una síntesis completa de tu carta Saju aplicada a cada aspecto de tu vida." />

            {/* Career */}
            <LifeSection emoji="💼" title="Carrera y Propósito Profesional">
              <p className="text-saju-300 text-sm font-sans leading-relaxed mb-2">{dmDesc.career}</p>
              <p className="text-saju-400 text-xs font-sans leading-relaxed">
                Tu Pilar del Mes ({heavenlyStems[chart.monthPillar.stem].chinese}{earthlyBranches[chart.monthPillar.branch].chinese}) gobierna tu carrera.
                Con {tenGods[tg.monthStem].spanish} ({tenGods[tg.monthStem].korean}) como energía de tu mes, tu enfoque profesional se orienta hacia: {tenGods[tg.monthStem].lifeAspect}.
              </p>
            </LifeSection>

            {/* Love */}
            <LifeSection emoji="💕" title="Amor y Relaciones">
              <p className="text-saju-300 text-sm font-sans leading-relaxed mb-2">{dmDesc.love}</p>
              <p className="text-saju-400 text-xs font-sans leading-relaxed">
                Tu Rama del Día ({earthlyBranches[chart.dayPillar.branch].animalEmoji} {earthlyBranches[chart.dayPillar.branch].animal}) representa a tu cónyuge.
                El {tenGods[tg.dayBranch].spanish} ({tenGods[tg.dayBranch].korean}) en esta posición indica: {tenGods[tg.dayBranch].description}
              </p>
            </LifeSection>

            {/* Health */}
            <LifeSection emoji="🏥" title="Salud y Bienestar">
              <p className="text-saju-300 text-sm font-sans leading-relaxed mb-2">{dmDesc.health}</p>
              <p className="text-saju-400 text-xs font-sans leading-relaxed">
                <strong>Tu elemento ({elementKorean[dm.element]}):</strong> {elementDescriptions[dm.element].bodyPart}. {elementDescriptions[dm.element].emotion}.
                {missing.length > 0 && ` Elementos débiles: ${missing.map(e => `${elementKorean[e]} (${elementDescriptions[e].bodyPart})`).join(', ')} — presta especial atención a estas áreas.`}
              </p>
            </LifeSection>

            {/* Wealth */}
            <LifeSection emoji="💰" title="Riqueza y Finanzas">
              <p className="text-saju-300 text-sm font-sans leading-relaxed">
                {(() => {
                  const wealthElement = elementControls[dm.element];
                  const wealthCount = elements[wealthElement];
                  if (wealthCount >= 3) return `Tu carta tiene abundante energía de riqueza (${elementKorean[wealthElement]}). Tienes un potencial natural para generar ingresos y acumular riqueza. Cuidado con la obsesión material.`;
                  if (wealthCount >= 1.5) return `Tu carta tiene un nivel moderado de energía de riqueza (${elementKorean[wealthElement]}). Puedes alcanzar estabilidad financiera con esfuerzo constante. Las oportunidades llegarán en los ciclos favorables.`;
                  return `Tu carta tiene poca energía de riqueza directa (${elementKorean[wealthElement]}). Esto no significa pobreza, sino que tu riqueza puede venir de formas no convencionales. Enfócate en desarrollar tus talentos únicos.`;
                })()}
              </p>
            </LifeSection>

            {/* Family */}
            <LifeSection emoji="👨‍👩‍👧‍👦" title="Familia e Hijos">
              <p className="text-saju-300 text-sm font-sans leading-relaxed">
                Tu Pilar del Año ({heavenlyStems[chart.yearPillar.stem].chinese}{earthlyBranches[chart.yearPillar.branch].chinese}) refleja tu infancia y herencia familiar.
                Tu Pilar de la Hora ({heavenlyStems[chart.hourPillar.stem].chinese}{earthlyBranches[chart.hourPillar.branch].chinese}) revela la relación con tus hijos y tu legado.
                El {tenGods[tg.hourStem].spanish} en la hora indica que tu relación con los hijos se caracteriza por: {tenGods[tg.hourStem].lifeAspect}.
              </p>
            </LifeSection>

            {/* Spiritual */}
            <LifeSection emoji="🧘" title="Espiritualidad y Crecimiento Interior">
              <p className="text-saju-300 text-sm font-sans leading-relaxed">
                {(() => {
                  const waterCount = elements['Water'];
                  const hasArtStar = specialStars.some(s => s.korean.includes('화개'));
                  if (waterCount >= 3 || hasArtStar) return 'Tu carta tiene una fuerte inclinación espiritual. La meditación, la filosofía y las prácticas contemplativas serán especialmente beneficiosas para ti. Tienes una conexión natural con lo trascendente.';
                  if (dm.element === 'Water' || dm.element === 'Wood') return 'Tu elemento Day Master te conecta naturalmente con la intuición y el crecimiento interior. La naturaleza es tu templo y la reflexión tu práctica.';
                  return 'Tu camino espiritual puede no ser convencional, pero es igualmente válido. Busca prácticas que combinen lo físico y lo espiritual, como las artes marciales, el yoga o la meditación activa.';
                })()}
              </p>
            </LifeSection>

            {/* Summary */}
            <div className="glass-card rounded-xl p-6 border border-gold-400/20">
              <h4 className="font-serif-kr text-lg font-bold gold-text mb-3 flex items-center gap-2">
                <Shield className="w-5 h-5 text-gold-400" /> Resumen de tu Destino
              </h4>
              <p className="text-saju-200 text-sm font-sans leading-relaxed">
                Como <strong style={{ color: elementColor[dm.element] }}>{dmDesc.title}</strong>, tu esencia es {dm.meaning.toLowerCase()}.
                {dominant === dm.element
                  ? ` Tu elemento dominante coincide con tu Day Master, lo que te da gran fuerza personal pero también puede indicar exceso.`
                  : ` Tu elemento dominante es ${elementKorean[dominant]}, lo que complementa tu naturaleza de ${elementKorean[dm.element]}.`}
                {' '}Los elementos que más te favorecen son {favorable.favorable.map(e => elementKorean[e]).join(' y ')}.
                {interactions.length > 0
                  ? ` Tu carta muestra ${interactions.filter(i => i.type === 'combination').length} combinación(es) y ${interactions.filter(i => i.type === 'clash').length} choque(s) entre ramas, lo que indica una vida con dinámicas internas activas.`
                  : ' Tu carta muestra pocas tensiones internas, lo que indica una vida con flujo relativamente suave.'}
                {specialStars.filter(s => s.positive).length > 0
                  ? ` Tienes ${specialStars.filter(s => s.positive).length} estrella(s) favorable(s) que te protegen y potencian.`
                  : ''}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// SUB-COMPONENTS
// ============================================================

function SectionTitle({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle: string }) {
  return (
    <div className="mb-2">
      <h3 className="flex items-center gap-2 font-serif-kr text-xl font-bold text-white">{icon}{title}</h3>
      <p className="text-saju-500 text-xs font-sans mt-1">{subtitle}</p>
    </div>
  );
}

function Badge({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <span className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-sans" style={{ background: color + '18', color, border: `1px solid ${color}30` }}>
      <span className="text-[9px] opacity-70">{label}:</span> {value}
    </span>
  );
}

function InfoCard({ title, items, color }: { title: string; items: string[]; color: string }) {
  return (
    <div className="glass-card rounded-xl p-5">
      <h4 className={`font-serif-kr text-sm font-bold mb-2 ${color}`}>{title}</h4>
      <ul className="space-y-1.5">
        {items.map((item, i) => <li key={i} className="text-saju-300 text-xs font-sans flex items-start gap-2"><span className={`${color} mt-0.5`}>•</span>{item}</li>)}
      </ul>
    </div>
  );
}

function MiniCard({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="glass-card rounded-xl p-4">
      <h4 className="flex items-center gap-2 font-serif-kr text-sm font-bold text-white mb-2">{icon}{title}</h4>
      <p className="text-saju-300 text-xs font-sans leading-relaxed">{text}</p>
    </div>
  );
}

function GodBadge({ godKey, label }: { godKey: TenGodKey; label: string }) {
  const g = tenGods[godKey];
  return (
    <div className="text-center my-1">
      <p className="text-[9px] text-saju-600 font-sans">{label}</p>
      <p className="text-xs font-serif-kr font-bold text-gold-400">{g.chinese}</p>
      <p className="text-[10px] font-sans text-saju-300">{g.spanish}</p>
    </div>
  );
}

function ExpandableCard({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="glass-card rounded-xl overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full p-4 text-left flex items-center justify-between">
        <div>
          <h5 className="font-serif-kr text-xs font-bold text-white">{title}</h5>
          <p className="text-saju-500 text-[10px] font-sans">{subtitle}</p>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-saju-500" /> : <ChevronDown className="w-4 h-4 text-saju-500" />}
      </button>
      {open && <div className="px-4 pb-4 anim-fade-in">{children}</div>}
    </div>
  );
}

function LifeSection({ emoji, title, children }: { emoji: string; title: string; children: React.ReactNode }) {
  return (
    <div className="glass-card rounded-xl p-5">
      <h4 className="font-serif-kr text-sm font-bold text-white mb-3 flex items-center gap-2">
        <span>{emoji}</span> {title}
      </h4>
      {children}
    </div>
  );
}
