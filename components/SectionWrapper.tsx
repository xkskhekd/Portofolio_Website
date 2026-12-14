"use client";

import { motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";

type Props = {
  id: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

export default function SectionWrapper({ id, children, className, style }: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      style={style}
      className={clsx("px-5 py-14 md:px-6 md:py-24", className)}
    >
      <div style={{ maxWidth: "1152px", margin: "0 auto" }}>{children}</div>
    </motion.section>
  );
}