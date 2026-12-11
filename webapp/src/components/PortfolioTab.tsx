import { motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, CheckCircle2, Globe, Sparkles } from 'lucide-react';
import { PORTFOLIO_PROJECTS, STUDIO_LINKS } from '../data/studioData';
import { openExternalUrl } from '../utils/telegram';
import { VectorArtwork } from './VectorArtwork';

const metrics = [
  { label: 'Формат работы', value: 'Под ключ' },
  { label: 'Запуск 24/7', value: 'Linux VPS' },
  { label: 'Сделка', value: 'Через Kwork' },
];

export function PortfolioTab() {
  return (
    <div className="space-y-5 pb-32">
      {/* Studio Intro */}
      <motion.section
        initial={{ opacity: 0, filter: 'blur(8px)', y: 12 }}
        animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        className="glass-card rounded-3xl p-5"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-sky-300 mb-2.5">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Реальные проекты Yabl1ch Studio</span>
        </div>
        <h1 className="text-[21px] leading-tight font-bold tracking-tight text-slate-50">
          Примеры готовых работ
        </h1>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-400">
          Делаю ботов, Telegram Mini Apps, веб-инструменты и настольные программы для Windows. Ниже — три законченных проекта, которые показывают подход к интерфейсу и деталям.
        </p>

        <div className="grid grid-cols-3 gap-2 mt-4">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl bg-slate-900/70 border border-white/8 px-2.5 py-2.5 text-center"
            >
              <div className="text-[12.5px] font-bold text-slate-100">{metric.value}</div>
              <div className="text-[10.5px] text-slate-400 mt-0.5">{metric.label}</div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Project Cards */}
      <div className="space-y-3.5">
        {PORTFOLIO_PROJECTS.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, filter: 'blur(8px)', y: 16 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            transition={{
              delay: 0.05 + idx * 0.055,
              duration: 0.36,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="glass-card rounded-3xl p-3.5 space-y-3"
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/8 bg-slate-950/60">
              <VectorArtwork variant={project.artwork} className="w-full aspect-[280/132] block" />
              <span className="absolute top-2.5 left-2.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/12 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                {project.category}
              </span>
            </div>

            <div className="px-1">
              <h2 className="text-[16.5px] font-bold text-slate-50">{project.title}</h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-400">
                {project.summary}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {project.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-800/80 border border-white/8 px-2.5 py-1 text-[11.5px] font-medium text-slate-200"
                  >
                    <CheckCircle2 className="w-3 h-3 text-sky-400" aria-hidden="true" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* External CTA links */}
      <motion.section
        initial={{ opacity: 0, filter: 'blur(8px)', y: 14 }}
        animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
        transition={{ delay: 0.2, duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-2.5 pt-1"
      >
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => openExternalUrl(STUDIO_LINKS.kwork)}
          className="w-full primary-cta rounded-2xl px-4 py-3.5 flex items-center justify-between text-slate-950 font-bold cursor-pointer"
        >
          <span className="inline-flex items-center gap-2.5 text-[14.5px]">
            <Briefcase className="w-4 h-4" aria-hidden="true" />
            <span>Заказать проект на Kwork</span>
          </span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => openExternalUrl(STUDIO_LINKS.portfolioSite)}
          className="w-full glass-card rounded-2xl px-4 py-3.5 flex items-center justify-between text-slate-100 font-semibold cursor-pointer"
        >
          <span className="inline-flex items-center gap-2.5 text-[14px]">
            <Globe className="w-4 h-4 text-sky-400" aria-hidden="true" />
            <span>Сайт-визитка Yabl1ch</span>
          </span>
          <ArrowUpRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
        </motion.button>
      </motion.section>
    </div>
  );
}
