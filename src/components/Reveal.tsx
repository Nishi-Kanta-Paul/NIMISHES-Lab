import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Props = {
  children: ReactNode;
  className?: string;
  /** Seconds to wait after the element enters the viewport. */
  delay?: number;
  as?: "div" | "li";
  id?: string;
};

/**
 * Quiet scroll-in: a short fade with a small rise, once per element.
 * With reduced motion the content is rendered as-is, never hidden.
 */
const Reveal = ({ children, className, delay = 0, as = "div", id }: Props) => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    const Tag = as;
    return (
      <Tag id={id} className={className}>
        {children}
      </Tag>
    );
  }

  const Motion = as === "li" ? motion.li : motion.div;
  return (
    <Motion
      id={id}
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Motion>
  );
};

export default Reveal;
