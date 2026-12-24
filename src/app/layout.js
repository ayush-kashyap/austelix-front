import { Manrope } from "next/font/google";
import ThemeProvider from "@/components/theme-provider";
import { SITE_URL } from "@/data/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope-face",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Austelix",
  description: "Intelligent Core, Powerful Brands",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
