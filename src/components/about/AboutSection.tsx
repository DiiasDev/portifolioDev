"use client";

import { motion } from "framer-motion";

import { AboutProfile } from "@/components/about/AboutProfile";
import { AboutStatsGrid } from "@/components/about/AboutStatsGrid";

type AboutSectionProps = {
  id?: string;
};

export function AboutSection({ id = "sobre" }: AboutSectionProps) {
  const sectionVariants = {
    hidden: { opacity: 0, y: 36 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1] as const,
        staggerChildren: 0.14,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id={id}
      className="border-t border-white/8 bg-[#020817] py-20 scroll-mt-28"
    >
      <div className="mx-auto w-full max-w-[1160px] px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}>
          <motion.header variants={itemVariants} className="mx-auto max-w-3xl text-center">
            <h2 className="text-5xl font-semibold tracking-[-0.03em] text-cyan-400 sm:text-6xl">
              Sobre Mim
            </h2>
            <p className="mt-4 text-lg text-slate-400 sm:text-xl">
              Conheça um pouco da minha trajetória e como posso agregar valor ao
              seu time.
            </p>
          </motion.header>

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-8">
            <motion.div variants={itemVariants} className="lg:col-span-8">
              <AboutProfile />
            </motion.div>
            <motion.div variants={itemVariants} className="w-full lg:col-span-4 lg:justify-self-end">
              <AboutStatsGrid />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
