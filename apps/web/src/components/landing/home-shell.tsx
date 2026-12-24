import { DynamicBackground } from "@/components/landing/dynamic-background";
import { Header } from "@/components/layout/header";
import { MobileNav } from "@/components/layout/mobile-nav";
import type { ReactNode } from "react";
export function HomeShell({ children }: { children: ReactNode }) {
  return (
    <main className="relative flex flex-col items-center overflow-x-clip">
      <DynamicBackground />
      <Header floating />
      {children}
      <MobileNav />
    </main>
  );
}
