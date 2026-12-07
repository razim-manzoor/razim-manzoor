"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, FileText, MessageCircle } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { RESUME_URL, WHATSAPP_URL } from "@/lib/contact";
import { snappySpring, spatialSpring } from "@/lib/motion";
import { trackPortfolioEvent } from "@/lib/telemetry";

const navLinks = [
  { name: "Work", href: "#work" },
  { name: "Background", href: "#dossier" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

export default function NavBar({ activeSection }: { activeSection?: string } = {}) {
  const pathname = usePathname() || "/";
  const isHome = pathname === "/";
  const isWorkRoute = pathname.startsWith("/work");
  const effectiveActive = isWorkRoute ? "#work" : activeSection;
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target) && !triggerRef.current?.contains(event.target)) setIsOpen(false);
    };
    const media = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (media.matches) setIsOpen(false); };
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", outside);
    media.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", outside);
      media.removeEventListener("change", closeOnDesktop);
    };
  }, [isOpen]);

  return (
    <header className="site-header">
      <div className="site-wrap">
        <nav aria-label="Primary navigation" className="site-nav">
          <Link href={isHome ? "#home" : "/"} className="inline-flex min-h-11 items-center text-lg font-black tracking-tight">
            RAZIM<span className="text-[var(--accent)]">.</span>
          </Link>
          <div className="hidden items-center gap-5 lg:flex">
            {navLinks.map((link) => {
              const isActive = effectiveActive === link.href;
              const href = isHome ? link.href : `/${link.href}`;
              return (
                <Link
                  key={link.href}
                  href={href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative inline-flex min-h-11 items-center text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? "text-[var(--foreground)]"
                      : "text-[var(--muted)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {link.name}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-2 h-[2px] origin-left bg-[var(--accent)] transition-transform duration-200 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </div>
          <div className="flex items-center gap-2">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackPortfolioEvent("resume_download", { location: "navbar" })}
              className="hidden min-h-11 items-center gap-1.5 px-2 text-sm text-[var(--muted)] transition-colors duration-150 hover:text-[var(--foreground)] lg:inline-flex"
            >
              <FileText size={16} aria-hidden="true" /> Résumé
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackPortfolioEvent("whatsapp_click", { location: "navbar" })}
              aria-label="Contact Razim on WhatsApp"
              className="grid h-11 w-11 place-items-center rounded-xl text-[var(--accent)] transition-colors duration-150 hover:bg-[var(--surface-hover)] active:scale-95"
            >
              <MessageCircle size={20} aria-hidden="true" />
            </a>
            <ThemeToggle />
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              className="grid h-11 w-11 place-items-center rounded-lg text-[var(--foreground)] transition-colors duration-150 hover:bg-[var(--surface-hover)] active:scale-95 lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isOpen ? "close" : "open"}
                  initial={reduced ? false : { rotate: -90, scale: 0.75, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={reduced ? undefined : { rotate: 90, scale: 0.75, opacity: 0 }}
                  transition={reduced ? { duration: 0 } : snappySpring}
                  className="grid place-items-center"
                >
                  {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </div>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-navigation"
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduced ? undefined : { height: 0, opacity: 0 }}
            transition={reduced ? { duration: 0 } : spatialSpring}
            className="mobile-navigation overflow-hidden border-b border-[var(--border)] bg-[var(--surface)] lg:hidden"
          >
            <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain px-5 pb-5">
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const isActive = effectiveActive === link.href;
                  const href = isHome ? link.href : `/${link.href}`;
                  return (
                    <Link
                      key={link.href}
                      href={href}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => setIsOpen(false)}
                      className={`flex min-h-12 items-center rounded-lg px-3 text-base font-semibold transition-colors duration-150 hover:bg-[var(--surface-hover)] ${
                        isActive ? "text-[var(--accent)]" : ""
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
                <Link href={isHome ? "#work" : "/#work"} onClick={() => setIsOpen(false)} className="action-primary mt-3">
                  Explore selected work
                </Link>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackPortfolioEvent("resume_download", { location: "mobile_drawer" });
                    setIsOpen(false);
                  }}
                  className="action-secondary mt-2"
                >
                  Download résumé PDF
                </a>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
