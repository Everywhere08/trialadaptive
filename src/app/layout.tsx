import type { Metadata, Viewport } from "next";
import { Cinzel, Crimson_Pro } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageInit } from "@/components/language-init";
import { PageTransition } from "@/components/motion/page-transition";

/* Classical Roman serif for body text — readable at all sizes */
const crimsonPro = Crimson_Pro({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "600", "700"],
});

/* Roman inscription capitals for headings */
const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "Roman Adventures — Adaptive Learning Assessment",
    template: "%s · Roman Adventures",
  },
  description:
    "Roman Adventures is a fun learning adventure for kids! Play three games and discover how you learn best.",
  manifest: "/manifest.webmanifest",
  applicationName: "Roman Adventures",
  appleWebApp: { capable: true, title: "Roman Adventures", statusBarStyle: "default" },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5ede0" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1109" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${crimsonPro.variable} ${cinzel.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageInit />
          <PageTransition>{children}</PageTransition>
        </ThemeProvider>
      </body>
    </html>
  );
}
