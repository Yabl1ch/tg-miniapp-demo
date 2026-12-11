import { motion } from 'framer-motion';
import {
  AppWindow,
  Bot,
  Check,
  CreditCard,
  Inbox,
  Layers,
  MessageSquareCode,
  Monitor,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import {
  PROJECT_MODULES,
  PROJECT_TYPES,
  URGENCY_OPTIONS,
  formatDays,
  formatRubles,
  type ProjectModule,
  type ProjectType,
  type ProjectTypeId,
  type UrgencyId,
} from '../data/studioData';
import { hapticImpact, hapticSelection } from '../utils/telegram';

interface BuilderTabProps {
  selectedType: ProjectTypeId;
  onSelectType: (id: ProjectTypeId) => void;
  selectedModules: string[];
  onToggleModule: (id: string) => void;
  urgency: UrgencyId;
  onSelectUrgency: (id: UrgencyId) => void;
  comment: string;
  onChangeComment: (value: string) => void;
}

const blurEntrance = {
  hidden: { opacity: 0, filter: 'blur(8px)', y: 14 },
  visible: (index: number) => ({
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: {
      delay: index * 0.045,
      duration: 0.36,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

function renderProjectIcon(icon: ProjectType['icon']) {
  switch (icon) {
    case 'bot':
      return <Bot className="w-5 h-5" aria-hidden="true" />;
    case 'app':
      return <AppWindow className="w-5 h-5" aria-hidden="true" />;
    case 'discord':
      return <MessageSquareCode className="w-5 h-5" aria-hidden="true" />;
    case 'terminal':
      return <Terminal className="w-5 h-5" aria-hidden="true" />;
    case 'monitor':
      return <Monitor className="w-5 h-5" aria-hidden="true" />;
  }
}

function renderModuleIcon(icon: ProjectModule['icon']) {
  switch (icon) {
    case 'inbox':
      return <Inbox className="w-4 h-4" aria-hidden="true" />;
    case 'bag':
      return <ShoppingBag className="w-4 h-4" aria-hidden="true" />;
    case 'card':
      return <CreditCard className="w-4 h-4" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="w-4 h-4" aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className="w-4 h-4" aria-hidden="true" />;
    case 'server':
      return <Server className="w-4 h-4" aria-hidden="true" />;
  }
}

export function BuilderTab({
  selectedType,
  onSelectType,
  selectedModules,
  onToggleModule,
  urgency,
  onSelectUrgency,
  comment,
  onChangeComment,
}: BuilderTabProps) {
  return (
    <div className="space-y-6 pb-48">
      {/* Intro Hero */}
      <motion.section
        custom={0}
        initial="hidden"
        animate="visible"
        variants={blurEntrance}
        className="glass-card rounded-3xl p-5 relative overflow-hidden"
      >
        <div
          className="pointer-events-none absolute -top-12 -right-10 w-40 h-40 rounded-full bg-sky-400/15 blur-2xl"
          aria-hidden="true"
        />
        <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-sky-300 mb-3">
          <Layers className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Интерактивный расчёт стоимости</span>
        </div>
        <h1 className="text-[22px] leading-tight font-bold tracking-tight text-slate-50">
          Соберите бота или Mini App за 30 секунд
        </h1>
        <p className="mt-2 text-[13.5px] leading-relaxed text-slate-400">
          Выберите основу и нужные функции. Цена и ориентировочный срок пересчитаются сразу, а готовый расчёт можно отправить в бот одной кнопкой.
        </p>
      </motion.section>

      {/* Step 1: Project Type */}
      <motion.section custom={1} initial="hidden" animate="visible" variants={blurEntrance}>
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-[15px] font-semibold text-slate-100">1. Тип проекта</h2>
          <span className="text-[12px] text-slate-400 mono-num">5 направлений</span>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          {PROJECT_TYPES.map((item) => {
            const active = selectedType === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  hapticImpact('light');
                  onSelectType(item.id);
                }}
                className={`w-full text-left rounded-2xl p-3.5 flex items-center gap-3.5 cursor-pointer ${
                  active ? 'glass-card-active' : 'glass-card'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    active
                      ? 'bg-sky-400/20 text-sky-300 border border-sky-400/40'
                      : 'bg-slate-800/80 text-slate-300 border border-white/8'
                  }`}
                >
                  {renderProjectIcon(item.icon)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14.5px] font-semibold text-slate-100">
                      {item.title}
                    </span>
                    <span className="text-[13px] font-semibold mono-num text-sky-300 shrink-0">
                      от {formatRubles(item.basePrice)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[12.5px] leading-snug text-slate-400">
                    {item.description}
                  </p>
                </div>

                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                    active
                      ? 'bg-emerald-400 border-emerald-300 text-slate-950'
                      : 'border-slate-600/80 bg-slate-900/60'
                  }`}
                  aria-hidden="true"
                >
                  {active && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.section>

      {/* Step 2: Modules */}
      <motion.section custom={2} initial="hidden" animate="visible" variants={blurEntrance}>
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-[15px] font-semibold text-slate-100">2. Модули и функции</h2>
          <span className="text-[12px] text-emerald-300 mono-num">
            Выбрано: {selectedModules.length}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          {PROJECT_MODULES.map((mod) => {
            const active = selectedModules.includes(mod.id);
            return (
              <motion.button
                key={mod.id}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  hapticImpact(active ? 'light' : 'medium');
                  onToggleModule(mod.id);
                }}
                aria-pressed={active}
                className={`w-full text-left rounded-2xl p-3.5 flex items-start gap-3 cursor-pointer ${
                  active ? 'glass-card-active' : 'glass-card'
                }`}
              >
                <div
                  className={`w-9 h-9 mt-0.5 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    active
                      ? 'bg-emerald-400/20 text-emerald-300 border border-emerald-400/40'
                      : 'bg-slate-800/80 text-slate-300 border border-white/8'
                  }`}
                >
                  {renderModuleIcon(mod.icon)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14px] font-semibold text-slate-100">
                      {mod.title}
                    </span>
                    <span className="text-[12.5px] font-semibold mono-num text-emerald-300 shrink-0">
                      +{formatRubles(mod.price)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[12px] leading-snug text-slate-400">
                    {mod.description}
                  </p>
                </div>

                {/* Tactile pill toggle */}
                <div
                  className={`w-10 h-6 mt-1 rounded-full p-0.5 shrink-0 transition-colors ${
                    active ? 'bg-emerald-400/90' : 'bg-slate-700/80'
                  }`}
                  aria-hidden="true"
                >
                  <motion.div
                    layout
                    transition={{ type: 'spring', stiffness: 520, damping: 32 }}
                    className={`w-5 h-5 rounded-full bg-white shadow-sm ${
                      active ? 'ml-auto' : 'ml-0'
                    }`}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.section>

      {/* Step 3: Urgency */}
      <motion.section custom={3} initial="hidden" animate="visible" variants={blurEntrance}>
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-[15px] font-semibold text-slate-100 flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-sky-400" aria-hidden="true" />
            <span>3. Темп разработки</span>
          </h2>
        </div>

        <div className="glass-card rounded-2xl p-1.5 grid grid-cols-3 gap-1">
          {URGENCY_OPTIONS.map((option) => {
            const active = urgency === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  hapticSelection();
                  onSelectUrgency(option.id);
                }}
                className="relative rounded-xl py-2.5 px-2 text-center cursor-pointer transition-colors"
              >
                {active && (
                  <motion.div
                    layoutId="urgency-pill"
                    transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-br from-sky-400/25 to-emerald-400/20 border border-sky-400/40 shadow-sm"
                  />
                )}
                <div className="relative z-10">
                  <div
                    className={`text-[13px] font-semibold ${
                      active ? 'text-white' : 'text-slate-300'
                    }`}
                  >
                    {option.title}
                  </div>
                  <div className="text-[10.5px] text-slate-400 mt-0.5 leading-tight">
                    {option.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </motion.section>

      {/* Step 4: Optional Note */}
      <motion.section custom={4} initial="hidden" animate="visible" variants={blurEntrance}>
        <label htmlFor="project-note" className="block text-[14px] font-semibold text-slate-200 mb-2 px-1">
          Коротко о задаче (по желанию)
        </label>
        <textarea
          id="project-note"
          rows={2}
          value={comment}
          onChange={(event) => onChangeComment(event.target.value)}
          placeholder="Например: бот для записи в барбершоп с напоминаниями за 2 часа"
          className="w-full glass-card rounded-2xl px-4 py-3 text-[13.5px] text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-400/50 resize-none"
        />
        <p className="mt-2 px-1 text-[11.5px] text-slate-500">
          Ориентировочный расчёт — точные детали и срок ({formatDays(1)}–{formatDays(7)}) уточняем в переписке перед стартом.
        </p>
      </motion.section>
    </div>
  );
}
