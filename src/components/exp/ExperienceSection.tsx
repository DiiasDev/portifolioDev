"use client";

import { motion } from "framer-motion";

import { ExperienceCard } from "@/components/exp/ExperienceCard";
import { EXPERIENCES } from "@/components/exp/exp-data";

type ExperienceSectionProps = {
  id?: string;
};

export function ExperienceSection({ id = "experiencia" }: ExperienceSectionProps) {
  const sectionVariants = {
    hidden: { opacity: 0, y: 28 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id={id}
      className="border-t border-white/8 bg-[#020817] py-16 scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-[1120px] px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
        >
          <motion.header variants={itemVariants} className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-semibold tracking-[-0.03em] text-cyan-400 sm:text-5xl">
              Experiência Profissional
            </h2>
            <p className="mt-3 text-base text-slate-400 sm:text-lg">
              Minha trajetória profissional e principais contribuições.
            </p>
          </motion.header>

          <div className="mt-10 space-y-5">
            {EXPERIENCES.map((item) => (
              <motion.div key={item.id} variants={itemVariants}>
                <ExperienceCard item={item} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
