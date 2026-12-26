"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MENU_ITEMS, MenuItem, TileColor } from "@/data/cafeData";
import { RollButton } from "./RollButton";
import { ChevronLeftIcon, ChevronRightIcon, RIBBON_PATHS } from "./SvgArtwork";

const ACTIVE_TILE_FILL: Record<TileColor, string> = {
  yellow: "#f1c840",
  sky: "#a9bfd8",
  coral: "#d95848",
  cobalt: "#1e5eb8",
};

interface LazySusanSectionProps {
  onOrderDish: (item: MenuItem) => void;
}

const COUNT = MENU_ITEMS.length; // 12
const STEP_DEG = 360 / COUNT; // 30deg

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function polar(r: number, deg: number): { x: number; y: number } {
  const rad = degToRad(deg - 90);
  return { x: r * Math.cos(rad), y: r * Math.sin(rad) };
}

/**
 * Generates an SVG path for an annular arc segment with rounded corners on all 4 vertices.
 * Angles are in degrees where 0deg is straight UP (12 o'clock).
 */
function buildRoundedArcSegment(
  rInner: number,
  rOuter: number,
  startDeg: number,
  endDeg: number,
  cornerR = 16
): string {
  const span = endDeg - startDeg;
  const maxRC = Math.min((rOuter - rInner) * 0.4, (rInner * degToRad(span)) * 0.35);
  const rc = Math.min(cornerR, maxRC);

  const outerAngleOffset = (rc / rOuter) * (180 / Math.PI);
  const innerAngleOffset = (rc / rInner) * (180 / Math.PI);

  // Key tangent points around the perimeter (clockwise starting at outer-start corner end)
  const pOutStartTan = polar(rOuter, startDeg + outerAngleOffset);
  const pOutEndTan = polar(rOuter, endDeg - outerAngleOffset);

  const pEndOutRad = polar(rOuter - rc, endDeg);
  const pEndInRad = polar(rInner + rc, endDeg);

  const pInEndTan = polar(rInner, endDeg - innerAngleOffset);
  const pInStartTan = polar(rInner, startDeg + innerAngleOffset);

  const pStartInRad = polar(rInner + rc, startDeg);
  const pStartOutRad = polar(rOuter - rc, startDeg);

  // Corner control points (true sharp vertices for smooth quadratic corner curves)
  const cOutStart = polar(rOuter, startDeg);
  const cOutEnd = polar(rOuter, endDeg);
  const cInEnd = polar(rInner, endDeg);
  const cInStart = polar(rInner, startDeg);

  const fmt = (p: { x: number; y: number }) => `${p.x.toFixed(2)} ${p.y.toFixed(2)}`;

  return [
    `M ${fmt(pOutStartTan)}`,
    `A ${rOuter} ${rOuter} 0 0 1 ${fmt(pOutEndTan)}`,
    `Q ${fmt(cOutEnd)} ${fmt(pEndOutRad)}`,
    `L ${fmt(pEndInRad)}`,
    `Q ${fmt(cInEnd)} ${fmt(pInEndTan)}`,
    `A ${rInner} ${rInner} 0 0 0 ${fmt(pInStartTan)}`,
    `Q ${fmt(cInStart)} ${fmt(pStartInRad)}`,
    `L ${fmt(pStartOutRad)}`,
    `Q ${fmt(cOutStart)} ${fmt(pOutStartTan)}`,
    "Z",
  ].join(" ");
}

function normalizeIndexFromRotation(rotationDeg: number): number {
  const raw = Math.round(-rotationDeg / STEP_DEG);
  return ((raw % COUNT) + COUNT) % COUNT;
}

export function LazySusanSection({ onOrderDish }: LazySusanSectionProps) {
  const [rotation, setRotation] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const wheelAreaRef = useRef<HTMLDivElement>(null);
  const wheelTransformRef = useRef<HTMLDivElement>(null);

  const dragState = useRef({
    active: false,
    captured: false,
    pointerId: -1,
    startX: 0,
    startRotation: 0,
    lastX: 0,
    lastTime: 0,
    velocityDegPerMs: 0,
    totalMoved: 0,
  });

  const wheelSnapRef = useRef<number | null>(null);
  const rotationRef = useRef(0);
  rotationRef.current = rotation;

  const activeDish = MENU_ITEMS[activeIndex];

  // Precompute rounded annular segment paths (inactive + popped active)
  const segments = useMemo(() => {
    const halfGap = 1.6;
    return MENU_ITEMS.map((item, i) => {
      const centerDeg = i * STEP_DEG;
      const startDeg = centerDeg - STEP_DEG / 2 + halfGap;
      const endDeg = centerDeg + STEP_DEG / 2 - halfGap;

      return {
        item,
        index: i,
        centerDeg,
        inactivePath: buildRoundedArcSegment(338, 504, startDeg, endDeg, 18),
        activePath: buildRoundedArcSegment(328, 542, startDeg - 0.3, endDeg + 0.3, 18),
        plateAngle: centerDeg,
      };
    });
  }, []);

  const rotateTo = useCallback((targetDeg: number) => {
    setIsDragging(false);
    setRotation(targetDeg);
    setActiveIndex(normalizeIndexFromRotation(targetDeg));
  }, []);

  const handleNext = useCallback(() => {
    const currentStep = Math.round(-rotationRef.current / STEP_DEG);
    rotateTo(-(currentStep + 1) * STEP_DEG);
  }, [rotateTo]);

  const handlePrev = useCallback(() => {
    const currentStep = Math.round(-rotationRef.current / STEP_DEG);
    rotateTo(-(currentStep - 1) * STEP_DEG);
  }, [rotateTo]);

  const handleSelectDish = useCallback(
    (targetIdx: number) => {
      // Ignore synthetic click immediately after dragging
      if (dragState.current.totalMoved > 8) return;
      const currentIdx = normalizeIndexFromRotation(rotationRef.current);
      let diff = targetIdx - currentIdx;
      if (diff > COUNT / 2) diff -= COUNT;
      if (diff < -COUNT / 2) diff += COUNT;
      const currentStep = Math.round(-rotationRef.current / STEP_DEG);
      rotateTo(-(currentStep + diff) * STEP_DEG);
    },
    [rotateTo]
  );

  // Pointer drag handlers (true responsive turntable dragging with momentum + snap)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow clicking buttons inside the center hole normally
    if ((e.target as HTMLElement).closest("[data-susan-control]")) return;

    if (wheelSnapRef.current) {
      window.clearTimeout(wheelSnapRef.current);
      wheelSnapRef.current = null;
    }

    dragState.current = {
      active: true,
      captured: false,
      pointerId: e.pointerId,
      startX: e.clientX,
      startRotation: rotationRef.current,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocityDegPerMs: 0,
      totalMoved: 0,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;

    const dxFromStart = e.clientX - dragState.current.startX;
    const dx = e.clientX - dragState.current.lastX;

    // Only capture pointer & enter drag state once movement exceeds click threshold
    if (!dragState.current.captured) {
      if (Math.abs(dxFromStart) < 5) return;
      dragState.current.captured = true;
      setIsDragging(true);
      try {
        (e.currentTarget as HTMLElement).setPointerCapture(dragState.current.pointerId);
      } catch {
        // Ignore capture errors
      }
    }
    const now = performance.now();
    const dt = Math.max(now - dragState.current.lastTime, 8);

    // Sensitivity tuned to match wheel circumference feel across mobile & desktop
    const sensitivity = window.innerWidth < 768 ? 0.22 : 0.14;
    const nextRotation = dragState.current.startRotation + dxFromStart * sensitivity;

    dragState.current.velocityDegPerMs = (dx * sensitivity) / dt;
    dragState.current.lastX = e.clientX;
    dragState.current.lastTime = now;
    dragState.current.totalMoved += Math.abs(dx);

    setRotation(nextRotation);
    const liveIdx = normalizeIndexFromRotation(nextRotation);
    if (liveIdx !== activeIndex) {
      setActiveIndex(liveIdx);
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const wasDragging = dragState.current.captured;
    dragState.current.active = false;
    dragState.current.captured = false;

    if (!wasDragging) return;

    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(dragState.current.pointerId);
    } catch {
      // Safe ignore if pointer already released
    }

    // Apply momentum projection then snap cleanly to nearest 30deg dish slot
    const projectedDeg =
      rotationRef.current + Math.max(-90, Math.min(90, dragState.current.velocityDegPerMs * 160));
    const snappedDeg = Math.round(projectedDeg / STEP_DEG) * STEP_DEG;

    rotateTo(snappedDeg);

    // Reset drag distance shortly after pointerup so subsequent clicks work
    window.setTimeout(() => {
      dragState.current.totalMoved = 0;
    }, 80);
  };

  // Trackpad two-finger horizontal swipe support (does not hijack vertical page scrolling)
  useEffect(() => {
    const el = wheelAreaRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 3) return;
      e.preventDefault();

      const nextRot = rotationRef.current - e.deltaX * 0.22;
      setIsDragging(true);
      setRotation(nextRot);
      setActiveIndex(normalizeIndexFromRotation(nextRot));

      if (wheelSnapRef.current) window.clearTimeout(wheelSnapRef.current);
      wheelSnapRef.current = window.setTimeout(() => {
        const snapped = Math.round(rotationRef.current / STEP_DEG) * STEP_DEG;
        rotateTo(snapped);
      }, 110);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      if (wheelSnapRef.current) window.clearTimeout(wheelSnapRef.current);
    };
  }, [rotateTo]);

  // Keyboard navigation when section is focused
  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    }
  };

  return (
    <section
      id="dishes"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative w-full bg-[#0d3f87] overflow-clip h-[640px] sm:h-[740px] lg:h-[clamp(760px,50vw,970px)] z-10 focus:outline-none select-none"
      aria-label="Featured dishes interactive Lazy Susan"
    >
      {/* Seamless Cream Ribbon Entering from Menu Seam */}
      <svg
        className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
        viewBox="0 0 1425 1063"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          data-draw-on-scroll
          d={RIBBON_PATHS.lazySusan}
          stroke="#efe6d2"
          strokeWidth="28"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* ==================== DRAGGABLE ANNULAR LAZY SUSAN STAGE ==================== */}
      <div
        ref={wheelAreaRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onPointerLeave={() => setHoveredIndex(null)}
        className={`relative w-full h-full overflow-clip flex items-start justify-center pt-5 sm:pt-8 lg:pt-[clamp(48px,3.8vw,74px)] touch-pan-y ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Wide Fluid Wheel Box — spans ~91% of viewport width like reference */}
        <div className="relative shrink-0 w-[940px] h-[940px] sm:w-[1220px] sm:h-[1220px] lg:w-[clamp(1480px,108vw,2100px)] lg:h-[clamp(1480px,108vw,2100px)]">
          {/* Rotating Wheel Content */}
          <div
            ref={wheelTransformRef}
            className="w-full h-full"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: isDragging
                ? "none"
                : "transform 0.68s cubic-bezier(0.22, 1, 0.36, 1)",
              willChange: "transform",
            }}
          >
            {/* Rounded Annular Ring Arc Tiles */}
            <svg
              viewBox="-600 -600 1200 1200"
              className="w-full h-full overflow-visible"
              aria-hidden="true"
            >
              {segments.map((seg) => {
                const isActive = seg.index === activeIndex;
                const isHovered = seg.index === hoveredIndex && !isDragging;
                const fill = isActive
                  ? ACTIVE_TILE_FILL[seg.item.tileColor]
                  : isHovered
                  ? "rgba(169, 191, 216, 0.36)"
                  : "rgba(169, 191, 216, 0.17)";

                return (
                  <path
                    key={seg.item.id}
                    d={isActive ? seg.activePath : seg.inactivePath}
                    fill={fill}
                    onMouseEnter={() => setHoveredIndex(seg.index)}
                    onMouseLeave={() =>
                      setHoveredIndex((prev) => (prev === seg.index ? null : prev))
                    }
                    onClick={() => handleSelectDish(seg.index)}
                    className="pointer-events-auto cursor-pointer"
                    style={{
                      transition: isDragging
                        ? "fill 0.2s ease"
                        : "fill 0.32s ease, d 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                      filter: isHovered && !isActive ? "brightness(1.08)" : "none",
                    }}
                  />
                );
              })}
            </svg>

            {/* 12 Cutout Food Plates Breaking Cleanly Across the Rounded Arc Tiles */}
            {segments.map((seg) => {
              const isActive = seg.index === activeIndex;
              const isHovered = seg.index === hoveredIndex && !isDragging;

              return (
                <div
                  key={seg.item.id}
                  className="absolute inset-0 flex justify-center pointer-events-none"
                  style={{ transform: `rotate(${seg.plateAngle}deg)` }}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredIndex(seg.index)}
                    onMouseLeave={() =>
                      setHoveredIndex((prev) => (prev === seg.index ? null : prev))
                    }
                    onClick={() => handleSelectDish(seg.index)}
                    aria-label={`Select ${seg.item.name}, $${seg.item.price}`}
                    className={`pointer-events-auto relative rounded-full focus:outline-none ${
                      isDragging ? "cursor-grabbing" : "cursor-pointer"
                    }`}
                    style={{
                      width: isActive ? "23.2%" : "17.4%",
                      height: isActive ? "23.2%" : "17.4%",
                      marginTop: isActive ? "2.9%" : "7.0%",
                      transform: isActive
                        ? isHovered
                          ? "scale(1.05) translateY(-4px)"
                          : "scale(1)"
                        : isHovered
                        ? "scale(1.1) translateY(-10px)"
                        : "scale(1)",
                      zIndex: isActive ? 30 : isHovered ? 25 : 10,
                      transition: isDragging
                        ? "transform 0.22s ease"
                        : "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), width 0.45s cubic-bezier(0.22,1,0.36,1), height 0.45s cubic-bezier(0.22,1,0.36,1), margin-top 0.45s cubic-bezier(0.22,1,0.36,1)",
                    }}
                  >
                    <img
                      src={seg.item.image}
                      alt={seg.item.name}
                      width={1200}
                      height={960}
                      draggable={false}
                      className={`w-full h-full object-contain select-none transition-all duration-300 ${
                        isActive || isHovered
                          ? "drop-shadow-[0_24px_30px_rgba(6,19,42,0.42)]"
                          : "drop-shadow-[0_14px_20px_rgba(6,19,42,0.28)]"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Non-rotating Percentage-Locked Tilted Butter-Yellow Price Sticker */}
          {/* Always kisses the exact lower-right rim of the active plate at ANY screen width */}
          <div
            key={`price-${activeDish.id}`}
            className="absolute z-30 pointer-events-none transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              top: "20.2%",
              left: "54.4%",
              transform:
                hoveredIndex === activeIndex && !isDragging
                  ? "scale(1.08) rotate(-4deg)"
                  : "scale(1) rotate(-9deg)",
            }}
          >
            <div
              className="bg-[#f1c840] text-[#0d3f87] font-display text-[clamp(32px,3.6vw,62px)] leading-none px-[clamp(16px,1.7vw,30px)] py-[clamp(10px,1.15vw,22px)] shadow-[0_14px_28px_rgba(6,19,42,0.36)]"
              style={{ transform: "skewX(-3deg) skewY(1.5deg)" }}
            >
              ${activeDish.price}
            </div>
          </div>
        </div>
      </div>

      {/* ==================== CENTER HOLE: ACTIVE DISH DETAILS & CONTROLS ==================== */}
      {/* Direct child of fixed-height section so it always stays centered inside the solid cobalt hole */}
      <div
        data-susan-control
        className="absolute z-40 left-1/2 -translate-x-1/2 bottom-[28px] sm:bottom-[34px] lg:bottom-[clamp(24px,2.2vw,42px)] w-[min(92vw,860px)] text-center pointer-events-auto"
      >
        <h3
          key={`title-${activeDish.id}`}
          className="font-display text-[#efe6d2] uppercase text-[clamp(46px,5.6vw,104px)] leading-[0.96] tracking-normal mb-2 sm:mb-2.5 transition-all duration-300"
        >
          {activeDish.name}
        </h3>
        <p className="text-[#f1c840] font-medium text-[clamp(15px,1.5vw,25px)] leading-[1.28] tracking-[-0.03em] mb-5 sm:mb-6 px-2">
          {activeDish.description}
        </p>

        <div className="inline-flex items-center justify-center gap-3.5 sm:gap-4 lg:gap-5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous dish"
            className="w-[46px] h-[46px] sm:w-[50px] sm:h-[50px] lg:w-[54px] lg:h-[54px] rounded-full border border-[#efe6d2]/60 text-[#efe6d2] flex items-center justify-center hover:bg-[#efe6d2] hover:text-[#0d3f87] hover:scale-105 transition-all cursor-pointer active:scale-95"
          >
            <ChevronLeftIcon />
          </button>

          <RollButton
            label="Order this"
            onClick={() => onOrderDish(activeDish)}
            variant="cream"
            size="md"
            className="lg:h-[54px] lg:px-8"
          />

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next dish"
            className="w-[46px] h-[46px] sm:w-[50px] sm:h-[50px] lg:w-[54px] lg:h-[54px] rounded-full border border-[#efe6d2]/60 text-[#efe6d2] flex items-center justify-center hover:bg-[#efe6d2] hover:text-[#0d3f87] hover:scale-105 transition-all cursor-pointer active:scale-95"
          >
            <ChevronRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
