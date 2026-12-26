"use client";

import React, { useState } from "react";
import { RollButton } from "./RollButton";
import { RIBBON_PATHS } from "./SvgArtwork";

export function HeroAndWelcome() {
  const [sliceHovered, setSliceHovered] = useState(false);
  return (
    <section
      id="top"
      className="relative w-full overflow-x-clip z-20"
      aria-label="Hero and welcome"
    >
      {/* ==================== TOP BAND: COBALT HERO ==================== */}
      <div className="relative w-full bg-[#0d3f87] min-h-[700px] sm:min-h-[780px] lg:min-h-[900px] flex flex-col justify-between overflow-visible">
        {/* Hand-drawn cream wavy ribbon entering from the left */}
        <svg
          className="hidden md:block absolute top-0 left-0 w-full h-full pointer-events-none z-10 overflow-visible"
          viewBox="0 0 1425 900"
          preserveAspectRatio="xMidYMax slice"
          fill="none"
          aria-hidden="true"
        >
          <path
            data-hero-ribbon
            d="M -60 555 C 110 545, 225 630, 385 628 C 495 626, 560 680, 598.5 900"
            stroke="#efe6d2"
            strokeWidth="28"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Mobile wavy cream ribbon */}
        <svg
          className="md:hidden absolute top-0 left-0 w-full h-full pointer-events-none z-10 overflow-visible"
          viewBox="0 0 390 700"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            data-hero-ribbon-mobile
            d="M -25 460 C 55 445, 115 510, 175 518 C 205 522, 220 570, 210 700"
            stroke="#efe6d2"
            strokeWidth="16"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Giant Handwritten Headline */}
        <div className="relative z-20 pt-[108px] sm:pt-[118px] lg:pt-[112px] px-4 sm:px-8 lg:px-10 text-center">
          <h1
            className="font-display text-[#efe6d2] uppercase select-none leading-[0.86] lg:leading-[0.88] tracking-[-0.01em] mx-auto"
            aria-label="Stay for pie"
          >
            {/* Mobile: 2 stacked lines */}
            <span className="block md:hidden text-[clamp(112px,34vw,176px)] leading-[0.84]">
              <span className="inline-block" data-hero-word>
                Stay
              </span>
              <br />
              <span className="inline-block" data-hero-word>
                for pie
              </span>
            </span>
            {/* Desktop / Tablet: single dramatic line spanning viewport width */}
            <span className="hidden md:inline-flex items-baseline justify-center whitespace-nowrap text-[clamp(160px,22.5vw,365px)] leading-[0.9] gap-[0.14em]">
              <span className="inline-block" data-hero-word>
                Stay
              </span>
              <span className="inline-block" data-hero-word>
                for
              </span>
              <span className="inline-block" data-hero-word>
                pie
              </span>
            </span>
          </h1>
        </div>

        {/* Floating Red Cherry on Stem (upper right) */}
        <div
          data-hero-cherry
          className="absolute z-30 right-[6%] top-[128px] sm:top-[175px] md:right-[8.2%] md:top-[56%] w-[52px] sm:w-[64px] md:w-[clamp(58px,5.6vw,84px)] pointer-events-none"
        >
          <img
            src="/images/hero/cherry.webp"
            alt="Glossy red cherry on a stem"
            width={216}
            height={347}
            className="w-full h-auto cherry-shadow select-none"
          />
        </div>

        {/* Bottom Copy Row on Cobalt Hero (above overlapping pie on mobile, flanking on desktop) */}
        <div className="relative z-30 mt-auto w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-8 sm:pb-10 lg:pb-14 flex items-end justify-between gap-6">
          <div data-hero-meta className="max-w-[270px] sm:max-w-[290px] space-y-5">
            <p className="text-[14px] leading-[1.42] tracking-[-0.02em] text-[#efe6d2]">
              Breakfast, lunch and good coffee, all day, on Main Street. The pie is usually gone by two.
            </p>
            <RollButton label="Book a table" href="#book" variant="yellow" size="md" />
          </div>

          <div
            data-hero-meta
            className="hidden sm:block text-right text-[14px] leading-[1.45] tracking-[-0.02em] text-[#efe6d2]"
          >
            <p className="font-medium">Open now, until 3 pm</p>
            <p className="text-[#efe6d2]/90">214 Main Street, Marfa, Texas 79843</p>
          </div>
        </div>

        {/* ==================== OVERLAPPING FLOATING PIE COMPOSITION ==================== */}
        {/* Positioned relative to the bottom seam of the cobalt hero so it ALWAYS straddles blue + cream */}
        <div
          className="hidden md:block absolute left-1/2 -translate-x-1/2 bottom-0 w-full max-w-[1425px] h-[900px] pointer-events-none z-30"
          aria-hidden="false"
        >
          {/* Whole Cherry Pie (straddling y=900 seam) */}
          <div
            data-hero-pie
            className="absolute"
            style={{
              width: "52.5%",
              left: "24.8%",
              bottom: "-34%",
            }}
          >
            <img
              src="/images/hero/cherry-pie.webp"
              alt="Freshly baked lattice-top cherry pie with a slice removed"
              width={1436}
              height={1404}
              className="w-full h-auto pie-shadow select-none"
            />
          </div>

          {/* Separated Pie Slice (floating neatly above-right) */}
          <div
            data-hero-slice
            className="absolute"
            style={{
              width: "30%",
              left: "56%",
              bottom: "9.5%",
            }}
          >
            <a
              href="#menu"
              onMouseEnter={() => setSliceHovered(true)}
              onMouseLeave={() => setSliceHovered(false)}
              onFocus={() => setSliceHovered(true)}
              onBlur={() => setSliceHovered(false)}
              aria-label="Cherry pie slice, $6 — view menu"
              className="pointer-events-auto block cursor-pointer rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f1c840]"
            >
              <img
                src="/images/hero/pie-slice.webp"
                alt="A single slice of cherry pie pulled out from the whole pie"
                width={827}
                height={752}
                className="w-full h-auto select-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: sliceHovered
                    ? "translate(12px, -14px) rotate(4deg) scale(1.05)"
                    : "translate(0px, 0px) rotate(0deg) scale(1)",
                  filter: sliceHovered
                    ? "drop-shadow(0 38px 42px rgba(6, 18, 42, 0.48))"
                    : "drop-shadow(0 28px 34px rgba(8, 22, 48, 0.32))",
                }}
              />
            </a>
          </div>

          {/* Tilted Butter-Yellow "$6" Price Sticker */}
          <a
            href="#menu"
            data-hero-price
            onMouseEnter={() => setSliceHovered(true)}
            onMouseLeave={() => setSliceHovered(false)}
            onFocus={() => setSliceHovered(true)}
            onBlur={() => setSliceHovered(false)}
            className="pointer-events-auto absolute flex items-center justify-center focus:outline-none"
            style={{
              left: "77.4%",
              bottom: "17.2%",
              width: "clamp(68px, 6.2vw, 90px)",
              height: "clamp(64px, 5.8vw, 84px)",
            }}
            aria-label="Cherry pie slice, $6 — view menu"
          >
            <div
              className="w-full h-full bg-[#f1c840] price-sticker flex items-center justify-center text-[#0d3f87] text-[clamp(28px,2.5vw,38px)] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: sliceHovered
                  ? "translate(10px, -10px) skewX(-3deg) skewY(1.5deg) rotate(3deg) scale(1.1)"
                  : "skewX(-3deg) skewY(1.5deg) rotate(-5deg) scale(1)",
                boxShadow: sliceHovered
                  ? "0 16px 28px rgba(6, 18, 42, 0.34)"
                  : "0 8px 18px rgba(8, 22, 48, 0.22)",
              }}
            >
              $6
            </div>
          </a>
        </div>

        {/* Mobile Pie Overlapping the Seam */}
        <div className="md:hidden relative w-full h-[210px] mt-2 pointer-events-none z-30">
          <div
            data-hero-pie
            className="absolute left-1/2 -translate-x-[58%] bottom-[-155px] w-[300px] sm:w-[360px]"
          >
            <img
              src="/images/hero/cherry-pie.webp"
              alt="Freshly baked lattice-top cherry pie with a slice removed"
              width={1436}
              height={1404}
              className="w-full h-auto pie-shadow select-none"
            />
          </div>
          <div
            data-hero-slice
            className="absolute left-1/2 translate-x-[4%] bottom-[26px] w-[165px] sm:w-[195px]"
          >
            <a
              href="#menu"
              onMouseEnter={() => setSliceHovered(true)}
              onMouseLeave={() => setSliceHovered(false)}
              aria-label="Cherry pie slice, $6 — view menu"
              className="pointer-events-auto block"
            >
              <img
                src="/images/hero/pie-slice.webp"
                alt="A single slice of cherry pie"
                width={827}
                height={752}
                className="w-full h-auto pie-shadow select-none transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95"
                style={{
                  transform: sliceHovered
                    ? "translate(6px, -8px) rotate(3deg) scale(1.05)"
                    : "scale(1)",
                }}
              />
            </a>
          </div>
          <a
            href="#menu"
            data-hero-price
            onMouseEnter={() => setSliceHovered(true)}
            onMouseLeave={() => setSliceHovered(false)}
            className="pointer-events-auto absolute right-[8%] bottom-[44px] w-[62px] h-[58px] bg-[#f1c840] price-sticker flex items-center justify-center text-[#0d3f87] text-[28px] shadow-[0_8px_16px_rgba(8,22,48,0.22)] transition-transform duration-300"
            style={{
              transform: sliceHovered
                ? "translate(4px, -6px) skewX(-3deg) skewY(1.5deg) rotate(3deg) scale(1.08)"
                : "skewX(-3deg) skewY(1.5deg) rotate(-5deg) scale(1)",
            }}
            aria-label="Cherry pie slice, $6"
          >
            $6
          </a>
        </div>
      </div>

      {/* ==================== BOTTOM BAND: CREAM WELCOME + HEART LOOP SVG ==================== */}
      <div className="relative w-full bg-[#efe6d2] overflow-x-clip pt-[190px] sm:pt-[260px] lg:pt-0 lg:min-h-[850px] flex flex-col justify-center">
        {/* Continuous Cobalt Heart-Loop SVG (seamless from Hero seam at x=598.5 to Menu seam at x=1282.5) */}
        <svg
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
          viewBox="0 0 1425 850"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            data-draw-on-scroll
            d={RIBBON_PATHS.welcomeHeart}
            stroke="#0d3f87"
            strokeWidth="28"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Mobile/Tablet Heart Loop SVG */}
        <svg
          className="lg:hidden relative w-[290px] sm:w-[340px] h-auto -mt-4 mb-5 ml-3 pointer-events-none z-10 overflow-visible"
          viewBox="55 245 350 365"
          fill="none"
          aria-hidden="true"
        >
          <path
            data-draw-on-scroll
            d="M 277.2 511.3 C 243.1 514.2 206.0 463.7 186.2 436.9 C 170.9 416.1 156.4 389.5 159.4 370.8 C 162.0 354.5 180.1 334.1 194.5 329.5 C 208.5 325.0 231.3 332.8 244.1 341.9 C 256.7 350.8 271.0 370.4 271.0 383.2 C 270.9 394.3 258.3 412.8 250.3 414.2 C 243.0 415.5 229.3 405.0 225.5 395.6 C 220.5 383.2 226.1 357.1 233.8 341.9 C 241.4 326.9 256.4 310.7 271.0 304.7 C 284.8 298.9 305.0 298.5 318.5 304.7 C 332.9 311.3 348.8 329.1 353.6 346.0 C 359.2 365.3 352.0 394.1 343.3 416.3 C 334.1 439.8 315.5 461.1 297.8 482.4 C 278.7 505.3 261.2 534.8 231.7 548.5 C 194.7 565.7 105.9 536.0 85.5 561.0"
            stroke="#0d3f87"
            strokeWidth="20"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Welcome Statement Paragraph */}
        <div className="relative z-20 w-full max-w-[1425px] mx-auto px-6 sm:px-10 lg:px-16 pb-20 sm:pb-24 lg:py-0 lg:flex lg:justify-end lg:items-center lg:pt-[150px]">
          <p
            data-reveal-up
            className="text-[#0d3f87] font-medium text-[26px] sm:text-[34px] lg:text-[46px] leading-[1.2] tracking-[-0.05em] max-w-[680px]"
          >
            Eggs from down the road, bread baked at five, and a coffee pot that never runs dry. Come hungry and stay as long as you like.
          </p>
        </div>

        {/* Mobile Hours & Address */}
        <div className="sm:hidden relative z-20 px-6 pb-12 text-[14px] leading-[1.45] text-[#0d3f87]/80">
          <p className="font-medium text-[#0d3f87]">Open now, until 3 pm</p>
          <p>214 Main Street, Marfa, Texas 79843</p>
        </div>
      </div>
    </section>
  );
}
