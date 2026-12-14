"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useIsMobile } from "@/hooks/useIsMobile";

type Props = {
  id: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

export default function SectionWrapper({ id, children, className, style }: Props) {
  const isMobile = useIsMobile();
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      style={{
        padding: isMobile ? "56px 20px" : "96px 24px",
        ...style,
      }}
      className={className}
    >
      <div style={{ maxWidth: "1152px", margin: "0 auto" }}>{children}</div>
    </motion.section>
  );
}