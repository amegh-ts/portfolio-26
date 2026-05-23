"use client";

import { ThemeProvider } from "next-themes";
import { useLenis } from "@/hooks/useLenis";

function LenisInit({ children }: { children: React.ReactNode }) {
  useLenis();
  return <>{children}</>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange={false}>
      <LenisInit>{children}</LenisInit>
    </ThemeProvider>
  );
}
