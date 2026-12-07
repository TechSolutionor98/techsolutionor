"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { Database, ListChecks, MailCheck, Route } from "lucide-react";
import { HighlightWord, SectionHeading } from "@/components/Typography";
import checkoutArtwork from "@/public/images/laravel/checkout-route.webp";
import validationArtwork from "@/public/images/laravel/order-validation.webp";
import databaseArtwork from "@/public/images/laravel/database-commit.webp";
import confirmationArtwork from "@/public/images/laravel/confirmation-queue.webp";
import checkoutReel from "@/public/images/laravel/reel-checkout.webp";
import validationReel from "@/public/images/laravel/reel-validation.webp";
import databaseReel from "@/public/images/laravel/reel-database.webp";
import confirmationReel from "@/public/images/laravel/reel-confirmation.webp";
import cartReel from "@/public/images/laravel/reel-cart.webp";
import addressReel from "@/public/images/laravel/reel-address.webp";
import paymentReel from "@/public/images/laravel/reel-payment.webp";
import fulfillmentReel from "@/public/images/laravel/reel-fulfillment.webp";
import trackingReel from "@/public/images/laravel/reel-tracking.webp";
import notificationReel from "@/public/images/laravel/reel-notification.webp";
import styles from "./LaravelMotion.module.css";

const REEL_IMAGES = [
  checkoutReel,
  cartReel,
  checkoutArtwork,
  addressReel,
  validationReel,
  validationArtwork,
  paymentReel,
  databaseReel,
  fulfillmentReel,
  databaseArtwork,
  trackingReel,
  confirmationReel,
  confirmationArtwork,
  notificationReel,
];
const REEL_FRAMES = [...REEL_IMAGES, ...REEL_IMAGES];
const FRAME_COUNT = REEL_FRAMES.length;
const FRAME_ANGLE = (2 * Math.PI) / FRAME_COUNT;
const FRAME_SPACING = 1.075;
const FRAME_SIZES = "(min-width: 1152px) 112px, (min-width: 640px) 10vw, 62px";
const ENTRY_DURATION_SECONDS = 1.55;
const STRIP_HOLD_MS = 1800;
const STRIP_SPEED = 0.68;
const RING_SPEED = 0.46;
const START_RAMP_SECONDS = 0.55;
const BEND_DURATION_SECONDS = 2.8;
const CHECKOUT_STEPS = [
  {
    title: "Routing",
    description: "Send the checkout request to the order controller.",
    icon: Route,
  },
  {
    title: "Form Requests",
    description: "Check product IDs and quantities before saving the order.",
    icon: ListChecks,
  },
  {
    title: "Database transactions",
    description: "Commit the order and its line items together.",
    icon: Database,
  },
  {
    title: "Queues",
    description: "Queue the confirmation email after the order commits.",
    icon: MailCheck,
  },
];

function getFrameDistance(index, offset) {
  const shifted = index - offset + FRAME_COUNT / 2;
  return ((shifted % FRAME_COUNT) + FRAME_COUNT) % FRAME_COUNT - FRAME_COUNT / 2;
}

function getFrameTransform(distance, curvature) {
  if (curvature === 0) {
    return `translate3d(calc(var(--frame-width) * ${(distance * FRAME_SPACING).toFixed(4)}), 0, 0)`;
  }

  // Widen the arc as it flattens so adjacent frames keep the same spacing.
  const angle = FRAME_ANGLE * curvature;
  const radius = FRAME_SPACING / (2 * Math.sin(angle / 2));
  const yaw = distance * angle;
  const x = radius * Math.sin(yaw);
  const z = -2 * radius * Math.sin(yaw / 2) ** 2;

  return `translate3d(calc(var(--frame-width) * ${x.toFixed(4)}), 0, calc(var(--frame-width) * ${z.toFixed(4)})) rotateY(${(yaw * 180 / Math.PI).toFixed(3)}deg)`;
}

function ReelFrame({ image, index, position, curvature }) {
  const transform = useTransform(() => getFrameTransform(
    getFrameDistance(index, position.get()),
    curvature.get(),
  ));
  const opacity = useTransform(() => {
    // Soften the repeating seam only while the strip is bending.
    const distance = Math.abs(getFrameDistance(index, position.get()));
    const edge = Math.min(1, (FRAME_COUNT / 2 - distance) / 1.4);
    const seam = 1 - edge * edge * (3 - 2 * edge);
    const bend = curvature.get();
    return 1 - seam * 4 * bend * (1 - bend);
  });

  return (
    <motion.div className={styles.orbitTile} style={{ transform, opacity }}>
      <div className={styles.reelImage}>
        <Image src={image} alt="" fill sizes={FRAME_SIZES} className="object-cover" />
      </div>
      <div className={styles.rearTint} />
    </motion.div>
  );
}

export default function LaravelRequestLifecycle() {
  const reelRef = useRef(null);
  const isInView = useInView(reelRef, { amount: 0.25 });
  const reducedMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(true);
  const [hasEntered, setHasEntered] = useState(false);
  const [isRing, setIsRing] = useState(false);
  const entryProgress = useMotionValue(0);
  const position = useMotionValue(0);
  const curvature = useMotionValue(0);
  const entryX = useTransform(entryProgress, [0, 1], ["104%", "0%"]);
  const reelTilt = useTransform(curvature, (progress) =>
    `translateY(calc(var(--frame-width) * ${(progress * 0.45).toFixed(4)})) rotateX(${(-8 * progress).toFixed(3)}deg)`
  );

  useEffect(() => {
    if (!isPlaying || !isInView || reducedMotion) return;

    let previousTime = performance.now();
    let elapsed = 0;
    let playbackFrame;

    function advance(time) {
      // Cap the first frame after a stalled or hidden browser tab.
      const delta = Math.max(0, Math.min(time - previousTime, 40)) / 1000;
      previousTime = time;
      elapsed += delta;

      const ramp = Math.min(elapsed / START_RAMP_SECONDS, 1);
      const acceleration = ramp * ramp * (3 - 2 * ramp);
      const bend = curvature.get();
      const speed = STRIP_SPEED + (RING_SPEED - STRIP_SPEED) * bend;
      const bendPacing = 1 - 0.38 * Math.sin(Math.PI * bend);
      position.set((position.get() + speed * bendPacing * acceleration * delta) % FRAME_COUNT);

      playbackFrame = window.requestAnimationFrame(advance);
    }

    playbackFrame = window.requestAnimationFrame(advance);
    return () => window.cancelAnimationFrame(playbackFrame);
  }, [curvature, isInView, isPlaying, position, reducedMotion]);

  useEffect(() => {
    if (hasEntered || !isInView || !isPlaying || reducedMotion) return;

    const entrance = animate(entryProgress, 1, {
      duration: ENTRY_DURATION_SECONDS * (1 - entryProgress.get()),
      ease: [0.36, 0, 0.22, 1],
      onComplete: () => setHasEntered(true),
    });
    return () => entrance.stop();
  }, [entryProgress, hasEntered, isInView, isPlaying, reducedMotion]);

  useEffect(() => {
    const remainingBend = 1 - curvature.get();
    if (reducedMotion || !isInView || !isRing || !isPlaying || remainingBend <= 0) return;

    const morph = animate(curvature, 1, {
      duration: BEND_DURATION_SECONDS * remainingBend,
      ease: [0.42, 0, 0.5, 1],
    });
    return () => morph.stop();
  }, [curvature, isInView, isPlaying, isRing, reducedMotion]);

  useEffect(() => {
    if (!hasEntered || isRing || !isPlaying || !isInView || reducedMotion) return;

    const intro = window.setTimeout(() => setIsRing(true), STRIP_HOLD_MS);

    return () => window.clearTimeout(intro);
  }, [hasEntered, isInView, isPlaying, isRing, reducedMotion]);

  return (
    <section aria-labelledby="laravel-request-lifecycle" className="bg-white pt-14 pb-12 sm:pt-20 sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-9 flex flex-col gap-4 sm:mb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="min-w-0">
            <SectionHeading id="laravel-request-lifecycle" className="scroll-mt-28">
              How Laravel{" "}
              <HighlightWord className="text-[#247529]!">Processes Orders.</HighlightWord>
            </SectionHeading>
          </div>
          <p className="max-w-md font-jakarta text-base leading-relaxed text-muted-strong max-sm:pr-10 lg:max-w-[30ch] lg:shrink-0">
            Follow a sample checkout from the first API request to a queued confirmation email.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-white">
          <div id="laravel-visual-reel" ref={reelRef} aria-hidden="true" className={styles.reel}>
            <motion.div style={{ x: entryX }} className={styles.entryLane}>
              <div className={styles.camera}>
                <motion.div style={{ transform: reelTilt }} className={styles.orbitAxis}>
                  {REEL_FRAMES.map((image, index) => (
                    <ReelFrame key={index} image={image} index={index} position={position} curvature={curvature} />
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </div>
          <button
            type="button"
            onClick={() => setIsPlaying((playing) => !playing)}
            aria-label={isPlaying ? "Pause image reel" : "Resume image reel"}
            aria-controls="laravel-visual-reel"
            className="absolute inset-0 z-10 cursor-pointer rounded-3xl bg-transparent focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#247529] motion-reduce:hidden"
          />
        </div>

        <div className="mt-9 grid gap-6 max-sm:pr-10 sm:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,4fr)] lg:gap-10">
          <div>
            <h3 id="laravel-checkout-steps" className="font-display text-xl uppercase leading-tight text-[#0D0F12] sm:text-2xl">
              Inside the checkout
            </h3>
            <p className="mt-3 inline-flex items-center gap-2 rounded-lg bg-brand-50 px-2.5 py-1.5 font-mono text-xs text-brand-950">
              <span className="font-bold text-[#247529]">POST</span>
              <code>/api/orders</code>
            </p>
          </div>
          <ol role="list" aria-labelledby="laravel-checkout-steps" className="grid grid-cols-2 gap-x-5 gap-y-6 lg:grid-cols-4">
            {CHECKOUT_STEPS.map(({ icon: Icon, title, description }) => (
              <li key={title} className="min-w-0">
                <span className="grid size-9 place-items-center rounded-full bg-brand-50 text-[#247529]" aria-hidden="true">
                  <Icon className="size-4" />
                </span>
                <h4 className="mt-2.5 font-jakarta text-sm font-bold text-[#164326] sm:text-base">{title}</h4>
                <p className="mt-1 max-w-[28ch] font-jakarta text-sm leading-relaxed text-muted-strong">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
