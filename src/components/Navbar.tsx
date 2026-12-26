"use client";

import React, { useEffect, useState } from "react";
import { RollButton } from "./RollButton";

const NAV_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Catering", href: "#book" },
  { label: "Our story", href: "#our-table" },
  { label: "Visit", href: "#visit" },
];

export function Navbar() {
  const [isPill, setIsPill] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsPill(y > 90);

      const footer = document.getElementById("visit");
      if (footer) {
        const rect = footer.getBoundingClientRect();
        setIsHidden(rect.top < window.innerHeight * 0.55);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      {/* Desktop Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 hidden md:flex justify-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isHidden ? "-translate-y-24 opacity-0 pointer-events-none" : "translate-y-0 opacity-100"
        }`}
        style={{ paddingTop: isPill ? "16px" : "0px" }}
      >
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isPill
              ? "w-[min(850px,calc(100%-32px))] h-[62px] rounded-full bg-[#0d3f87]/96 backdrop-blur-md border border-[#efe6d2]/15 px-7 shadow-[0_10px_28px_rgba(9,32,69,0.22)]"
              : "w-full h-[80px] rounded-none bg-transparent px-8 lg:px-12 border border-transparent"
          }`}
        >
          <a
            href="#top"
            className="font-display text-[#efe6d2] text-[28px] lg:text-[31px] leading-none tracking-[0.02em] hover:opacity-90 transition-opacity select-none"
            aria-label="Zip's Home"
          >
            ZIP&rsquo;S
          </a>

          <div className="flex items-center gap-7 lg:gap-9">
            {NAV_LINKS.map((link) => (
              <RollButton
                key={link.label}
                label={link.label}
                href={link.href}
                variant="nav-link"
              />
            ))}
          </div>

          <RollButton label="Book a table" href="#book" variant="yellow" size="sm" />
        </nav>
      </header>

      {/* Mobile Navigation */}
      <header
        className={`fixed top-3 left-3 right-3 z-50 md:hidden transition-all duration-400 ${
          isHidden ? "-translate-y-24 opacity-0 pointer-events-none" : "translate-y-0 opacity-100"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="flex items-center justify-between h-[60px] rounded-full bg-[#0d3f87] border border-[#efe6d2]/15 pl-5 pr-1.5 shadow-[0_8px_24px_rgba(9,32,69,0.24)]"
        >
          <a
            href="#top"
            onClick={() => setMobileOpen(false)}
            className="font-display text-[#efe6d2] text-[26px] leading-none tracking-[0.02em]"
            aria-label="Zip's Home"
          >
            ZIP&rsquo;S
          </a>

          <div className="flex items-center gap-2">
            <a
              href="#book"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center h-[42px] px-4 rounded-full bg-[#f1c840] text-[#0d3f87] text-[13px] font-medium tracking-[-0.02em]"
            >
              Book a table
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="w-[46px] h-[46px] rounded-full bg-[#efe6d2] flex flex-col items-center justify-center gap-[5px] text-[#0d3f87] cursor-pointer active:scale-95 transition-transform"
            >
              <span
                className={`block w-[18px] h-[2.5px] rounded-full bg-[#0d3f87] transition-transform duration-300 ${
                  mobileOpen ? "translate-y-[3.75px] rotate-45" : ""
                }`}
              />
              <span
                className={`block w-[18px] h-[2.5px] rounded-full bg-[#0d3f87] transition-transform duration-300 ${
                  mobileOpen ? "-translate-y-[3.75px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <div
          id="mobile-menu-drawer"
          className={`mt-2 rounded-[26px] bg-[#0d3f87] border border-[#efe6d2]/15 overflow-hidden shadow-[0_18px_40px_rgba(9,32,69,0.3)] transition-all duration-300 origin-top ${
            mobileOpen ? "opacity-100 scale-y-100 max-h-[380px] py-5 px-6" : "opacity-0 scale-y-95 max-h-0 py-0 px-6 pointer-events-none"
          }`}
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-[36px] leading-[1.05] text-[#efe6d2] hover:text-[#f1c840] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-1 border-t border-[#efe6d2]/20 flex items-center justify-between text-[13px] text-[#efe6d2]/85">
              <span>Open now, until 3 pm</span>
              <span>214 Main St</span>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
