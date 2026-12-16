"use client";

import { useEffect, type RefObject } from "react";
import { nativeFlowQuery, reducedQuery } from "@/lib/motion";

/**
 * Phones: a row of cards the browser scrolls and snaps by itself. This only keeps the section's
 * `[data-step]` buttons, counter and dots in step with the row; swiping never waits for script.
 * The first time the row comes into view its cards lean sideways once, to show that they move.
 * `contents` identifies the cards shown, so a filtered row is set up afresh.
 */
export function useSwipeRow(root: RefObject<HTMLElement | null>, selectors: { row: string; item: string; counter: string }, contents: string) {
  const { row: rowSelector, item: itemSelector, counter: counterSelector } = selectors;
  useEffect(() => {
    const section = root.current;
    const row = section?.querySelector<HTMLElement>(rowSelector);
    if (!section || !row) return;
    const media = window.matchMedia(nativeFlowQuery);
    const start = () => {
      const items = Array.from(row.querySelectorAll<HTMLElement>(itemSelector));
      const buttons = Array.from(section.querySelectorAll<HTMLButtonElement>("[data-step]"));
      const counter = section.querySelector<HTMLElement>(counterSelector);
      const dots = Array.from(section.querySelectorAll<HTMLElement>("[data-swipe-dot]"));
      const hint = section.querySelector<HTMLElement>("[data-swipe-hint]");
      const last = items.length - 1;
      let index = 0, frame = 0, settle = 0;
      // Quick taps build on the card already on its way rather than the one on screen.
      let pending: number | null = null;
      const center = (item: HTMLElement) => item.offsetLeft + item.offsetWidth / 2;
      const sync = () => {
        frame = 0;
        const middle = row.scrollLeft + row.clientWidth / 2;
        index = items.reduce((best, item, at) => Math.abs(center(item) - middle) < Math.abs(center(items[best]) - middle) ? at : best, 0);
        if (counter) counter.textContent = String(index + 1).padStart(2, "0");
        dots.forEach((dot, at) => dot.toggleAttribute("data-current", at === index));
        if (last > 0 && index === last) hint?.setAttribute("data-done", "");
        const shown = pending ?? index;
        buttons.forEach(button => { button.disabled = Number(button.dataset.step) < 0 ? shown <= 0 : shown >= last; });
      };
      const scroll = () => {
        if (!frame) frame = requestAnimationFrame(sync);
        window.clearTimeout(settle);
        settle = window.setTimeout(() => { pending = null; sync(); }, 160);
      };
      const press = (event: MouseEvent) => {
        const target = Math.max(0, Math.min(last, (pending ?? index) + Number((event.currentTarget as HTMLElement).dataset.step)));
        if (!items[target]) return;
        pending = target;
        row.scrollTo({ left: center(items[target]) - row.clientWidth / 2, behavior: window.matchMedia(reducedQuery).matches ? "instant" : "smooth" });
        scroll();
      };
      row.addEventListener("scroll", scroll, { passive: true });
      buttons.forEach(button => button.addEventListener("click", press));
      sync();
      const nudge = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        nudge.disconnect();
        if (last < 1 || row.scrollLeft > 4 || window.matchMedia(reducedQuery).matches) return;
        // `translate`, so it adds to the cards' own transform and leaves the snapping alone.
        items.slice(0, 2).forEach(item => item.animate(
          [{ translate: "0" }, { translate: "-64px", offset: 0.3 }, { translate: "0", offset: 0.55 }, { translate: "-28px", offset: 0.75 }, { translate: "0" }],
          { duration: 1500, delay: 350, easing: "ease-in-out" },
        ));
      }, { threshold: 0.45 });
      nudge.observe(row);
      return () => {
        nudge.disconnect();
        hint?.removeAttribute("data-done");
        cancelAnimationFrame(frame);
        window.clearTimeout(settle);
        row.removeEventListener("scroll", scroll);
        buttons.forEach(button => { button.removeEventListener("click", press); button.disabled = false; });
        row.scrollLeft = 0;
      };
    };
    let stop = media.matches ? start() : null;
    const change = () => { stop?.(); stop = media.matches ? start() : null; };
    media.addEventListener("change", change);
    return () => { media.removeEventListener("change", change); stop?.(); };
  }, [root, rowSelector, itemSelector, counterSelector, contents]);
}
