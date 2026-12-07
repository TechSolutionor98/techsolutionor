"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import styles from "./LaravelMotion.module.css";

export default function LaravelReveal({ children, hero = false, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px 24px 0px" });

  return (
    <div ref={ref} className={`${hero ? styles.hero : styles.section} ${className}`} data-laravel-reveal={inView ? "entered" : "ready"}>
      {children}
    </div>
  );
}
