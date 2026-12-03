"use client";

import {useEffect} from "react";
import {usePathname} from "next/navigation";

/**
 * Site-wide micro-interactions — all progressive enhancements, written to stay cheap:
 * IntersectionObserver instead of per-scroll measuring, one rAF per frame at most,
 * and looping animations are paused while they are off-screen.
 *
 *  - `.reveal`          fades elements in as they scroll into view (optional `--d` delay)
 *  - `[data-count]`     numbers count up the first time they are seen
 *  - `.mw`              manifesto words light up as they pass 70% of the screen height
 *  - `.showreel`        hero image grows to full width while scrolling (desktop)
 *  - `[data-anim]`      sections whose CSS animations pause when not visible
 *  - `.spot` / `.tilt` / `.magnetic`   cursor spotlight, 3D tilt and magnetic buttons (mouse only)
 *  - `--progress`       page progress bar
 */
const Reveal = () => {
    const pathname = usePathname();

    useEffect(() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        const all = (sel: string) => Array.prototype.slice.call(document.querySelectorAll(sel)) as HTMLElement[];
        const root = document.documentElement;
        const observers: IntersectionObserver[] = [];
        const supportsIO = "IntersectionObserver" in window;

        /* ---- count-up ---- */
        const countUp = (el: HTMLElement) => {
            const m = (el.getAttribute("data-count") || "").match(/^([\d.]+)(.*)$/);
            if (!m || reduced) return;
            const target = parseFloat(m[1]);
            const decimals = (m[1].split(".")[1] || "").length;
            const start = performance.now();
            const tick = (now: number) => {
                const p = Math.min(1, (now - start) / 1400);
                el.textContent = (target * (1 - Math.pow(1 - p, 4))).toFixed(decimals) + m[2];
                if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        };

        if (!supportsIO) {
            all(".reveal, .mw").forEach((el) => el.classList.add("is-visible", "on"));
        } else {
            /* ---- reveal + count-up ---- */
            const revealIO = new IntersectionObserver(
                (entries) => entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const el = entry.target as HTMLElement;
                    el.classList.add("is-visible");
                    if (el.hasAttribute("data-count") && !el.dataset.counted) {
                        el.dataset.counted = "1";
                        countUp(el);
                    }
                    revealIO.unobserve(el);
                }),
                {rootMargin: "0px 0px -8% 0px", threshold: 0.08}
            );
            all(".reveal:not(.is-visible), [data-count]").forEach((el) => revealIO.observe(el));
            observers.push(revealIO);

            /* ---- manifesto words: lit once they are above 70% of the viewport ---- */
            const wordIO = new IntersectionObserver(
                (entries) => entries.forEach((entry) => {
                    const below = entry.boundingClientRect.top > (entry.rootBounds ? entry.rootBounds.bottom : window.innerHeight);
                    (entry.target as HTMLElement).classList.toggle("on", entry.isIntersecting || !below);
                }),
                {rootMargin: "0px 0px -30% 0px"}
            );
            all(".mw").forEach((el) => (reduced ? el.classList.add("on") : wordIO.observe(el)));
            observers.push(wordIO);

            /* ---- pause looping animations while off-screen ---- */
            const animIO = new IntersectionObserver(
                (entries) => entries.forEach((e) => e.target.classList.toggle("is-offscreen", !e.isIntersecting)),
                {rootMargin: "100px 0px"}
            );
            all("[data-anim]").forEach((el) => animIO.observe(el));
            observers.push(animIO);
        }

        /* ---- scroll: progress bar + showreel scale (one rAF per frame) ---- */
        const reel = document.querySelector(".showreel") as HTMLElement | null;
        const reelActive = !!reel && !reduced && window.innerWidth > 900;
        let ticking = false;
        const onScroll = () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                ticking = false;
                const y = window.scrollY;
                const max = root.scrollHeight - window.innerHeight;
                root.style.setProperty("--progress", String(max > 0 ? y / max : 0));
                if (reelActive && y < window.innerHeight * 1.6) {
                    const r = reel!.getBoundingClientRect();
                    const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight * 0.9)));
                    reel!.style.setProperty("--sr", p.toFixed(3));
                }
            });
        };
        onScroll();
        window.addEventListener("scroll", onScroll, {passive: true});

        /* ---- pointer effects (mouse only, batched per frame) ---- */
        let lastEvent: PointerEvent | null = null;
        let pointerQueued = false;
        let tilted: HTMLElement | null = null;
        let magnet: HTMLElement | null = null;

        const resetTilt = () => {
            if (!tilted) return;
            tilted.classList.remove("tilting");
            tilted.style.removeProperty("--rx");
            tilted.style.removeProperty("--ry");
            tilted = null;
        };

        const applyPointer = () => {
            pointerQueued = false;
            const e = lastEvent;
            if (!e) return;
            const target = e.target as HTMLElement | null;

            const card = target && (target.closest(".spot") as HTMLElement | null);
            if (card) {
                const r = card.getBoundingClientRect();
                card.style.setProperty("--mx", `${e.clientX - r.left}px`);
                card.style.setProperty("--my", `${e.clientY - r.top}px`);
            }
            if (reduced) return;

            const tilt = target && (target.closest(".tilt") as HTMLElement | null);
            if (tilt !== tilted) resetTilt();
            if (tilt) {
                const r = tilt.getBoundingClientRect();
                tilted = tilt;
                tilt.classList.add("tilting");
                tilt.style.setProperty("--rx", `${(-((e.clientY - r.top) / r.height - 0.5) * 6).toFixed(2)}deg`);
                tilt.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 8).toFixed(2)}deg`);
            }

            const m = target && (target.closest(".magnetic") as HTMLElement | null);
            if (magnet && magnet !== m) {
                magnet.style.transform = "";
                magnet = null;
            }
            if (m) {
                const r = m.getBoundingClientRect();
                magnet = m;
                m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
            }
        };

        const onMove = (e: PointerEvent) => {
            lastEvent = e;
            if (!pointerQueued) {
                pointerQueued = true;
                requestAnimationFrame(applyPointer);
            }
        };

        if (fine) window.addEventListener("pointermove", onMove, {passive: true});

        return () => {
            observers.forEach((o) => o.disconnect());
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("pointermove", onMove);
            resetTilt();
            if (magnet) magnet.style.transform = "";
        };
    }, [pathname]);

    return null;
};

export default Reveal;
