"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Images, ChevronDown } from "lucide-react";
import { spatialProjects, spatialDesignCover, getProjectImages, type SpatialProject } from "@/data/spatialDesign";

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

const imageStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const imageItem = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

/* ------------------------------------------------------------------ */
/*  Project card with inline drawer                                    */
/* ------------------------------------------------------------------ */

function ProjectCard({
  project,
  index,
}: {
  project: SpatialProject;
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const images = getProjectImages(project);

  return (
    <motion.article
      variants={cardVariants}
      transition={{ duration: 0.36, delay: index * 0.05 }}
      className={`overflow-hidden border shadow-[0_20px_50px_rgba(24,25,22,0.08)] transition-colors ${
        open
          ? "border-ink bg-paper-strong"
          : "border-line bg-paper-strong hover:border-ink"
      }`}
    >
      {/* Header — always visible */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left"
      >
        <div>
          <h4 className="font-display text-[15px] leading-tight text-ink">
            {project.title}
          </h4>
          <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-ink-muted">
            {project.subtitle}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] uppercase tracking-[0.18em] text-ink-muted">
            {String(index + 1).padStart(2, "0")}
          </span>
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.25 }}
            className="text-ink-muted"
          >
            <ChevronDown size={16} />
          </motion.span>
        </div>
      </button>

      {/* Images — expandable drawer */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="border-t border-line px-4 pb-5 pt-4"
              variants={imageStagger}
              initial="hidden"
              animate="visible"
            >
              {images.map((src, i) => (
                <motion.div
                  key={src}
                  variants={imageItem}
                  transition={{ duration: 0.35 }}
                  className={i > 0 ? "mt-4" : ""}
                >
                  <img
                    src={src}
                    alt={`${project.title} - ${i + 1}`}
                    className="w-full"
                    loading="lazy"
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/*  Main export                                                        */
/* ------------------------------------------------------------------ */

export function SpatialDesignOverlay() {
  const [expanded, setExpanded] = useState(false);
  const expandedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (expanded && expandedRef.current) {
      const timeout = setTimeout(
        () => expandedRef.current!.scrollIntoView({ behavior: "smooth", block: "start" }),
        120,
      );
      return () => clearTimeout(timeout);
    }
  }, [expanded]);

  return (
    <>
      {/* -------- Level 1: Cover card -------- */}
      <motion.button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className={`group relative min-h-[28rem] w-full overflow-hidden text-left shadow-[0_24px_60px_rgba(24,25,22,0.10)] transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4 focus-visible:ring-offset-paper ${
          expanded
            ? "border border-ink bg-ink text-paper-strong"
            : "border border-line bg-paper-strong text-ink hover:-translate-y-1 hover:border-ink"
        }`}
        aria-pressed={expanded}
      >
        <img
          src={spatialDesignCover}
          alt="空间设计精选作品封面"
          className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141513]/85 via-[#141513]/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[10px] uppercase tracking-[0.22em] text-white/80">
              Spatial Design
            </span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/45 bg-white/15 text-white backdrop-blur">
              <Images className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <h3 className="mt-5 font-display text-5xl leading-none text-white">
            空间设计精选作品
          </h3>
          <p className="mt-4 max-w-[20rem] text-[14px] leading-7 text-white/82">
            六个专业训练项目，涵盖景观、规划、建筑改造与生态设计。
          </p>
          <div className="mt-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-white/78">
            <span>{spatialProjects.length} 个项目</span>
            <span className="h-px flex-1 bg-white/35" />
            <span>{expanded ? "已展开" : "查看全部"}</span>
          </div>
        </div>
      </motion.button>

      {/* -------- Level 2: Project grid with inline drawers -------- */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            key="project-grid"
            ref={expandedRef}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 border-t border-line pt-8"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                  Spatial Design
                </div>
                <h3 className="mt-3 font-display text-4xl leading-none text-ink md:text-5xl">
                  全部作品
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-paper-strong px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:border-ink hover:bg-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                收起
              </button>
            </div>

            <motion.div
              className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              variants={gridVariants}
              initial="hidden"
              animate="visible"
            >
              {spatialProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                />
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
