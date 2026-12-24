"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/** Light / Dark / System. Defaults to the OS setting and persists to localStorage. */
export default function ThemeProvider({ children }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </NextThemesProvider>
  );
}
