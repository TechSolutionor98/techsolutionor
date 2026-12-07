"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const REST = { opacity: 1, y: 0 };
const REVEAL = { opacity: [0.55, 1], y: [14, 0] };

export default function GraphicReveal({ as = "div", children, delay = 0, ...props }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px 32px 0px" });
  const reducedMotion = useReducedMotion();
  const Element = motion[as];

  return (
    <Element
      {...props}
      ref={ref}
      initial={false}
      animate={inView && !reducedMotion ? REVEAL : REST}
      transition={{ duration: reducedMotion ? 0 : 0.4, delay: reducedMotion ? 0 : delay, ease: "easeOut" }}
    >
      {children}
    </Element>
  );
}
