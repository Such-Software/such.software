"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaEllipsis,
  FaHouse,
  FaBoxesStacked,
  FaNewspaper,
  FaCircleInfo,
  FaGear,
  FaGamepad,
  FaCoins,
} from "react-icons/fa6";

const navItems = [
  { href: "/", label: "Home", icon: FaHouse },
  { href: "/products", label: "Portfolio", icon: FaBoxesStacked },
  { href: "/apps", label: "Apps", icon: FaGamepad },
  { href: "/crypto", label: "Crypto", icon: FaCoins },
  { href: "/services", label: "Services", icon: FaGear },
  { href: "/blog", label: "Blog", icon: FaNewspaper },
  { href: "/about", label: "About", icon: FaCircleInfo },
];

export function MobileNav({ visible = true }: { visible?: boolean }) {
  const pathname = usePathname();
  const [expanded, toggle] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const visibilityClasses = visible
    ? "translate-y-0 opacity-100"
    : "translate-y-full opacity-0 invisible";

  return (
    <nav
      className={`fixed bottom-0 left-0 right-0 z-50 md:hidden bg-background border-t border-border/50 transition-all duration-300 ${visibilityClasses}`}
      aria-label="Mobile navigation"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {expanded && (
        <div
          id="additional-links"
          className="flex justify-around border-b border-border"
        >
          {navItems
            .filter((i) => ["Crypto", "Blog", "About"].includes(i.label))
            .map((i) => (
              <Link
                key={i.href}
                className="px-2 py-4 text-sm font-medium"
                onClick={() => toggle(false)}
                href={i.href}
              >
                {i.label}
              </Link>
            ))}
          <Link
            className="px-2 py-4 text-sm font-medium"
            href="/support"
            onClick={() => toggle(false)}
          >
            Support
          </Link>
        </div>
      )}
      <div className="flex justify-around items-center h-16 px-1">
        {navItems
          .filter((i) => !["Crypto", "Blog", "About"].includes(i.label))
          .map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                onClick={() => toggle(false)}
                href={item.href}
                className={`flex min-w-0 flex-1 flex-col items-center justify-center gap-1 px-1 py-2 rounded-lg transition-colors ${
                  active
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            );
          })}
        <button
          type="button"
          aria-expanded={expanded}
          className="flex flex-1 items-center flex-col gap-1 py-2 text-xs font-medium"
          onClick={() => toggle(!expanded)}
        >
          <FaEllipsis className="h-5 w-5" aria-hidden="true" />
          {expanded ? "Close" : "More"}
        </button>
      </div>
    </nav>
  );
}
