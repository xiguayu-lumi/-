"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Images } from "lucide-react";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { photographyCategories } from "@/data/projects";

type PhotographyCategoryId = (typeof photographyCategories)[number]["id"];

const categoryGridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

export function PhotographyGallery() {
  const [activeCategoryId, setActiveCategoryId] =
    useState<PhotographyCategoryId | null>(null);

  const activeCategory =
    photographyCategories.find((category) => category.id === activeCategoryId) ??
    null;

  const expandedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeCategoryId && expandedRef.current) {
      const timeout = setTimeout(() => expandedRef.current!.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
      return () => clearTimeout(timeout);
    }
  }, [activeCategoryId]);

  return (
    <section
      id="photography-gallery"
      data-reveal
      className="reveal-section mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <SectionHeading
        index="04"
        label="摄影作品"
        title="个人摄影作品集"
        description="以人像、风光、建筑实拍积累视觉素养，相关审美能力反哺视觉设计与 AIGC 画面创作。"
      />

      <motion.div
        className="mt-12 grid gap-4 md:grid-cols-3"
        variants={categoryGridVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        {photographyCategories.map((category) => {
          const isActive = category.id === activeCategoryId;

          return (
            <motion.button
              key={category.id}
              type="button"
              variants={cardVariants}
              onClick={() => setActiveCategoryId(category.id)}
              className={`group relative min-h-[26rem] overflow-hidden rounded-[8px] border text-left shadow-[0_24px_60px_rgba(24,25,22,0.10)] transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4 focus-visible:ring-offset-paper ${
                isActive
                  ? "border-ink bg-ink text-paper-strong"
                  : "border-line bg-paper-strong text-ink hover:-translate-y-1 hover:border-ink"
              }`}
              aria-pressed={isActive}
            >
              <Image
                src={category.cover}
                alt={`${category.title}摄影分类封面`}
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-[1.04]"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t ${category.accent}`}
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-white/80">
                    {category.subtitle}
                  </span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/45 bg-white/15 text-white backdrop-blur">
                    <Images className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-5 font-display text-5xl leading-none text-white">
                  {category.title}
                </h3>
                <p className="mt-4 max-w-[18rem] text-[14px] leading-7 text-white/82">
                  {category.description}
                </p>
                <div className="mt-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-white/78">
                  <span>{category.items.length} 组作品</span>
                  <span className="h-px flex-1 bg-white/35" />
                  <span>{isActive ? "已展开" : "查看"}</span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </motion.div>

      {activeCategory ? (
        <motion.div
          key={activeCategory.id}
          ref={expandedRef}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 border-t border-line pt-8"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                {activeCategory.subtitle}
              </div>
              <h3 className="mt-3 font-display text-4xl leading-none text-ink md:text-5xl">
                {activeCategory.title}作品
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setActiveCategoryId(null)}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-paper-strong px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:border-ink hover:bg-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              返回分类
            </button>
          </div>

          <motion.div
            className="mt-8 grid gap-5 md:grid-cols-2"
            variants={categoryGridVariants}
            initial="hidden"
            animate="visible"
          >
            {activeCategory.items.map((item, index) => (
              <motion.article
                key={item.id}
                variants={cardVariants}
                transition={{ duration: 0.36, delay: index * 0.035 }}
                className="group overflow-hidden rounded-[8px] border border-line bg-paper-strong shadow-[0_20px_50px_rgba(24,25,22,0.08)]"
              >
                <div className="relative aspect-[16/10] bg-[#e9e4dc]">
                  <Image
                    src={item.file}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-contain p-3 transition duration-700 group-hover:scale-[1.015] sm:p-4"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-3">
                  <h4 className="text-[11px] uppercase tracking-[0.2em] text-ink">
                    {item.title}
                  </h4>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </motion.div>
      ) : null}
    </section>
  );
}
