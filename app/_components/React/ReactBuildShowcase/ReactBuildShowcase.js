"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/Typography";
import styles from "./ReactBuildShowcase.module.css";

const EXAMPLES = [
  { name: "Order operations", file: "fulfillment", color: "#d7e5ee", alt: "Desktop order dashboard with a blue volume chart and fulfillment queue." },
  { name: "Customer portal", file: "portal-account", color: "#e7e1d4", alt: "A phone and desktop showing a customer account and service requests." },
  { name: "Project intake", file: "project-intake", color: "#e5bda8", alt: "Laptop and tablet presenting the stages of a project intake form." },
  { name: "Revenue analytics", file: "analytics", color: "#c4c7df", alt: "Dark desktop analytics interface with revenue metrics and a violet trend chart." },
  { name: "Booking flow", file: "booking", color: "#ded8ee", alt: "Mobile booking interface with a calendar and appointment time slots." },
  { name: "Billing workspace", file: "billing", color: "#ebdfc0", alt: "Desktop billing interface with an invoice list and outstanding total." },
  { name: "Dispatch tracking", file: "dispatch", color: "#d2dbd8", alt: "Mobile dispatch interface with a route map and delivery checklist." },
  { name: "Component library", file: "components", color: "#e5d9dd", alt: "Tablet displaying reusable buttons, color swatches, and dialog components." },
];

const IMAGE_SIZES = "(min-width: 1480px) 240px, (min-width: 900px) 17vw, (min-width: 600px) 210px, 205px";

export default function ReactBuildShowcase() {
  const sectionRef = useRef(null);
  const railRef = useRef(null);
  const drag = useRef(null);
  const frame = useRef(0);
  const [nearViewport, setNearViewport] = useState(false);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const section = sectionRef.current;
    const rail = railRef.current;
    const reveal = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      section.dataset.revealed = "true";
      reveal.disconnect();
    }, { threshold: 0.2 });
    const load = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNearViewport(true);
      load.disconnect();
    }, { rootMargin: "400px 0px" });
    const resize = new ResizeObserver(syncRail);

    reveal.observe(section);
    load.observe(section);
    resize.observe(rail);
    resize.observe(rail.firstElementChild);
    syncRail();

    return () => {
      reveal.disconnect();
      load.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, []);

  function syncRail() {
    if (frame.current) return;

    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const rail = railRef.current;
      if (!rail) return;

      const remaining = rail.scrollWidth - rail.clientWidth - rail.scrollLeft;
      const start = rail.scrollLeft < 2;
      const end = remaining < 2;
      setEdges((previous) => previous.start === start && previous.end === end ? previous : { start, end });
    });
  }

  function moveTo(left) {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    railRef.current.scrollTo({ left, behavior: reducedMotion ? "instant" : "smooth" });
  }

  function browse(direction) {
    if ((direction < 0 && edges.start) || (direction > 0 && edges.end)) return;
    const rail = railRef.current;
    const step = Math.min(rail.clientWidth * 0.68, 290);
    moveTo(rail.scrollLeft + direction * step);
  }

  function handleKeys(event) {
    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault();
        browse(-1);
        break;
      case "ArrowRight":
        event.preventDefault();
        browse(1);
        break;
      case "Home":
        event.preventDefault();
        moveTo(0);
        break;
      case "End":
        event.preventDefault();
        moveTo(event.currentTarget.scrollWidth);
        break;
    }
  }

  function startDrag(event) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const rail = event.currentTarget;
    drag.current = { pointer: event.pointerId, x: event.clientX, left: rail.scrollLeft };
    rail.setPointerCapture(event.pointerId);
  }

  function moveDrag(event) {
    const origin = drag.current;
    if (!origin || origin.pointer !== event.pointerId) return;
    const rail = event.currentTarget;
    const delta = origin.x - event.clientX;
    if (Math.abs(delta) < 4 && !rail.dataset.dragging) return;
    rail.dataset.dragging = "true";
    rail.scrollLeft = origin.left + delta;
  }

  function endDrag(event) {
    if (drag.current?.pointer !== event.pointerId) return;
    drag.current = null;
    delete event.currentTarget.dataset.dragging;
  }

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="react-gallery-heading">
      <header className={styles.heading}>
        <SectionHeading id="react-gallery-heading">What We Build with React</SectionHeading>
        <p>Dashboards, customer portals, and guided workflows built for the people using them.</p>
      </header>

      <div className={styles.shelf}>
        <p id="react-gallery-help" className="sr-only">
          Use the left and right arrow keys to browse the gallery. Home and End jump to either end.
        </p>
        <div
          ref={railRef}
          className={styles.rail}
          id="react-application-gallery"
          role="region"
          aria-label="React application examples"
          aria-describedby="react-gallery-help"
          tabIndex={0}
          data-lenis-prevent-horizontal
          onScroll={syncRail}
          onKeyDown={handleKeys}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
        >
          <div className={styles.track}>
            {EXAMPLES.map(({ name, file, color, alt }) => (
              <figure key={file} className={styles.panel}>
                <div className={styles.frame}>
                  <div className={styles.picture} style={{ backgroundColor: color }}>
                    <Image
                      src={`/technologies/react-gallery/studio/${file}.webp`}
                      alt={alt}
                      fill
                      sizes={IMAGE_SIZES}
                      loading={nearViewport ? "eager" : "lazy"}
                      draggable={false}
                    />
                  </div>
                </div>
                <figcaption>{name}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className={styles.controls}>
          <button type="button" aria-label="Previous examples" aria-controls="react-application-gallery"
            aria-disabled={edges.start} onClick={() => browse(-1)}>
            <ArrowLeft aria-hidden="true" />
          </button>
          <span className={styles.gesture} aria-hidden="true">
            <span className={styles.dragHint}>Drag to explore</span>
            <span className={styles.swipeHint}>Swipe to explore</span>
          </span>
          <button type="button" aria-label="Next examples" aria-controls="react-application-gallery"
            aria-disabled={edges.end} onClick={() => browse(1)}>
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
