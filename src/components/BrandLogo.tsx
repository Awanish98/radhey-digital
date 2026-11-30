"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

interface BrandLogoProps {
  className?: string;
  variant?: "full" | "symbol";
  size?: "sm" | "md" | "lg";
  href?: string;
}

export function BrandLogo({
  className = "",
  variant = "full",
  size = "md",
  href = "/",
}: BrandLogoProps) {
  const { lang } = useLanguage();

  const iconSizes = {
    sm: "size-8 sm:size-9",
    md: "size-10 sm:size-11",
    lg: "size-12 sm:size-14",
  };

  const textSizes = {
    sm: "text-base sm:text-lg",
    md: "text-lg sm:text-xl",
    lg: "text-xl sm:text-2xl",
  };

  const subtextSizes = {
    sm: "text-[9px] sm:text-[10px]",
    md: "text-[10px] sm:text-[11px]",
    lg: "text-xs",
  };

  const content = (
    <div className={`flex items-center gap-2.5 sm:gap-3 group select-none ${className}`}>
      {/* Precision Upgraded Squircle Emblem */}
      <div
        className={`relative ${iconSizes[size]} shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_16px_rgba(16,185,129,0.45)]`}
      >
        <Image
          src="/brand/logo-symbol.svg"
          alt="Radhey Digital Emblem"
          width={48}
          height={48}
          priority
          className="w-full h-full object-contain filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.25)]"
        />
      </div>

      {variant === "full" && (
        <div className="flex flex-col justify-center min-w-0">
          <div className="flex items-center gap-1.5">
            <span
              className={`${textSizes[size]} font-black tracking-tight text-text-primary leading-none transition-colors group-hover:text-text-primary`}
            >
              RADHEY <span className="text-emerald">DIGITAL</span>
            </span>
            <span
              className="inline-block size-1.5 rounded-full bg-emerald animate-pulse shrink-0"
              title="Verified Digital Agency"
            />
          </div>
          <span
            className={`${subtextSizes[size]} font-bold text-text-muted tracking-wider uppercase flex items-center gap-1 mt-1 truncate`}
          >
            <span>{lang === "hi" ? "लोकल बिज़नेस ग्रोथ & टेक" : "Local Business Growth & Tech"}</span>
          </span>
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="inline-flex items-center focus-visible:ring-2 focus-visible:ring-emerald rounded-xl focus-visible:outline-none"
        aria-label="Radhey Digital — Home"
      >
        {content}
      </Link>
    );
  }

  return content;
}
