"use client";

import React, { useEffect, useRef } from "react";

/**
 * Page-scoped motion layer for /technologies/html.
 * Adds ambient lighting, scroll reveals, floating graphics,
 * pointer tilt and hover micro-interactions without touching
 * the shared section components.
 */

const MOTION_CSS = `
.html-motion {
  position: relative;
  isolation: isolate;
  background: #ffffff;
}

/* Ambient light layer */
.html-motion .hm-ambient {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}
.html-motion .hm-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(70px);
  will-change: transform;
}
.html-motion .hm-blob--a {
  width: 46rem;
  height: 46rem;
  top: -16rem;
  right: -14rem;
  background: radial-gradient(circle, rgba(65, 179, 73, 0.20), rgba(65, 179, 73, 0) 68%);
  animation: hm-drift-a 28s ease-in-out infinite alternate;
}
.html-motion .hm-blob--b {
  width: 40rem;
  height: 40rem;
  bottom: -18rem;
  left: -16rem;
  background: radial-gradient(circle, rgba(44, 148, 52, 0.16), rgba(44, 148, 52, 0) 68%);
  animation: hm-drift-b 34s ease-in-out infinite alternate;
}
.html-motion .hm-grain {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(22, 67, 38, 0.10) 1px, transparent 1px);
  background-size: 34px 34px;
  opacity: 0.35;
  mask-image: radial-gradient(circle at 50% 30%, black, transparent 78%);
  -webkit-mask-image: radial-gradient(circle at 50% 30%, black, transparent 78%);
}
.html-motion > .hm-content { position: relative; z-index: 1; }

/* Sections sit above the ambient glow */
.html-motion section { background-color: transparent !important; }

/* Animated gradient on the hero accent line */
.html-motion h1 span[class*="bg-clip-text"] {
  background-size: 220% 100%;
  background-position: 0% 50%;
  animation: hm-shimmer 11s ease-in-out infinite;
}

/* Scroll reveal */
.html-motion[data-hm-ready="true"] [data-hm] {
  opacity: 0;
  transform: translate3d(0, 24px, 0);
  transition:
    opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1) var(--hm-delay, 0ms),
    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) var(--hm-delay, 0ms);
}
.html-motion [data-hm].hm-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

/* Floating graphics */
.html-motion .hm-float {
  animation: hm-float 8s ease-in-out infinite;
  animation-delay: var(--hm-float-delay, 0s);
}

/* 3D depth on hover */
.html-motion .hm-tilt {
  transform-style: preserve-3d;
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease;
  will-change: transform;
}

/* Card hover */
.html-motion .hm-card {
  transition: box-shadow 0.5s ease, border-color 0.5s ease;
}
.html-motion .hm-card:hover {
  border-color: #2e8234 !important;
  box-shadow: 0 22px 60px rgba(22, 67, 38, 0.14);
}

/* FAQ rows */
.html-motion button[aria-expanded] {
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease, border-color 0.2s ease;
}
.html-motion button[aria-expanded]:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 26px rgba(22, 67, 38, 0.1);
}
.html-motion button[aria-expanded]:active {
  transform: translateY(0);
}

@keyframes hm-drift-a {
  from { transform: translate3d(0, 0, 0) scale(1); }
  to { transform: translate3d(-4rem, 3rem, 0) scale(1.12); }
}
@keyframes hm-drift-b {
  from { transform: translate3d(0, 0, 0) scale(1.05); }
  to { transform: translate3d(4rem, -3rem, 0) scale(1); }
}
@keyframes hm-shimmer {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}
@keyframes hm-float {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(0, -9px, 0); }
}

@media (prefers-reduced-motion: reduce) {
  .html-motion *,
  .html-motion *::before,
  .html-motion *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0ms !important;
  }
  .html-motion[data-hm-ready="true"] [data-hm] {
    opacity: 1 !important;
    transform: none !important;
  }
  .html-motion .hm-tilt { transform: none !important; }
}
`;

const HtmlMotion = ({ children }) => {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) return;

    const cleanups = [];

    // ---- Scroll reveal ----
    const isStageable = (el) => {
      if (el.nodeType !== 1) return false;
      if (el.tagName === "SCRIPT" || el.tagName === "STYLE") return false;
      const style = window.getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden") return false;
      if (style.position === "absolute" || style.position === "fixed") return false;
      return true;
    };

    const revealEls = [];
    root.querySelectorAll("section").forEach((section) => {
      const wrappers = Array.from(section.children).filter(isStageable);
      wrappers.forEach((holder) => {
        if (holder.tagName !== "DIV") return;
        Array.from(holder.children).forEach((el, index) => {
          if (!isStageable(el)) return;
          if (el.hasAttribute("data-hm")) return;
          el.setAttribute("data-hm", "");
          el.style.setProperty("--hm-delay", `${Math.min(index, 5) * 80}ms`);
          revealEls.push(el);
        });
      });
    });

    const io =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("hm-in");
                io.unobserve(entry.target);
              });
            },
            { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
          )
        : null;

    if (io) cleanups.push(() => io.disconnect());

    // Show anything already on screen at once (no flash), reveal the rest on scroll.
    const frame = requestAnimationFrame(() => {
      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const onScreen = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
        if (onScreen || !io) {
          el.classList.add("hm-in");
        } else {
          io.observe(el);
        }
      });
      root.setAttribute("data-hm-ready", "true");
    });
    cleanups.push(() => cancelAnimationFrame(frame));

    // ---- Floating illustrations ----
    const floatEls = [];
    root.querySelectorAll("section svg").forEach((svg) => {
      if (svg.closest(".w-40")) floatEls.push(svg);
    });
    floatEls.forEach((el, index) => {
      el.classList.add("hm-float");
      el.style.setProperty("--hm-float-delay", `${(index % 3) * 0.9}s`);
    });

    // ---- Card hover + 3D tilt ----
    root.querySelectorAll('section [class*="border-[#41B349]"]').forEach((el) => {
      el.classList.add("hm-card");
    });

    const tiltEls = [];
    root.querySelectorAll("section .w-40").forEach((el) => tiltEls.push(el));
    root.querySelectorAll('section [class*="aspect-[16/10]"]').forEach((el) => tiltEls.push(el));

    tiltEls.forEach((el) => {
      el.classList.add("hm-tilt");
      const onMove = (event) => {
        if (event.pointerType === "touch") return;
        const rect = el.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 7).toFixed(2)}deg) translateZ(0)`;
      };
      const onLeave = () => {
        el.style.transform = "";
      };
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <div ref={rootRef} className="html-motion">
      <style dangerouslySetInnerHTML={{ __html: MOTION_CSS }} />
      <div className="hm-ambient" aria-hidden="true">
        <div className="hm-blob hm-blob--a" />
        <div className="hm-blob hm-blob--b" />
        <div className="hm-grain" />
      </div>
      <div className="hm-content">{children}</div>
    </div>
  );
};

export default HtmlMotion;
