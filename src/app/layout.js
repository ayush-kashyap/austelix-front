import { Manrope } from "next/font/google";
import JsonLd from "@/components/json-ld";
import ThemeProvider from "@/components/theme-provider";
import { SITE_URL } from "@/data/site";
import { siteNodes } from "@/lib/structured-data";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope-face",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Austelix",
  description: "Austelix designs and builds websites, mobile apps, AI solutions, and cloud software.",
  // Lets search results show full-size images and longer excerpts
  robots: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={siteNodes} />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
