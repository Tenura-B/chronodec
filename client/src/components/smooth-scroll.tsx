"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Titles and containers that rise into view as their section scrolls in.
const REVEAL_SELECTOR = [
  "section h2",
  "section article",
  "section .grid > *",
  "section [data-reveal]",
].join(", ");

/** Lenis smooth scrolling plus a reveal-up animation for section titles and cards. */
export default function SmoothScroll() {
  const pathname = usePathname();

  // Lenis runs once for the whole app.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.1 });
    return () => lenis.destroy();
  }, []);

  // Re-scan for reveal targets on every route change.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Wait until React has hydrated the page: splitting title text before then
    // causes a hydration mismatch and React throws the changes away.
    let cleanup = () => {};
    let timer = 0;
    let tries = 0;
    const schedule = () => {
      timer = window.setTimeout(() => {
        // React tags each node it has hydrated with a "__reactFiber$..." key.
        const hydrated = Array.from(document.querySelectorAll("section h2")).every((el) =>
          Object.keys(el).some((k) => k.startsWith("__reactFiber")),
        );
        if (hydrated || ++tries > 40) cleanup = scan();
        else schedule();
      }, 100);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      window.removeEventListener("load", schedule);
      window.clearTimeout(timer);
      cleanup();
    };
  }, [pathname]);

  return null;
}

function scan() {
  {
    const hero = document.querySelector("section");
    const vh = window.innerHeight;
    const targets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)).filter(
      (el) =>
        !(hero && hero.contains(el)) &&
        // Skip nested matches so a card and its title don't both animate.
        !el.parentElement?.closest(REVEAL_SELECTOR) &&
        el.getBoundingClientRect().top > vh * 0.9,
    );

    // Web Animations with composite "add" keep each element's own transform classes intact.
    const animations = new Map<Element, Animation | Animation[]>();
    const restores: (() => void)[] = [];
    targets.forEach((el) => {
      if (el.tagName === "H2") {
        const { words, restore } = splitWords(el);
        restores.push(restore);
        const anims = words.map((w, i) => {
          const a = w.animate(
            [
              { transform: "translateY(110%) rotate(4deg)", opacity: 0 },
              { transform: "translateY(0) rotate(0deg)", opacity: 1 },
            ],
            { duration: 900, delay: i * 45, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
          );
          a.pause();
          return a;
        });
        animations.set(el, anims);
        return;
      }
      const anim = el.animate(
        [
          { opacity: 0, transform: "translateY(48px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 900, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards", composite: "add" },
      );
      anim.pause();
      animations.set(el, anim);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        // Stagger siblings that enter together.
        let delay = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const anim = animations.get(entry.target);
          observer.unobserve(entry.target);
          if (!anim) return;
          if (Array.isArray(anim)) {
            anim.forEach((a, i) => {
              a.effect?.updateTiming({ delay: delay + i * 45 });
              a.play();
            });
          } else {
            anim.effect?.updateTiming({ delay });
            anim.play();
          }
          delay += 90;
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );
    targets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      animations.forEach((anim) => (Array.isArray(anim) ? anim : [anim]).forEach((a) => a.cancel()));
      restores.forEach((restore) => restore());
    };
  }
}

/**
 * Wraps each word of a heading in a masked span so it can slide up.
 * Returns a restore function that puts React's original text nodes back.
 */
function splitWords(el: HTMLElement) {
  const textNodes: Text[] = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) textNodes.push(walker.currentNode as Text);

  const words: HTMLElement[] = [];
  const swaps: { original: Text; parts: Node[] }[] = [];

  textNodes.forEach((node) => {
    const text = node.nodeValue ?? "";
    if (!text.trim()) return;
    const parts: Node[] = [];
    text.split(/(\s+)/).forEach((chunk) => {
      if (!chunk) return;
      if (/^\s+$/.test(chunk)) {
        parts.push(document.createTextNode(chunk));
        return;
      }
      const mask = document.createElement("span");
      mask.style.cssText =
        "display:inline-block;overflow:hidden;vertical-align:bottom;padding-bottom:0.12em;margin-bottom:-0.12em;";
      const inner = document.createElement("span");
      inner.style.display = "inline-block";
      inner.textContent = chunk;
      mask.appendChild(inner);
      parts.push(mask);
      words.push(inner);
    });
    node.replaceWith(...parts);
    swaps.push({ original: node, parts });
  });

  const restore = () => {
    swaps.forEach(({ original, parts }) => {
      const first = parts[0];
      if (!first?.parentNode) return;
      first.parentNode.insertBefore(original, first);
      parts.forEach((p) => p.parentNode?.removeChild(p));
    });
  };

  return { words, restore };
}
