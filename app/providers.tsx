"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ThemeProvider } from "next-themes";
import { ReactLenis } from "lenis/react";
import { ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ProvidersProps {
  children: ReactNode;
}

function ScrollCleanup() {
  const pathname = usePathname();

  useEffect(() => {
    // Kill all ScrollTriggers and refresh on route change
    // This prevents stale pinned elements from causing removeChild errors
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [pathname]);

  return null;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false}>
      <ReactLenis
        root
        options={{
          lerp: 0.1,
          duration: 1.2,
          smoothWheel: true,
        }}
      >
        <ScrollCleanup />
        {children}
      </ReactLenis>
    </ThemeProvider>
  );
}
