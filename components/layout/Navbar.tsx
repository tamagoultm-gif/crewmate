"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ThemeToggle";

type Account = { href: string; label: string } | null;

export function Navbar({ account = null }: { account?: Account }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Show "Become a creator" to visitors who aren't logged in.
  const links = account ? NAV_LINKS : [...NAV_LINKS, { href: "/join", label: "Become a creator" }];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-ink/[0.06] bg-paper/80 backdrop-blur-lg"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav className="container-page flex h-16 items-center justify-between md:h-20">
        <Link href="/" className="group flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-night text-sm font-black text-white transition-transform group-hover:-rotate-6">
            C
          </span>
          <span className="text-lg font-black tracking-tight">CREWMATE</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active ? "text-ink" : "text-ink/60 hover:text-ink"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-ink/[0.06]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {account ? (
            <Link href={account.href} className="btn-outline hidden md:inline-flex">
              {account.label}
            </Link>
          ) : (
            <Link href="/login" className="hidden rounded-full px-4 py-2 text-sm font-medium text-ink/60 hover:text-ink md:inline-flex">
              Log in
            </Link>
          )}
          <Link href="/contact" className="btn-primary hidden md:inline-flex">
            Start a project
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-paper-card md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-ink/[0.06] bg-paper md:hidden"
          >
            <div className="container-page flex flex-col gap-1 py-4">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className="block rounded-2xl px-4 py-3 text-base font-medium text-ink/80 hover:bg-ink/5"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              {account ? (
                <Link href={account.href} className="block rounded-2xl px-4 py-3 text-base font-semibold text-ink hover:bg-ink/5">
                  {account.label}
                </Link>
              ) : (
                <Link href="/login" className="block rounded-2xl px-4 py-3 text-base font-medium text-ink/80 hover:bg-ink/5">
                  Log in
                </Link>
              )}
              <Link href="/contact" className="btn-primary mt-2 justify-center">
                Start a project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
