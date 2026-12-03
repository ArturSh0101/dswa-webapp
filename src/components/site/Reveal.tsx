"use client";

import {useEffect} from "react";
import {usePathname} from "next/navigation";

/**
 * Site-wide micro-interactions. Everything is a progressive enhancement — the content works without JS.
 *  - `.reveal`        fades elements in as they scroll into view (optional `--d` delay)
 *  - `[data-count]`   numbers count up the first time they are seen
 *  - `.spot`          cursor spotlight + glowing border on cards
 *  - `.magnetic`      buttons lean toward the cursor
 *  - `.tilt`          cards tilt in 3D under the cursor
 *  - `.stage`         hero dashboard follows the mouse with parallax depth
 *  - `.mw`            manifesto words light up one by one while scrolling
 *  - `.showreel`      hero image grows to full width while scrolling
 *  - `.scroll-progress` / `.cursor-glow`  page progress bar and soft cursor light
 */
const Reveal = () => {
    const pathname = usePathname();

    useEffect(() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        const all = (sel: string) => Array.prototype.slice.call(document.querySelectorAll(sel)) as HTMLElement[];
        const root = document.documentElement;

        /* ---- count-up ---- */
        const countUp = (el: HTMLElement) => {
            const m = (el.getAttribute("data-count") || "").match(/^([\d.]+)(.*)$/);
            if (!m || reduced) return;
            const target = parseFloat(m[1]);
            const decimals = (m[1].split(".")[1] || "").length;
            const start = performance.now();
            const tick = (now: number) => {
                const p = Math.min(1, (now - start) / 1600);
                el.textContent = (target * (1 - Math.pow(1 - p, 4))).toFixed(decimals) + m[2];
                if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        };

        /* ---- reveal on scroll ---- */
        const items = all(".reveal:not(.is-visible), [data-count]");
        let io: IntersectionObserver | undefined;
        if ("IntersectionObserver" in window) {
            io = new IntersectionObserver(
                (entries) => entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const el = entry.target as HTMLElement;
                    el.classList.add("is-visible");
                    if (el.hasAttribute("data-count") && !el.dataset.counted) {
                        el.dataset.counted = "1";
                        countUp(el);
                    }
                    io!.unobserve(el);
                }),
                {rootMargin: "0px 0px -8% 0px", threshold: 0.08}
            );
            items.forEach((el) => io!.observe(el));
        } else {
            items.forEach((el) => el.classList.add("is-visible"));
        }

        /* ---- scroll-driven: progress bar + manifesto words ---- */
        const words = all(".mw");
        const reel = document.querySelector(".showreel") as HTMLElement | null;
        let ticking = false;
        const onScroll = () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                ticking = false;
                const max = root.scrollHeight - window.innerHeight;
                root.style.setProperty("--progress", String(max > 0 ? window.scrollY / max : 0));
                if (reel && !reduced) {
                    // showreel grows from 90% to full width as it scrolls into view
                    const r = reel.getBoundingClientRect();
                    const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight * 0.9)));
                    reel.style.setProperty("--sr", p.toFixed(3));
                }
                const line = window.innerHeight * 0.72;
                for (let i = 0; i < words.length; i++) {
                    const top = words[i].getBoundingClientRect().top;
                    words[i].classList.toggle("on", reduced || top < line);
                }
            });
        };
        onScroll();
        window.addEventListener("scroll", onScroll, {passive: true});
        window.addEventListener("resize", onScroll);

        /* ---- pointer effects (desktop only) ---- */
        const magnets = all(".magnetic");
        const stage = document.querySelector(".stage") as HTMLElement | null;
        const glow = document.querySelector(".cursor-glow") as HTMLElement | null;
        let gx = window.innerWidth / 2, gy = window.innerHeight / 2, tx = gx, ty = gy, raf = 0;

        const animateGlow = () => {
            gx += (tx - gx) * 0.12;
            gy += (ty - gy) * 0.12;
            if (glow) glow.style.transform = `translate(${gx}px, ${gy}px)`;
            raf = requestAnimationFrame(animateGlow);
        };

        const onMove = (e: PointerEvent) => {
            tx = e.clientX;
            ty = e.clientY;
            const target = e.target as HTMLElement | null;

            const card = target && (target.closest(".spot") as HTMLElement | null);
            if (card) {
                const r = card.getBoundingClientRect();
                card.style.setProperty("--mx", `${e.clientX - r.left}px`);
                card.style.setProperty("--my", `${e.clientY - r.top}px`);
            }
            if (reduced) return;

            const tilt = target && (target.closest(".tilt") as HTMLElement | null);
            all(".tilt.tilting").forEach((el) => {
                if (el !== tilt) {
                    el.classList.remove("tilting");
                    el.style.setProperty("--rx", "0deg");
                    el.style.setProperty("--ry", "0deg");
                }
            });
            if (tilt) {
                const r = tilt.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width - 0.5;
                const py = (e.clientY - r.top) / r.height - 0.5;
                tilt.classList.add("tilting");
                tilt.style.setProperty("--rx", `${(-py * 6).toFixed(2)}deg`);
                tilt.style.setProperty("--ry", `${(px * 8).toFixed(2)}deg`);
            }

            if (stage) {
                const r = stage.getBoundingClientRect();
                if (r.bottom > 0 && r.top < window.innerHeight) {
                    const px = (e.clientX / window.innerWidth - 0.5) * 2;
                    const py = (e.clientY / window.innerHeight - 0.5) * 2;
                    stage.style.setProperty("--px", px.toFixed(3));
                    stage.style.setProperty("--py", py.toFixed(3));
                }
            }

            magnets.forEach((m) => {
                const r = m.getBoundingClientRect();
                const dx = e.clientX - (r.left + r.width / 2);
                const dy = e.clientY - (r.top + r.height / 2);
                if (Math.hypot(dx, dy) < 120) m.style.transform = `translate(${dx * 0.22}px, ${dy * 0.3}px)`;
                else if (m.style.transform) m.style.transform = "";
            });
        };

        if (fine) {
            window.addEventListener("pointermove", onMove, {passive: true});
            if (glow && !reduced) {
                root.classList.add("has-glow");
                raf = requestAnimationFrame(animateGlow);
            }
        }

        return () => {
            io?.disconnect();
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            window.removeEventListener("pointermove", onMove);
            cancelAnimationFrame(raf);
            magnets.forEach((m) => (m.style.transform = ""));
        };
    }, [pathname]);

    return null;
};

export default Reveal;
