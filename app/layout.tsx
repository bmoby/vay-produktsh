import type { Metadata } from "next";
import Link from "next/link";
import NavLink from "@/components/nav-link";
import "./globals.css";

// Comment dlya testa
export const metadata: Metadata = {
  title: "Vay-Produktsh",
  description: "Colorful storefront website built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-transparent font-sans text-[var(--ink)]">
        <div className="mx-auto flex min-h-full w-full max-w-6xl flex-col px-4 py-4 sm:px-6 sm:py-6">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-[rgba(255,250,245,0.58)] shadow-[0_30px_80px_rgba(88,61,25,0.2)] backdrop-blur-xl">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.72),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(47,159,147,0.12),transparent_40%)]" />
            <header className="relative flex flex-col gap-4 border-b border-[var(--line)] px-5 py-5 sm:px-8 md:flex-row md:items-center md:justify-between">
              <Link href="/" className="flex items-center gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(145deg,var(--accent-coral),var(--accent-sun))] font-semibold tracking-[0.18em] text-white shadow-[0_16px_32px_rgba(239,122,83,0.28)]">
                  VP
                </span>
                <span>
                  <span className="block font-display text-2xl leading-none text-[var(--ink)]">
                    Vay-Produktsh
                  </span>
                  <span className="mt-1 block text-sm text-[var(--ink-muted)]">
                    Bright neighborhood storefront
                  </span>
                </span>
              </Link>
              <nav className="flex flex-wrap gap-2 text-sm sm:gap-3">
                <NavLink href="/">Home</NavLink>
                <NavLink href="/about">Second Page</NavLink>
                <NavLink href="/form">Form</NavLink>
              </nav>
            </header>
            <main className="relative flex-1 px-5 py-6 sm:px-8 sm:py-8">
              {children}
            </main>
            <footer className="relative border-t border-[var(--line)] px-5 py-4 text-sm text-[var(--ink-muted)] sm:px-8">
              Bright colors, clear paths, and a friendlier storefront feel.
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
