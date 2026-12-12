import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  LayoutGrid,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_PROJECTS, STUDIO_LINKS } from '../data/studioData';
import { openExternalUrl } from '../utils/telegram';

const metrics = [
  { label: 'Формат работы', value: 'Под ключ' },
  { label: 'Запуск 24/7', value: 'Linux VPS' },
  { label: 'Сделка', value: 'Через Kwork' },
];

interface PortfolioImageProps {
  src: string;
  alt: string;
  category: string;
}

function PortfolioImage({ src, alt, category }: PortfolioImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState<boolean>(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div className="relative rounded-[16px] overflow-hidden border border-[#86EFAC]/18 bg-[#050D0A] aspect-video">
      {/* Shimmer skeleton overlay that fades out smoothly onLoad */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 ds-shimmer transition-opacity duration-300 pointer-events-none ${
          loaded ? 'opacity-0' : 'opacity-100'
        }`}
      />

      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={800}
        height={450}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`w-full h-full object-cover block transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035] ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#06100C]/75 to-transparent"
        aria-hidden="true"
      />
      <span className="absolute top-2.5 left-2.5 rounded-full bg-[#06100C]/88 backdrop-blur-md border border-[#4ADE80]/30 px-2.5 py-1 text-[10.5px] font-semibold text-[#86EFAC]">
        {category}
      </span>
    </div>
  );
}

export function PortfolioTab() {
  return (
    <div className="space-y-5 pb-32">
      {/* Studio Intro Bento */}
      <section className="glass-card rounded-[26px] p-5 overflow-hidden">
        <div
          className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#4ADE80]/14 blur-3xl"
          aria-hidden="true"
        />
        <div className="inline-flex items-center gap-2 rounded-full border border-[#4ADE80]/30 bg-[#4ADE80]/12 px-3 py-1 hud-label text-[#86EFAC] mb-2.5">
          <Sparkles className="w-3.5 h-3.5 text-[#4ADE80]" aria-hidden="true" />
          <span>Реальные работы</span>
        </div>
        <h1 className="text-[19px] leading-[1.2] font-semibold tracking-[-0.025em] text-[#ECFDF5]">
          Примеры готовых проектов
        </h1>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#B7E4CE]">
          Делаю ботов, Telegram Mini Apps, лендинги, веб-инструменты и настольные утилиты для Windows. Ниже — реальные скриншоты готовых проектов и живые демо.
        </p>

        <div className="grid grid-cols-3 gap-2 mt-4">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-[16px] bg-[#081610]/85 border border-[#86EFAC]/15 px-2.5 py-2.5 text-center"
            >
              <div className="text-[12px] font-semibold text-[#ECFDF5]">{metric.value}</div>
              <div className="text-[10.5px] text-[#78B898] mt-0.5">{metric.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Real Screenshot Project Cards */}
      <div className="space-y-4">
        {PORTFOLIO_PROJECTS.map((project) => (
          <article
            key={project.id}
            className="group glass-card rounded-[24px] p-3.5 space-y-3 overflow-hidden"
          >
            <span className="ds-card-sweep-bar" aria-hidden="true" />
            <PortfolioImage
              src={project.image}
              alt={project.title}
              category={project.category}
            />

            <div className="px-1">
              <h2 className="text-[15.5px] font-semibold text-[#ECFDF5] tracking-[-0.015em]">
                {project.title}
              </h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#B7E4CE]">
                {project.summary}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-3">
                {project.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-[10px] bg-[#0B1E16]/90 border border-[#86EFAC]/16 px-2.5 py-1 text-[11px] font-medium text-[#ECFDF5]"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#4ADE80] shrink-0" aria-hidden="true" />
                    {tag}
                  </span>
                ))}
              </div>

              {project.demoUrl && (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => openExternalUrl(project.demoUrl!)}
                  className="mt-3.5 w-full rounded-[14px] bg-[#4ADE80]/14 hover:bg-[#4ADE80]/22 border border-[#4ADE80]/40 px-3.5 py-2.5 flex items-center justify-between text-[13px] font-semibold text-[#ECFDF5] cursor-pointer transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <ExternalLink className="w-4 h-4 text-[#4ADE80]" aria-hidden="true" />
                    <span>Открыть демо</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#86EFAC]" aria-hidden="true" />
                </motion.button>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* External CTA links (100% vector SVG icons, zero emojis) */}
      <section className="space-y-2.5 pt-1">
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => openExternalUrl(STUDIO_LINKS.kwork)}
          className="w-full primary-cta rounded-[18px] px-4 py-3.5 flex items-center justify-between font-bold cursor-pointer"
        >
          <span className="inline-flex items-center gap-2.5 text-[14px]">
            <Briefcase className="w-4 h-4" aria-hidden="true" />
            <span>Заказать проект на Kwork</span>
          </span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => openExternalUrl(STUDIO_LINKS.portfolioSite)}
          className="w-full glass-card rounded-[18px] px-3.5 py-3 flex items-center justify-between text-[#ECFDF5] font-semibold cursor-pointer"
        >
          <span className="inline-flex items-center gap-3 text-[13.5px]">
            <span className="w-8 h-8 rounded-[10px] bg-[#4ADE80]/14 border border-[#4ADE80]/35 flex items-center justify-center text-[#4ADE80] shrink-0">
              <LayoutGrid className="w-4 h-4" aria-hidden="true" />
            </span>
            <span>Сайт-визитка Yabl1ch Studio</span>
          </span>
          <ExternalLink className="w-4 h-4 text-[#78B898]" aria-hidden="true" />
        </motion.button>
      </section>
    </div>
  );
}
