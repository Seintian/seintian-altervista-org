import type { Metadata } from "next";
import Providers from "@/components/Providers";
import "./globals.css";
import NextTopLoader from "nextjs-toploader";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";

export const metadata: Metadata = {
  title: "Christian Santarelli | Systems Software Engineer",
  description:
    "Portfolio and technical project notes by Christian Santarelli: Linux telemetry, shared-memory IPC, NUMA C libraries, compilers, and web engineering.",
  referrer: "same-origin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--ink)] antialiased">
        <a href="#main-content" className="skip-link rounded-sm">
          Skip to main content
        </a>
        <NextTopLoader
          color="#1b4d7a"
          initialPosition={0.08}
          crawlSpeed={200}
          height={2}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow={false}
          showForHashAnchor={false}
        />
        <Providers>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
