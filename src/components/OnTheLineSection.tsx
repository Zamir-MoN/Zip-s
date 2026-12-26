"use client";

import React from "react";
import { POLAROIDS } from "@/data/cafeData";
import {
  FacebookIcon,
  InstagramIcon,
  PolaroidHeartSvg,
  RIBBON_PATHS,
  TikTokIcon,
} from "./SvgArtwork";

export function OnTheLineSection() {
  return (
    <section
      id="on-the-line"
      className="relative w-full bg-[#f1c840] overflow-x-clip pt-16 sm:pt-20 lg:pt-[90px] pb-[110px] sm:pb-[130px] lg:pb-[160px] z-10"
      aria-labelledby="on-the-line-heading"
    >
      {/* Continuous Cobalt Clothesline + Bottom Seam Ribbon SVG */}
      <svg
        className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
        viewBox="0 0 1425 1000"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          data-draw-on-scroll
          d={RIBBON_PATHS.clothesline}
          stroke="#0d3f87"
          strokeWidth="28"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Mobile Top Clothesline Wave */}
      <svg
        className="lg:hidden absolute top-[62px] left-0 w-full h-[64px] pointer-events-none z-10"
        viewBox="0 0 390 64"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M -20 34 C 60 12, 130 50, 200 30 C 270 10, 340 46, 410 26"
          stroke="#0d3f87"
          strokeWidth="12"
          strokeLinecap="round"
        />
      </svg>

      {/* ==================== 5 POLAROIDS HANGING FROM THE LINE ==================== */}
      <div className="relative z-20 w-full max-w-[1425px] mx-auto px-5 sm:px-8 lg:px-10 pt-10 sm:pt-14 lg:pt-[72px]">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-x-4 sm:gap-x-5 lg:gap-x-6 gap-y-12 items-start justify-items-center">
          {POLAROIDS.map((polaroid, idx) => (
            <figure
              key={polaroid.id}
              data-polaroid
              className={`group relative w-full max-w-[235px] sm:max-w-[248px] bg-[#efe6d2] p-3 pb-4 rounded-[2px] polaroid-shadow transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:rotate-0 ${
                idx === 4 ? "col-span-2 lg:col-span-1" : ""
              }`}
              style={{
                transform: `rotate(${polaroid.tilt}deg) translateY(${polaroid.offsetY}px)`,
              }}
            >
              {/* Clothespin Clip overlapping the top edge and clothesline */}
              <div
                aria-hidden="true"
                className={`absolute left-1/2 -translate-x-1/2 -top-[22px] w-[20px] h-[54px] rounded-[2px] z-30 shadow-[2px_4px_10px_rgba(13,63,135,0.22)] ${
                  polaroid.pinColor === "coral" ? "bg-[#d95848]" : "bg-[#a9bfd8]"
                } ${idx >= 2 ? "hidden lg:block" : ""}`}
                style={{
                  transform: `translateX(-50%) rotate(${idx % 2 === 0 ? -2 : 3}deg)`,
                }}
              >
                <span className="absolute left-1/2 -translate-x-1/2 top-[22px] w-[14px] h-[3px] rounded-full bg-[#0d3f87]/30" />
              </div>

              {/* Photo or Heart Card */}
              <div className="relative w-full aspect-square overflow-hidden bg-[#a9bfd8] mb-3.5">
                {polaroid.isHeartCard ? (
                  <div className="w-full h-full flex items-center justify-center bg-[#a9bfd8]">
                    <PolaroidHeartSvg className="w-[46%] h-auto" />
                  </div>
                ) : (
                  <img
                    src={polaroid.image}
                    alt={polaroid.alt ?? polaroid.title}
                    width={600}
                    height={600}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                )}
              </div>

              {/* Polaroid Caption */}
              <figcaption className="px-0.5">
                <p className="font-display text-[#0d3f87] uppercase text-[28px] sm:text-[31px] leading-[0.95] mb-1">
                  {polaroid.title}
                </p>
                <p className="text-[#5f5d59] text-[12px] sm:text-[13px] leading-[1.35] tracking-[-0.02em]">
                  {polaroid.subtitle}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* ==================== BOTTOM ROW: HEADING + SOCIAL BADGES ==================== */}
        <div className="mt-20 sm:mt-24 lg:mt-[125px] flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-16 pb-10 lg:pb-12">
          <h2
            id="on-the-line-heading"
            data-reveal-up
            className="font-display text-[#0d3f87] uppercase text-[clamp(86px,12.8vw,190px)] leading-[0.88] tracking-normal"
          >
            On the line
          </h2>

          <div className="max-w-[430px] lg:pb-4 space-y-6">
            <p
              data-reveal-up
              className="text-[#0d3f87] font-medium text-[15px] sm:text-[16px] leading-[1.45] tracking-[-0.02em] max-w-[330px]"
            >
              Follow along for today&rsquo;s pie and the first pot of the morning. Tag us and we will hang your photo up too.
            </p>

            <div className="flex items-start gap-5 sm:gap-6">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2"
                aria-label="Follow Zip's on Instagram"
              >
                <div className="w-[82px] h-[82px] sm:w-[96px] sm:h-[96px] mask-organic-tile bg-[#d95848] flex items-center justify-center transition-transform duration-300 -rotate-4 group-hover:scale-105 group-hover:rotate-0">
                  <InstagramIcon />
                </div>
                <span className="text-[12px] font-medium text-[#0d3f87] tracking-[-0.02em]">
                  Instagram
                </span>
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2"
                aria-label="Follow Zip's on Facebook"
              >
                <div className="w-[82px] h-[82px] sm:w-[96px] sm:h-[96px] mask-organic-tile bg-[#0d3f87] flex items-center justify-center transition-transform duration-300 rotate-3 group-hover:scale-105 group-hover:rotate-0">
                  <FacebookIcon />
                </div>
                <span className="text-[12px] font-medium text-[#0d3f87] tracking-[-0.02em]">
                  Facebook
                </span>
              </a>

              {/* TikTok */}
              <a
                href="https://www.tiktok.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2"
                aria-label="Follow Zip's on TikTok"
              >
                <div className="w-[82px] h-[82px] sm:w-[96px] sm:h-[96px] mask-organic-tile bg-[#a9bfd8] flex items-center justify-center transition-transform duration-300 -rotate-3 group-hover:scale-105 group-hover:rotate-0">
                  <TikTokIcon />
                </div>
                <span className="text-[12px] font-medium text-[#0d3f87] tracking-[-0.02em]">
                  TikTok
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Wave Connecting to Reservation Section */}
      <svg
        className="lg:hidden absolute bottom-[-4px] left-0 w-full h-[54px] pointer-events-none z-10"
        viewBox="0 0 390 54"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M -20 30 C 70 12, 160 44, 260 22 C 320 10, 360 28, 410 38"
          stroke="#0d3f87"
          strokeWidth="14"
          strokeLinecap="round"
        />
      </svg>
    </section>
  );
}
