'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaHouse, FaBoxesStacked, FaNewspaper, FaCircleInfo, FaGear, FaGamepad, FaCoins } from "react-icons/fa6";

const navItems = [
  { href: "/", label: "Home", icon: FaHouse },
  { href: "/products", label: "Portfolio", icon: FaBoxesStacked },
  { href: "/apps", label: "Apps", icon: FaGamepad },
  { href: "/crypto", label: "Crypto", icon: FaCoins },
  { href: "/services", label: "Services", icon: FaGear },
  { href: "/blog", label: "Blog", icon: FaNewspaper },
  { href: "/about", label: "About", icon: FaCircleInfo },
];

/**
 * `visible` is driven by the home-page "entered" state so the bottom bar stays
 * hidden under the splash. Defaults to visible everywhere else.
 */
export function MobileNav({ visible = true }: { visible?: boolean }) {
  const pathname = usePathname();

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
      <div className="flex justify-around items-center h-16 px-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex min-w-0 flex-1 flex-col items-center justify-center gap-1 px-1 py-2 rounded-lg transition-colors ${
                active
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
