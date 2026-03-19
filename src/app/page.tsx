"use client";

import { useState, useEffect, useRef, useCallback } from "react";

/* ───────── data ───────── */

const expertiseKeywords = [
  "Макроэкономика",
  "Государственная политика",
  "Социология",
  "Геополитика",
  "Data Science",
  "Устойчивое развитие",
  "Цифровизация",
  "Эконометрика",
  "Институциональный анализ",
  "Региональная интеграция",
  "Демография",
  "Policy Analysis",
  "Образование",
  "Здравоохранение",
  "Финансовые рынки",
  "Инновации",
  "Урбанистика",
  "Климатическая политика",
  "Международное право",
  "Миграция",
];

const stats = [
  { label: "Направлений деятельности", target: 6, suffix: "+" },
  { label: "Сотрудников", target: 10, suffix: "+" },
  { label: "Партнёров и контактов", target: 15, suffix: "+" },
  { label: "Публикаций и материалов", target: 20, suffix: "+" },
];

const researchAreas = [
  {
    title: "Экономика и развитие",
    desc: "Анализ макроэкономических процессов, оценка влияния государственных программ — направление, характерное для аналитических центров Казахстана.",
    icon: "📊",
  },
  {
    title: "Государственное управление",
    desc: "Изучение институциональных реформ и эффективности государственного управления в контексте казахстанской модели развития.",
    icon: "🏛️",
  },
  {
    title: "Социальная сфера",
    desc: "Исследования в области образования, здравоохранения и социальной защиты — типичные направления для think tank-сектора в регионе.",
    icon: "🤝",
  },
  {
    title: "Международные отношения",
    desc: "Вопросы региональной интеграции в Центральной Азии и международного сотрудничества, актуальные для казахстанского экспертного сообщества.",
    icon: "🌐",
  },
  {
    title: "Цифровизация",
    desc: "Тематика цифровой трансформации и электронного правительства, активно развиваемая в рамках государственных стратегий Казахстана.",
    icon: "💻",
  },
  {
    title: "Устойчивое развитие",
    desc: "Вопросы достижения Целей устойчивого развития (ЦУР) и экологической политики в Казахстане и Центральной Азии.",
    icon: "🌱",
  },
];

const publications = [
  {
    title: "Обзор аналитического ландшафта Казахстана",
    type: "Обзор",
    date: "2025",
    abstract:
      "Общий обзор ключевых think tank-структур в Казахстане, включая КИСИ, Национальный аналитический центр и независимые исследовательские организации.",
  },
  {
    title: "Цифровая трансформация государственных услуг: тенденции в ЦА",
    type: "Исследование",
    date: "2025",
    abstract:
      "Анализ тенденций в области электронного правительства и цифровизации государственных услуг в странах Центральной Азии.",
  },
  {
    title: "Региональная интеграция в Центральной Азии: контекст и перспективы",
    type: "Policy Brief",
    date: "2025",
    abstract:
      "Обзор текущего состояния и перспектив экономической интеграции стран региона.",
  },
  {
    title: "Социально-экономические показатели Казахстана: ежегодный обзор",
    type: "Обзор",
    date: "2024",
    abstract:
      "Систематизация открытых данных по основным социально-экономическим показателям Республики Казахстан.",
  },
  {
    title: "Экологические вызовы в Центральной Азии",
    type: "Исследование",
    date: "2024",
    abstract:
      "Обзор экологических проблем региона и анализ подходов к устойчивому развитию.",
  },
  {
    title: "Роль частных фондов в развитии аналитики в Казахстане",
    type: "Аналитический доклад",
    date: "2024",
    abstract:
      "Анализ вклада частных фондов и независимых организаций в формирование исследовательской экосистемы страны.",
  },
];

const pubTypes = ["Все", "Обзор", "Исследование", "Policy Brief", "Аналитический доклад"];

const team = [
  {
    name: "Руководитель центра",
    role: "Директор",
    shortBio: "Координация деятельности фонда и стратегическое планирование.",
    fullBio:
      "Информация о руководстве ЧФ «Международный исследовательский центр Градиент» может быть предоставлена по запросу. Частные фонды в Казахстане действуют в соответствии с Гражданским кодексом РК.",
  },
  {
    name: "Руководитель исследований",
    role: "Старший эксперт",
    shortBio: "Методология исследований и аналитическая работа.",
    fullBio:
      "Отвечает за разработку методологии и координацию исследовательских проектов центра. Казахстанские think tank-организации, такие как КИСИ и другие, формируют активное экспертное сообщество в стране.",
  },
  {
    name: "Аналитик",
    role: "Исследователь",
    shortBio: "Сбор и анализ данных, подготовка аналитических материалов.",
    fullBio:
      "Участвует в исследовательских проектах центра и подготовке аналитических публикаций. Исследовательские организации Казахстана активно работают в сферах экономики, социальной политики и устойчивого развития.",
  },
];

/* ───────── network graph nodes for hero ───────── */
const graphNodes = [
  { x: 12, y: 20, size: 6 },
  { x: 28, y: 55, size: 8 },
  { x: 45, y: 15, size: 5 },
  { x: 60, y: 40, size: 7 },
  { x: 75, y: 18, size: 6 },
  { x: 88, y: 50, size: 5 },
  { x: 35, y: 75, size: 7 },
  { x: 55, y: 70, size: 6 },
  { x: 20, y: 85, size: 5 },
  { x: 70, y: 80, size: 8 },
  { x: 85, y: 25, size: 5 },
  { x: 50, y: 45, size: 9 },
  { x: 15, y: 50, size: 4 },
  { x: 40, y: 35, size: 5 },
  { x: 65, y: 60, size: 6 },
];

const graphEdges = [
  [0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [1, 6], [3, 7],
  [6, 8], [7, 9], [4, 10], [2, 11], [11, 3], [11, 7],
  [12, 1], [13, 11], [14, 7], [14, 9], [13, 2], [6, 7],
  [0, 12], [8, 6], [5, 10], [4, 11],
];

/* ───────── scatter dots ───────── */
const scatterDots = Array.from({ length: 40 }, (_, i) => ({
  x: Math.round(((i * 37 + 13) % 97)),
  y: Math.round(((i * 53 + 7) % 89)),
  size: 3 + (i % 5) * 2,
  delay: (i * 0.3) % 4,
  color: i % 3 === 0 ? "#818cf8" : i % 3 === 1 ? "#a78bfa" : "#6366f1",
}));

/* ───────── AnimatedCounter component ───────── */
function AnimatedCounter({
  target,
  suffix,
  label,
}: {
  target: number;
  suffix: string;
  label: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const step = Math.ceil(target / (duration / 16));
          let current = 0;
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            setCount(current);
          }, 16);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-5xl md:text-6xl font-black gradient-text-anim mb-2">
        {count}
        {suffix}
      </div>
      <div className="text-indigo-200 text-sm tracking-wide uppercase">{label}</div>
    </div>
  );
}

/* ───────── useParallaxReveal hook ───────── */
function useParallaxReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, visible };
}

/* ───────── MAIN PAGE ───────── */
export default function Gradient() {
  const [activeFilter, setActiveFilter] = useState("Все");
  const [expandedMember, setExpandedMember] = useState<number | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  /* parallax refs */
  const about = useParallaxReveal();
  const research = useParallaxReveal();
  const pubs = useParallaxReveal();
  const teamSection = useParallaxReveal();
  const contact = useParallaxReveal();

  const filteredPubs =
    activeFilter === "Все"
      ? publications
      : publications.filter((p) => p.type === activeFilter);

  return (
    <>
      {/* ── inline keyframes ── */}
      <style>{`
        @keyframes gradientMesh {
          0%   { background-position: 0% 0%; }
          25%  { background-position: 100% 0%; }
          50%  { background-position: 100% 100%; }
          75%  { background-position: 0% 100%; }
          100% { background-position: 0% 0%; }
        }
        @keyframes nodeFloat {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33%      { transform: translate(4px, -6px) scale(1.15); }
          66%      { transform: translate(-3px, 5px) scale(0.9); }
        }
        @keyframes edgeDash {
          to { stroke-dashoffset: -20; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50%      { opacity: 1; transform: scale(1.6); }
        }
        @keyframes ticker {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes gradText {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes hexHover {
          0%   { transform: scale(1) rotate(0deg); }
          100% { transform: scale(1.08) rotate(2deg); }
        }
        @keyframes scatterPulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50%      { opacity: 0.8; transform: scale(1.8); }
        }
        .gradient-mesh-bg {
          background:
            radial-gradient(ellipse at 20% 20%, rgba(99,102,241,0.35) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 30%, rgba(139,92,246,0.3) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 80%, rgba(59,130,246,0.25) 0%, transparent 50%),
            radial-gradient(ellipse at 90% 80%, rgba(168,85,247,0.2) 0%, transparent 50%),
            linear-gradient(135deg, #0f0a2e 0%, #1e1548 30%, #0c1445 60%, #150d38 100%);
          background-size: 400% 400%;
          animation: gradientMesh 20s ease infinite;
        }
        .gradient-text-anim {
          background: linear-gradient(90deg, #818cf8, #c084fc, #60a5fa, #818cf8);
          background-size: 300% 100%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradText 6s ease infinite;
        }
        .parallax-reveal {
          opacity: 0;
          transform: translateY(40px);
        }
        .parallax-reveal.visible {
          animation: fadeUp 0.8s ease forwards;
        }
        .hex-card {
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }
        .hex-card:hover {
          transform: scale(1.1);
        }
        .hex-wrapper {
          transition: transform 0.3s ease;
        }
        .hex-wrapper:hover {
          transform: translateY(-8px);
        }
        .filter-tab {
          transition: all 0.3s ease;
        }
        .filter-tab.active {
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          color: white;
          box-shadow: 0 4px 15px rgba(99,102,241,0.4);
        }
        .ticker-track {
          display: flex;
          animation: ticker 30s linear infinite;
          width: max-content;
        }
        .scatter-dot {
          position: absolute;
          border-radius: 50%;
          animation: scatterPulse 4s ease-in-out infinite;
        }
        .team-card {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .team-card:hover {
          box-shadow: 0 20px 40px rgba(99,102,241,0.15);
        }
        .nav-glass {
          backdrop-filter: blur(16px) saturate(180%);
          -webkit-backdrop-filter: blur(16px) saturate(180%);
          background: rgba(15, 10, 46, 0.75);
        }
      `}</style>

      <div className="min-h-screen bg-[#0a0820] text-white overflow-x-hidden">
        {/* ══════════ NAV ══════════ */}
        <nav className="fixed top-0 left-0 right-0 z-50 nav-glass border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-blue-500 flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <span className="text-white font-black text-lg">Г</span>
              </div>
              <div>
                <div className="text-lg font-bold tracking-tight">Градиент</div>
                <div className="text-[10px] text-indigo-300/80 uppercase tracking-[0.2em]">
                  Исследовательский центр
                </div>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm text-indigo-200/80">
              {[
                ["#about", "О центре"],
                ["#research", "Исследования"],
                ["#publications", "Публикации"],
                ["#team", "Команда"],
                ["#contact", "Контакты"],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="hover:text-white transition-colors duration-300 relative group"
                >
                  {label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-400 to-purple-400 group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>
            <button
              className="md:hidden text-indigo-300"
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                {mobileMenu ? (
                  <path d="M6 6l12 12M6 18L18 6" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
          {mobileMenu && (
            <div className="md:hidden border-t border-white/5 px-6 py-4 flex flex-col gap-3 text-sm text-indigo-200">
              {[
                ["#about", "О центре"],
                ["#research", "Исследования"],
                ["#publications", "Публикации"],
                ["#team", "Команда"],
                ["#contact", "Контакты"],
              ].map(([href, label]) => (
                <a key={href} href={href} onClick={() => setMobileMenu(false)} className="hover:text-white transition">
                  {label}
                </a>
              ))}
            </div>
          )}
        </nav>

        {/* ══════════ HERO ══════════ */}
        <section className="relative min-h-screen flex items-center justify-center gradient-mesh-bg pt-20">
          {/* Network graph */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <svg
              className="w-full h-full opacity-40"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {graphEdges.map(([a, b], i) => (
                <line
                  key={i}
                  x1={graphNodes[a].x}
                  y1={graphNodes[a].y}
                  x2={graphNodes[b].x}
                  y2={graphNodes[b].y}
                  stroke="url(#edgeGrad)"
                  strokeWidth="0.15"
                  strokeDasharray="1 1"
                  style={{ animation: `edgeDash 3s linear infinite`, animationDelay: `${i * 0.15}s` }}
                />
              ))}
              <defs>
                <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#818cf8" />
                  <stop offset="100%" stopColor="#c084fc" />
                </linearGradient>
              </defs>
              {graphNodes.map((n, i) => (
                <circle
                  key={i}
                  cx={n.x}
                  cy={n.y}
                  r={n.size * 0.12}
                  fill="#818cf8"
                  opacity="0.7"
                  style={{
                    animation: `nodeFloat ${3 + (i % 3)}s ease-in-out infinite`,
                    animationDelay: `${i * 0.4}s`,
                    transformOrigin: `${n.x}px ${n.y}px`,
                  }}
                />
              ))}
            </svg>
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-indigo-300 text-sm mb-8 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
              Частный фонд — Республика Казахстан
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] mb-8">
              <span className="block text-white/90">Исследования</span>
              <span className="block gradient-text-anim">для устойчивого</span>
              <span className="block text-white/90">развития</span>
            </h1>
            <p className="text-lg md:text-xl text-indigo-200/70 max-w-2xl mx-auto mb-12 leading-relaxed">
              ЧФ «Международный исследовательский центр Градиент» — частный фонд в Казахстане,
              позиционирующий себя как аналитический центр в сфере исследований
              и экспертизы по вопросам социально-экономического развития.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#research"
                className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300 hover:-translate-y-0.5"
              >
                Наши исследования
              </a>
              <a
                href="#about"
                className="px-8 py-4 border border-white/15 text-indigo-200 rounded-xl font-semibold hover:bg-white/5 hover:border-white/25 transition-all duration-300"
              >
                О центре
              </a>
            </div>
          </div>

          {/* Bottom gradient fade */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0820] to-transparent" />
        </section>

        {/* ══════════ EXPERTISE TICKER ══════════ */}
        <section className="py-8 bg-[#0d0b25] border-y border-white/5 overflow-hidden">
          <div className="relative">
            <div className="ticker-track">
              {[...expertiseKeywords, ...expertiseKeywords].map((kw, i) => (
                <span
                  key={i}
                  className="flex-shrink-0 px-6 py-2 mx-2 rounded-full bg-white/[0.03] border border-white/[0.06] text-indigo-300/70 text-sm font-medium whitespace-nowrap"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ ABOUT + STATS ══════════ */}
        <section id="about" className="py-28 relative">
          {/* Scatter dots */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {scatterDots.map((dot, i) => (
              <div
                key={i}
                className="scatter-dot"
                style={{
                  left: `${dot.x}%`,
                  top: `${dot.y}%`,
                  width: dot.size,
                  height: dot.size,
                  backgroundColor: dot.color,
                  animationDelay: `${dot.delay}s`,
                }}
              />
            ))}
          </div>

          <div
            ref={about.ref}
            className={`parallax-reveal ${about.visible ? "visible" : ""} max-w-7xl mx-auto px-6 relative z-10`}
          >
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                <span className="gradient-text-anim">О центре</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mb-8" />
              <div className="max-w-3xl mx-auto space-y-5 text-indigo-200/70 text-lg leading-relaxed">
                <p>
                  ЧФ «Международный исследовательский центр Градиент» — частный фонд,
                  зарегистрированный в Казахстане. Организация позиционируется как аналитический
                  центр (think tank), работающий в области прикладных исследований
                  и экспертной аналитики.
                </p>
                <p>
                  Казахстан обладает активным ландшафтом аналитических центров, включающим такие
                  организации, как КИСИ (Казахстанский институт стратегических исследований),
                  Национальный аналитический центр, а также ряд независимых исследовательских
                  структур. Частные фонды, подобные «Градиенту», дополняют эту экосистему,
                  предлагая исследования и аналитику по актуальным вопросам развития.
                </p>
              </div>
            </div>

            {/* Animated stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((s, i) => (
                <AnimatedCounter
                  key={i}
                  target={s.target}
                  suffix={s.suffix}
                  label={s.label}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ RESEARCH AREAS (Hexagonal Grid) ══════════ */}
        <section id="research" className="py-28 bg-[#0d0b25] relative">
          <div
            ref={research.ref}
            className={`parallax-reveal ${research.visible ? "visible" : ""} max-w-7xl mx-auto px-6`}
          >
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black mb-4">
                <span className="gradient-text-anim">Направления исследований</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mb-6" />
              <p className="text-indigo-200/60 text-lg max-w-2xl mx-auto">
                Тематические направления, характерные для аналитических центров Казахстана и Центральной Азии
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {researchAreas.map((area, i) => (
                <div key={i} className="hex-wrapper group">
                  <div className="relative bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/[0.08] rounded-2xl p-8 overflow-hidden">
                    {/* Hex accent background */}
                    <div className="absolute -top-6 -right-6 w-24 h-24 opacity-10 group-hover:opacity-25 transition-opacity duration-500">
                      <div
                        className="w-full h-full bg-gradient-to-br from-indigo-400 to-purple-500"
                        style={{
                          clipPath:
                            "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                        }}
                      />
                    </div>
                    <div className="text-4xl mb-4">{area.icon}</div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                      {area.title}
                    </h3>
                    <p className="text-indigo-200/50 text-sm leading-relaxed">
                      {area.desc}
                    </p>
                    {/* Hover border glow */}
                    <div className="absolute inset-0 rounded-2xl border border-indigo-400/0 group-hover:border-indigo-400/30 transition-all duration-500 pointer-events-none" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ PUBLICATIONS ══════════ */}
        <section id="publications" className="py-28 relative">
          <div
            ref={pubs.ref}
            className={`parallax-reveal ${pubs.visible ? "visible" : ""} max-w-7xl mx-auto px-6`}
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-black mb-4">
                <span className="gradient-text-anim">Публикации</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full" />
            </div>

            {/* Filter tabs */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {pubTypes.map((t) => (
                <button
                  key={t}
                  onClick={() => setActiveFilter(t)}
                  className={`filter-tab px-5 py-2.5 rounded-full text-sm font-medium border ${
                    activeFilter === t
                      ? "active border-transparent"
                      : "border-white/10 text-indigo-300/70 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Publication list */}
            <div className="space-y-4 max-w-4xl mx-auto">
              {filteredPubs.map((pub, i) => (
                <div
                  key={pub.title}
                  className="group p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-indigo-400/20 transition-all duration-300"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                    <div className="flex-1">
                      <h3 className="font-bold text-white group-hover:text-indigo-300 transition-colors mb-2">
                        {pub.title}
                      </h3>
                      <p className="text-indigo-200/40 text-sm leading-relaxed">{pub.abstract}</p>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className="text-xs px-3 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/20">
                        {pub.type}
                      </span>
                      <span className="text-sm text-indigo-400 font-mono">{pub.date}</span>
                    </div>
                  </div>
                </div>
              ))}
              {filteredPubs.length === 0 && (
                <div className="text-center text-indigo-300/40 py-12">
                  Нет публикаций в данной категории
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ══════════ TEAM ══════════ */}
        <section id="team" className="py-28 bg-[#0d0b25] relative">
          <div
            ref={teamSection.ref}
            className={`parallax-reveal ${teamSection.visible ? "visible" : ""} max-w-7xl mx-auto px-6`}
          >
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black mb-4">
                <span className="gradient-text-anim">Наша команда</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mb-6" />
              <p className="text-indigo-200/60 text-lg max-w-2xl mx-auto">
                Структура организации (конкретный состав может быть уточнён по запросу)
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {team.map((member, i) => (
                <div
                  key={i}
                  className="team-card rounded-2xl bg-white/[0.04] border border-white/[0.08] overflow-hidden cursor-pointer"
                  onClick={() => setExpandedMember(expandedMember === i ? null : i)}
                >
                  {/* Gradient top bar */}
                  <div className="h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500" />
                  <div className="p-6">
                    {/* Avatar placeholder */}
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500/30 to-purple-500/30 border border-white/10 flex items-center justify-center text-2xl font-bold text-indigo-300 mb-4">
                      {member.name.charAt(0)}
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
                    <div className="text-sm text-indigo-400 mb-3">{member.role}</div>
                    <p className="text-indigo-200/50 text-sm">{member.shortBio}</p>

                    {/* Expanded bio */}
                    <div
                      className="overflow-hidden transition-all duration-500"
                      style={{
                        maxHeight: expandedMember === i ? "200px" : "0px",
                        opacity: expandedMember === i ? 1 : 0,
                      }}
                    >
                      <div className="pt-4 mt-4 border-t border-white/[0.06]">
                        <p className="text-indigo-200/60 text-sm leading-relaxed">
                          {member.fullBio}
                        </p>
                      </div>
                    </div>

                    {/* Expand indicator */}
                    <div className="mt-4 flex items-center gap-1 text-xs text-indigo-400/60">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        className={`transition-transform duration-300 ${expandedMember === i ? "rotate-180" : ""}`}
                      >
                        <path d="M3 5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                      {expandedMember === i ? "Скрыть" : "Подробнее"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ CONTACT ══════════ */}
        <section id="contact" className="py-28 relative">
          <div
            ref={contact.ref}
            className={`parallax-reveal ${contact.visible ? "visible" : ""} max-w-4xl mx-auto px-6`}
          >
            <div className="relative rounded-3xl overflow-hidden">
              {/* Background mesh */}
              <div className="absolute inset-0 gradient-mesh-bg opacity-80" />
              <div className="absolute inset-0 bg-black/30" />

              <div className="relative z-10 p-10 md:p-16 text-center">
                <h2 className="text-4xl md:text-5xl font-black mb-4">
                  <span className="gradient-text-anim">Сотрудничество</span>
                </h2>
                <p className="text-indigo-200/60 mb-10 max-w-lg mx-auto text-lg leading-relaxed">
                  Свяжитесь с нами для получения дополнительной информации
                  о деятельности фонда и возможностях сотрудничества.
                </p>
                <div className="flex flex-wrap justify-center gap-4 text-sm">
                  {[
                    { icon: "✉", text: "Свяжитесь с нами по электронной почте" },
                    { icon: "☎", text: "Контактный телефон по запросу" },
                    { icon: "📍", text: "Казахстан" },
                  ].map((c, i) => (
                    <span
                      key={i}
                      className="px-6 py-3 rounded-xl bg-white/[0.06] border border-white/[0.1] text-indigo-200 flex items-center gap-2 hover:bg-white/[0.1] transition-colors"
                    >
                      <span>{c.icon}</span> {c.text}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════ FOOTER ══════════ */}
        <footer className="border-t border-white/5 bg-[#080620]">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-indigo-300/40">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                  <span className="text-white font-bold text-xs">Г</span>
                </div>
                <span>&copy; 2026 ЧФ «Международный исследовательский центр Градиент»</span>
              </div>
              <span>Казахстан</span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
