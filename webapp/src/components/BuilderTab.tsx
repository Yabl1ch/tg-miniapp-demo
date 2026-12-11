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
  hidden: { opacity: 0, filter: 'blur(8px)', y: 16, scale: 0.985 },
  visible: (index: number) => ({
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    scale: 1,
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
      {/* Intro Bento Hero */}
      <motion.section
        custom={0}
        initial="hidden"
        animate="visible"
        variants={blurEntrance}
        className="glass-card rounded-[26px] p-5 overflow-hidden"
      >
        <div
          className="pointer-events-none absolute -top-14 -right-12 w-44 h-44 rounded-full bg-[#4ADE80]/14 blur-3xl"
          aria-hidden="true"
        />
        <div className="inline-flex items-center gap-2 rounded-full border border-[#4ADE80]/30 bg-[#4ADE80]/12 px-3 py-1 hud-label text-[#86EFAC] mb-3">
          <Layers className="w-3.5 h-3.5 text-[#4ADE80]" aria-hidden="true" />
          <span>Интерактивный расчёт</span>
        </div>
        <h1 className="text-[19.5px] leading-[1.2] font-semibold tracking-[-0.025em] text-[#ECFDF5]">
          Соберите бота или Mini App за 30 секунд
        </h1>
        <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#B7E4CE]">
          Выберите основу и нужные модули. Цена и ориентировочный срок пересчитаются сразу, а готовый расчёт уйдёт в бот одной кнопкой.
        </p>
      </motion.section>

      {/* Step 1: Project Type */}
      <motion.section custom={1} initial="hidden" animate="visible" variants={blurEntrance}>
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="hud-label text-[#B7E4CE]">01 / Тип проекта</h2>
          <span className="hud-label text-[#78B898]">5 форматов</span>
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
                className={`w-full text-left rounded-[20px] p-3.5 flex items-center gap-3.5 cursor-pointer overflow-hidden ${
                  active ? 'glass-card-active' : 'glass-card'
                }`}
              >
                <span className="ds-card-sweep-bar" aria-hidden="true" />
                <div
                  className={`w-11 h-11 rounded-[14px] flex items-center justify-center shrink-0 transition-colors ${
                    active
                      ? 'bg-[#4ADE80]/18 text-[#4ADE80] border border-[#4ADE80]/45 shadow-[0_0_16px_rgba(74,222,128,0.22)]'
                      : 'bg-[#091A13]/85 text-[#B7E4CE] border border-[#86EFAC]/14'
                  }`}
                >
                  {renderProjectIcon(item.icon)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14px] font-semibold text-[#ECFDF5]">
                      {item.title}
                    </span>
                    <span className="text-[12.5px] font-semibold mono-num text-[#4ADE80] shrink-0">
                      от {formatRubles(item.basePrice)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[12.5px] leading-snug text-[#78B898]">
                    {item.description}
                  </p>
                </div>

                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                    active
                      ? 'bg-[#4ADE80] border-[#86EFAC] text-[#052014]'
                      : 'border-[#86EFAC]/25 bg-[#06100C]/70'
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
          <h2 className="hud-label text-[#B7E4CE]">02 / Модули и функции</h2>
          <span className="hud-label text-[#4ADE80]">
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
                className={`w-full text-left rounded-[20px] p-3.5 flex items-start gap-3 cursor-pointer overflow-hidden ${
                  active ? 'glass-card-active' : 'glass-card'
                }`}
              >
                <span className="ds-card-sweep-bar" aria-hidden="true" />
                <div
                  className={`w-9 h-9 mt-0.5 rounded-[12px] flex items-center justify-center shrink-0 transition-colors ${
                    active
                      ? 'bg-[#4ADE80]/20 text-[#4ADE80] border border-[#4ADE80]/45'
                      : 'bg-[#091A13]/85 text-[#B7E4CE] border border-[#86EFAC]/14'
                  }`}
                >
                  {renderModuleIcon(mod.icon)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14px] font-semibold text-[#ECFDF5]">
                      {mod.title}
                    </span>
                    <span className="text-[12.5px] font-semibold mono-num text-[#86EFAC] shrink-0">
                      +{formatRubles(mod.price)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[12px] leading-snug text-[#78B898]">
                    {mod.description}
                  </p>
                </div>

                {/* Tactile pill toggle */}
                <div
                  className={`w-10 h-6 mt-1 rounded-full p-0.5 shrink-0 transition-colors ${
                    active ? 'bg-[#4ADE80]' : 'bg-[#122B20]'
                  }`}
                  aria-hidden="true"
                >
                  <motion.div
                    layout
                    transition={{ type: 'spring', stiffness: 520, damping: 32 }}
                    className={`w-5 h-5 rounded-full shadow-sm ${
                      active ? 'ml-auto bg-[#052014]' : 'ml-0 bg-[#B7E4CE]'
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
          <h2 className="hud-label text-[#B7E4CE] flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-[#4ADE80]" aria-hidden="true" />
            <span>03 / Темп разработки</span>
          </h2>
        </div>

        <div className="glass-card rounded-[20px] p-1.5 grid grid-cols-3 gap-1">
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
                className="relative rounded-[14px] py-2.5 px-2 text-center cursor-pointer transition-colors"
              >
                {active && (
                  <motion.div
                    layoutId="urgency-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-[14px] bg-[#4ADE80]/20 border border-[#4ADE80]/50 shadow-[0_0_20px_rgba(74,222,128,0.18)]"
                  />
                )}
                <div className="relative z-10">
                  <div
                    className={`text-[13px] font-semibold ${
                      active ? 'text-[#ECFDF5]' : 'text-[#B7E4CE]'
                    }`}
                  >
                    {option.title}
                  </div>
                  <div className="text-[10.5px] text-[#78B898] mt-0.5 leading-tight">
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
        <label htmlFor="project-note" className="block hud-label text-[#B7E4CE] mb-2 px-1">
          04 / Коротко о задаче (по желанию)
        </label>
        <textarea
          id="project-note"
          rows={2}
          value={comment}
          onChange={(event) => onChangeComment(event.target.value)}
          placeholder="Например: бот для записи в барбершоп с напоминаниями за 2 часа"
          className="w-full glass-card rounded-[20px] px-4 py-3 text-[13.5px] text-[#ECFDF5] placeholder:text-[#78B898]/60 focus:outline-none focus:border-[#4ADE80]/55 resize-none"
        />
        <p className="mt-2 px-1 text-[11.5px] text-[#78B898]">
          Ориентировочный расчёт — точные детали и срок ({formatDays(1)}–{formatDays(7)}) уточняем в переписке перед стартом.
        </p>
      </motion.section>
    </div>
  );
}
