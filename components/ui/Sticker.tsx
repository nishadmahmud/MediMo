import React from "react";

interface StickerProps {
  children: React.ReactNode;
  rotate?: number;
  variant?: "accent" | "light";
  className?: string;
}

export function Sticker({
  children,
  rotate = -3,
  variant = "accent",
  className = "",
}: StickerProps) {
  const palette =
    variant === "accent"
      ? "bg-accent text-bg border-[#2A9D6B]"
      : "bg-ink text-bg border-[#C8C8C0]";

  return (
    <span
      style={{ transform: `rotate(${rotate}deg)` }}
      className={`inline-flex items-center rounded-s border px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.06em] transition-transform duration-150 ease-expo-out hover:rotate-0 hover:scale-[1.04] select-none ${palette} ${className}`}
    >
      {children}
    </span>
  );
}
