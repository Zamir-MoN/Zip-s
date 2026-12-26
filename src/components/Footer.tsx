"use client";

import React from "react";
import { FOOTER_COLUMNS } from "@/data/cafeData";
import { RollButton } from "./RollButton";
import { RIBBON_PATHS } from "./SvgArtwork";

export function Footer() {
  return (
    <footer
      id="visit"
      className="relative w-full bg-[#0d3f87] overflow-x-clip pt-[76px] sm:pt-[96px] lg:pt-[110px] pb-8 lg:pb-10 z-20"
    >
      {/* Seamless Cream Heart-Curl SVG entering from Reservation seam at x=1339.5 */}
      <svg
        className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
        viewBox="0 0 1425 703"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          data-draw-on-scroll
          d={RIBBON_PATHS.footerHeart}
          stroke="#efe6d2"
          strokeWidth="28"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Mobile Cream Heart Curl (bottom-right) */}
      <svg
        className="lg:hidden absolute right-[-16px] bottom-[112px] w-[170px] h-auto pointer-events-none z-0 opacity-95"
        viewBox="1020 0 350 340"
        fill="none"
        aria-hidden="true"
      >
        <path
          data-draw-on-scroll
          d={RIBBON_PATHS.footerHeart}
          stroke="#efe6d2"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="relative z-10 w-full max-w-[1425px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Giant Scroll-Revealed Footer Heading */}
        <h2 className="font-display text-[#efe6d2] uppercase text-[clamp(86px,13.2vw,190px)] leading-[0.88] tracking-normal mb-12 sm:mb-16 lg:mb-[76px]">
          <span className="inline-block mr-[0.16em]" data-footer-word>
            See
          </span>
          <span className="inline-block mr-[0.16em]" data-footer-word>
            you
          </span>
          <span className="inline-block" data-footer-word>
            soon
          </span>
        </h2>

        {/* Lower 4-Column Editorial Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-12 mb-16 lg:mb-[88px]">
          {/* Brand Summary + CTA */}
          <div className="col-span-2 lg:col-span-5 flex flex-col items-start gap-7 max-w-[330px]">
            <p className="text-[#efe6d2] font-medium text-[20px] sm:text-[21px] leading-[1.3] tracking-[-0.04em]">
              Breakfast, lunch and good coffee, all day, on Main Street.
            </p>
            <RollButton label="Book a table" href="#book" variant="yellow" size="md" />
          </div>

          {/* Link Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="col-span-1 lg:col-span-2">
              <h3 className="font-display text-[#f1c840] uppercase text-[42px] sm:text-[48px] lg:text-[50px] leading-[0.9] mb-4">
                {col.heading}
              </h3>
              <ul className="flex flex-col items-start gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <RollButton
                      label={link.label}
                      href={link.href}
                      variant="footer-link"
                      external={link.external}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legal Bottom Bar */}
        <div className="pt-6 border-t border-[#efe6d2]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px] text-[#efe6d2]/85 tracking-[-0.015em]">
          <p>&copy; Zip&rsquo;s, 214 Main Street, Marfa, Texas 79843</p>
          <div className="flex items-center gap-6">
            <a href="#visit" className="hover:text-[#f1c840] transition-colors">
              Privacy
            </a>
            <a href="#visit" className="hover:text-[#f1c840] transition-colors">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
