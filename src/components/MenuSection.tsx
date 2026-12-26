"use client";

import React from "react";
import { MENU_CATEGORIES, MenuItem, TILE_BG } from "@/data/cafeData";
import { RollButton } from "./RollButton";
import { RIBBON_PATHS } from "./SvgArtwork";

interface MenuSectionProps {
  onSelectDish: (item: MenuItem) => void;
  onOpenFullMenu: () => void;
}

export function MenuSection({ onSelectDish, onOpenFullMenu }: MenuSectionProps) {
  return (
    <section
      id="menu"
      className="relative w-full bg-[#efe6d2] overflow-x-clip pt-[84px] sm:pt-[110px] lg:pt-[130px] pb-[100px] sm:pb-[125px] lg:pb-[150px] z-10"
      aria-labelledby="menu-heading"
    >
      {/* Continuous Cobalt Right-Edge Ribbon SVG */}
      <svg
        className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
        viewBox="0 0 1425 2225"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          data-draw-on-scroll
          d={RIBBON_PATHS.menuRight}
          stroke="#0d3f87"
          strokeWidth="28"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="relative z-10 w-full max-w-[1425px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-14 lg:mb-[76px]">
          <h2
            id="menu-heading"
            data-reveal-up
            className="font-display text-[#0d3f87] uppercase text-[clamp(86px,13.2vw,190px)] leading-[0.9] tracking-normal"
          >
            The menu
          </h2>
          <p
            data-reveal-up
            className="text-[#5f5d59] text-[15px] lg:text-[16px] leading-[1.45] tracking-[-0.02em] max-w-[290px] md:mr-[14%]"
          >
            Served all day, until we close. If you have a food allergy, please tell us before you order.
          </p>
        </div>

        {/* 3 Categories */}
        <div className="space-y-16 lg:space-y-[84px]">
          {MENU_CATEGORIES.map((category) => (
            <div key={category.key}>
              <h3
                data-reveal-up
                className="font-display text-[#0d3f87] uppercase text-[48px] sm:text-[56px] lg:text-[64px] leading-none mb-7 lg:mb-9"
              >
                {category.title}
              </h3>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 lg:gap-x-7 gap-y-10 lg:gap-y-12">
                {category.items.map((item) => (
                  <article
                    key={item.id}
                    className="group flex flex-col cursor-pointer"
                    onClick={() => onSelectDish(item)}
                  >
                    {/* Organic Masked Color Tile + Breaking-Out Cutout Dish */}
                    <div className="relative aspect-square w-full mb-5 overflow-visible">
                      {/* Colored wavy square tile */}
                      <div
                        className="absolute inset-0 mask-organic-tile transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                        style={{ backgroundColor: TILE_BG[item.tileColor] }}
                      />

                      {/* Floating dish photograph */}
                      <div
                        className="relative z-10 w-full h-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.04]"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          width={1200}
                          height={960}
                          loading="lazy"
                          className="w-full h-full object-contain dish-shadow select-none"
                          style={{
                            transform: `scale(${(item.imageScale ?? 1.08) + 0.08}) translateY(${item.imageOffsetY ?? 0}px)`,
                          }}
                        />
                      </div>

                      {/* Skewed paper price sticker */}
                      <div
                        data-price-pop
                        className={`absolute -top-1.5 right-0 sm:right-1 z-20 px-3 sm:px-3.5 py-2 sm:py-2.5 flex items-center justify-center font-display text-[24px] sm:text-[30px] leading-none shadow-[0_6px_14px_rgba(9,32,69,0.18)] ${
                          item.tagColor === "cobalt"
                            ? "bg-[#0d3f87] text-[#efe6d2]"
                            : "bg-[#f1c840] text-[#0d3f87]"
                        }`}
                        style={{
                          transform: `skewX(-3deg) skewY(1.5deg) rotate(${item.tagRotate}deg)`,
                        }}
                        aria-label={`Price $${item.price}`}
                      >
                        ${item.price}
                      </div>
                    </div>

                    {/* Minimal Editorial Caption */}
                    <h4 className="text-[#0d3f87] font-medium text-[18px] sm:text-[21px] leading-[1.2] tracking-[-0.04em] mb-1.5 group-hover:underline underline-offset-4 decoration-[#0d3f87]/40">
                      {item.name}
                    </h4>
                    <p className="text-[#5f5d59] text-[13px] sm:text-[14px] leading-[1.4] tracking-[-0.02em] max-w-[240px]">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Button */}
        <div className="mt-14 lg:mt-[76px]">
          <RollButton
            label="See the whole menu"
            onClick={onOpenFullMenu}
            variant="cobalt"
            size="md"
          />
        </div>
      </div>
    </section>
  );
}
