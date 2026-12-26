"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MenuItem } from "@/data/cafeData";
import { Navbar } from "@/components/Navbar";
import { HeroAndWelcome } from "@/components/HeroAndWelcome";
import { MenuSection } from "@/components/MenuSection";
import { LazySusanSection } from "@/components/LazySusanSection";
import { LongTableSection } from "@/components/LongTableSection";
import { OnTheLineSection } from "@/components/OnTheLineSection";
import { ReservationSection } from "@/components/ReservationSection";
import { Footer } from "@/components/Footer";
import { OrderDrawer } from "@/components/OrderDrawer";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  const handleSelectDish = (item: MenuItem) => {
    setSelectedDish(item);
    setDrawerOpen(true);
  };

  const handleOpenFullMenu = () => {
    setSelectedDish(null);
    setDrawerOpen(true);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      /* -------------------- 1. HERO ENTRANCE TIMELINE -------------------- */
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Staggered headline words
      heroTl.from("[data-hero-word]", {
        y: 64,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
      });

      // Draw wavy hero ribbon stroke
      document.querySelectorAll<SVGPathElement>("[data-hero-ribbon], [data-hero-ribbon-mobile]").forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        heroTl.to(
          path,
          { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" },
          0.18
        );
      });

      // Pie, slice, price sticker & cherry
      heroTl.from(
        "[data-hero-pie]",
        { y: 54, scale: 0.94, opacity: 0, duration: 0.95, ease: "power3.out" },
        0.25
      );
      heroTl.from(
        "[data-hero-slice]",
        { y: 36, x: 24, rotate: 6, opacity: 0, duration: 0.85, ease: "power3.out" },
        0.42
      );
      heroTl.from(
        "[data-hero-price]",
        { scale: 0.4, rotate: -26, opacity: 0, duration: 0.55, ease: "back.out(1.6)" },
        0.65
      );
      heroTl.from(
        "[data-hero-cherry]",
        { y: -22, scale: 0.85, opacity: 0, duration: 0.7, ease: "power2.out" },
        0.52
      );
      heroTl.from(
        "[data-hero-meta]",
        { y: 20, opacity: 0, duration: 0.65, stagger: 0.12 },
        0.58
      );

      // Subtle scroll parallax on the hero pie & cherry
      gsap.to("[data-hero-slice]", {
        y: -26,
        rotate: 4,
        ease: "none",
        scrollTrigger: {
          trigger: "#top",
          start: "top top",
          end: "45% top",
          scrub: true,
        },
      });
      gsap.to("[data-hero-cherry]", {
        y: -38,
        ease: "none",
        scrollTrigger: {
          trigger: "#top",
          start: "top top",
          end: "50% top",
          scrub: true,
        },
      });

      /* -------------------- 2. SCROLL-DRAWN SVG RIBBONS -------------------- */
      document.querySelectorAll<SVGPathElement>("[data-draw-on-scroll]").forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: path.closest("section, footer") ?? path,
            start: "top 95%",
            end: "bottom 92%",
            scrub: 0.6,
          },
        });
      });

      /* -------------------- 3. EDITORIAL TEXT REVEALS -------------------- */
      gsap.utils.toArray<HTMLElement>("[data-reveal-up]").forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });

      /* -------------------- 4. MENU PRICE TAG POPS -------------------- */
      gsap.utils.toArray<HTMLElement>("[data-price-pop]").forEach((tag) => {
        gsap.from(tag, {
          scale: 0.35,
          rotate: -28,
          opacity: 0,
          duration: 0.55,
          ease: "back.out(1.6)",
          scrollTrigger: {
            trigger: tag,
            start: "top 90%",
            once: true,
          },
        });
      });

      /* -------------------- 5. POLAROIDS STAGGER -------------------- */
      gsap.from("[data-polaroid]", {
        y: 44,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#on-the-line",
          start: "top 75%",
          once: true,
        },
      });

      /* -------------------- 6. FOOTER WORD-BY-WORD REVEAL -------------------- */
      gsap.from("[data-footer-word]", {
        y: 48,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#visit",
          start: "top 82%",
          once: true,
        },
      });

      // Refresh ScrollTrigger once all images finish loading
      const onLoad = () => ScrollTrigger.refresh();
      if (document.readyState === "complete") {
        setTimeout(onLoad, 200);
      } else {
        window.addEventListener("load", onLoad, { once: true });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative w-full min-h-screen overflow-x-clip">
      <Navbar />
      <main>
        <HeroAndWelcome />
        <MenuSection
          onSelectDish={handleSelectDish}
          onOpenFullMenu={handleOpenFullMenu}
        />
        <LazySusanSection onOrderDish={handleSelectDish} />
        <LongTableSection />
        <OnTheLineSection />
        <ReservationSection />
      </main>
      <Footer />

      <OrderDrawer
        open={drawerOpen}
        initialDish={selectedDish}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}
