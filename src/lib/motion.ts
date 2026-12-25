import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;
let scrollLockCount = 0;
let savedOverflow = "";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function initSmoothScroll(): () => void {
  if (typeof window === "undefined" || prefersReducedMotion()) {
    return () => {};
  }

  const lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    touchMultiplier: 1.4,
    anchors: false,
  });

  activeLenis = lenis;

  const onScroll = () => {
    ScrollTrigger.update();
  };
  lenis.on("scroll", onScroll);

  const onTick = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  if (scrollLockCount > 0) {
    lenis.stop();
  }

  const onLoad = () => ScrollTrigger.refresh();
  window.addEventListener("load", onLoad, { once: true });

  return () => {
    window.removeEventListener("load", onLoad);
    gsap.ticker.remove(onTick);
    lenis.off("scroll", onScroll);
    lenis.destroy();
    if (activeLenis === lenis) {
      activeLenis = null;
    }
  };
}

export function lockScroll(): void {
  if (typeof document === "undefined") return;
  scrollLockCount += 1;
  if (scrollLockCount === 1) {
    savedOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    activeLenis?.stop();
  }
}

export function unlockScroll(): void {
  if (typeof document === "undefined") return;
  scrollLockCount = Math.max(0, scrollLockCount - 1);
  if (scrollLockCount === 0) {
    document.body.style.overflow = savedOverflow;
    activeLenis?.start();
  }
}

export function scrollToTarget(target: string | number): void {
  if (typeof window === "undefined") return;

  if (target === 0 || target === "#top") {
    if (activeLenis && !prefersReducedMotion()) {
      activeLenis.scrollTo(0, { duration: 0.9 });
    } else {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
    return;
  }

  if (typeof target === "number") {
    if (activeLenis && !prefersReducedMotion()) {
      activeLenis.scrollTo(target, { duration: 0.85 });
    } else {
      window.scrollTo({ top: target, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
    return;
  }

  const el = document.querySelector<HTMLElement>(target);
  if (!el) return;

  if (activeLenis && !prefersReducedMotion()) {
    activeLenis.scrollTo(el, { offset: -72, duration: 0.95 });
  } else {
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
  }
}

export { gsap, ScrollTrigger };
