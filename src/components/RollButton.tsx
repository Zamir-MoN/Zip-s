"use client";

import React from "react";

interface RollButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "yellow" | "cobalt" | "cream" | "nav-link" | "footer-link";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit";
  external?: boolean;
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<NonNullable<RollButtonProps["variant"]>, string> = {
  yellow: "bg-[#f1c840] text-[#0d3f87] rounded-full hover:bg-[#f6d45a]",
  cobalt: "bg-[#0d3f87] text-[#efe6d2] rounded-full hover:bg-[#144c9e]",
  cream: "bg-[#efe6d2] text-[#0d3f87] rounded-full hover:bg-[#f7f1e3]",
  "nav-link": "bg-transparent text-[#efe6d2] rounded-full hover:opacity-95",
  "footer-link": "bg-transparent text-[#efe6d2] hover:opacity-95",
};

const SIZE_CLASSES: Record<NonNullable<RollButtonProps["size"]>, string> = {
  sm: "h-[40px] px-5",
  md: "h-[44px] px-6",
  lg: "h-[58px] px-8",
};

export function RollButton({
  label,
  href,
  onClick,
  variant = "yellow",
  size = "md",
  className = "",
  type = "button",
  external = false,
  ariaLabel,
}: RollButtonProps) {
  const isLinkStyle = variant === "nav-link" || variant === "footer-link";
  const baseClass = `roll-trigger transition-colors duration-200 ${VARIANT_CLASSES[variant]} ${
    isLinkStyle ? "px-1 py-0.5" : SIZE_CLASSES[size]
  } ${className}`;

  const content = (
    <span className="roll-viewport">
      <span className="roll-text-rest">{label}</span>
      <span className="roll-text-hover" aria-hidden="true">
        {label}
      </span>
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={baseClass}
        aria-label={ariaLabel ?? label}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={baseClass}
      aria-label={ariaLabel ?? label}
    >
      {content}
    </button>
  );
}
