"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LONG_TABLE_ENTRIES } from "@/data/cafeData";

gsap.registerPlugin(ScrollTrigger);

export function LongTableSection() {
  const outerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 120);

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: outer,
          start: "top top",
          end: () => `+=${Math.max(track.scrollWidth - window.innerWidth + 600, 1400)}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="our-table"
      ref={outerRef}
      className="relative w-full bg-[#d95848] overflow-hidden md:h-screen md:flex md:flex-col md:justify-center py-20 md:py-0 z-10"
      aria-labelledby="long-table-heading"
    >
      {/* Desktop Sticky Horizontal Track / Mobile Smooth Horizontal Scroll Track */}
      <div
        ref={trackRef}
        className="w-full overflow-x-auto md:overflow-visible no-scrollbar"
      >
        <div className="flex flex-col justify-center w-max px-5 sm:px-8 lg:px-14 md:pr-24">
          {/* Top Heading Row */}
          <div className="flex items-end justify-between gap-20 lg:gap-48 mb-10 sm:mb-12 lg:mb-14 w-full">
            <div className="flex flex-col sm:flex-row sm:items-end gap-6 sm:gap-12 lg:gap-20 shrink-0">
              <h2
                id="long-table-heading"
                className="font-display text-[#efe6d2] uppercase text-[clamp(80px,13.4vw,194px)] leading-[0.86] whitespace-nowrap"
              >
                One long table
              </h2>
              <p className="text-[#efe6d2] font-medium text-[15px] sm:text-[17px] leading-[1.4] tracking-[-0.02em] max-w-[230px] sm:pb-4">
                <span className="hidden md:inline">
                  There is one table at Zip&rsquo;s, and everybody sits at it. Keep scrolling and you will see who comes by.
                </span>
                <span className="md:hidden">
                  There is one table at Zip&rsquo;s, and everybody sits at it. Swipe along to see who comes by.
                </span>
              </p>
            </div>

            <div className="hidden md:block shrink-0 ml-[1300px] lg:ml-[1850px]">
              <h2
                aria-hidden="true"
                className="font-display text-[#efe6d2] uppercase text-[clamp(96px,13vw,190px)] leading-[0.86] whitespace-nowrap"
              >
                Room for one more
              </h2>
            </div>
          </div>

          {/* Giant Cream Pill-Ended Tabletop Carrying 6 Overhead Plates & Timestamps */}
          <div className="relative flex items-center bg-[#efe6d2] rounded-full h-[290px] sm:h-[340px] lg:h-[410px] pl-10 sm:pl-14 lg:pl-20 pr-16 sm:pr-24 lg:pr-32 gap-12 sm:gap-16 lg:gap-24 shadow-[0_24px_48px_rgba(116,32,22,0.2)]">
            {LONG_TABLE_ENTRIES.map((entry) => (
              <article
                key={entry.id}
                className="flex items-center gap-6 sm:gap-8 lg:gap-10 shrink-0"
              >
                {/* Overhead Cutout Plate */}
                <div className="relative w-[200px] h-[200px] sm:w-[250px] sm:h-[250px] lg:w-[325px] lg:h-[325px] shrink-0 transition-transform duration-500 hover:scale-[1.04]">
                  <img
                    src={entry.image}
                    alt={entry.alt}
                    width={1000}
                    height={1000}
                    loading="lazy"
                    className="w-full h-full object-contain dish-shadow select-none"
                  />
                </div>

                {/* Timestamp + Story Caption */}
                <div className="w-[155px] sm:w-[175px] lg:w-[195px] shrink-0">
                  <p className="font-display text-[#0d3f87] uppercase text-[52px] sm:text-[64px] lg:text-[78px] leading-[0.92] mb-2">
                    {entry.time}
                  </p>
                  <p className="text-[#5f5d59] text-[13px] sm:text-[14px] leading-[1.4] tracking-[-0.02em]">
                    {entry.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Mobile trailing headline */}
          <p className="md:hidden mt-8 font-display text-[#efe6d2] uppercase text-[48px] leading-none">
            Swipe along the table →
          </p>
        </div>
      </div>
    </section>
  );
}
