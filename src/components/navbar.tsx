"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Moon, Sun, Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ROOT_SITE_URL } from "@/config/seo-config";
import { legalRootLinks, ecosystemRootLinks } from "@/constants/tailor";

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

function LegalDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 text-sm font-medium tracking-wide transition-colors hover:text-gold py-1 text-muted-foreground"
      >
        Hukum
        <ChevronDown
          className={cn("w-3.5 h-3.5 transition-transform", open && "rotate-180")}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.15 }}
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            className="absolute top-full left-0 mt-2 w-48 bg-card border border-border rounded-xl shadow-2xl overflow-hidden z-50 py-1"
          >
            {legalRootLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted hover:text-gold text-muted-foreground"
              >
                {item.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }

    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-300",
          isScrolled ? "glass-panel py-3" : "bg-transparent py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo -> links directly to root michaelhuang.id */}
            <a
              href={ROOT_SITE_URL}
              className="flex items-center gap-2 group shrink-0"
              title="Kembali ke Michael Huang Ecosystem"
            >
              <div className="w-10 h-10 rounded-xl overflow-hidden border border-gold/30 bg-card shadow-[0_0_15px_rgba(212,175,55,0.35)] group-hover:shadow-[0_0_25px_rgba(212,175,55,0.55)] transition-shadow duration-300">
                <Image
                  src="/images/logo-mich-thumb.webp"
                  alt="Michael Huang Logo"
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              <span className="font-display font-bold text-sm xl:text-lg tracking-widest hidden sm:block">
                MICHAEL <span className="text-gold">HUANG</span>
              </span>
            </a>

            {/* Desktop Nav -> all links point to root michaelhuang.id, current Tailor highlighted */}
            <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
              <a
                href={ROOT_SITE_URL}
                className="text-sm font-medium tracking-wide transition-colors hover:text-gold text-muted-foreground py-1"
              >
                Hub
              </a>

              <LegalDropdown />

              {ecosystemRootLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium tracking-wide transition-colors hover:text-gold text-muted-foreground py-1"
                >
                  {item.name}
                </a>
              ))}

              <span className="text-sm font-semibold tracking-wide text-gold relative py-1">
                Tailor
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gold rounded-full" />
              </span>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleTheme}
                className="p-2 text-muted-foreground hover:text-gold transition-colors rounded-full hover:bg-muted"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-muted-foreground hover:text-gold"
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/97 backdrop-blur-xl pt-20 px-4 lg:hidden overflow-y-auto"
          >
            <nav className="flex flex-col gap-1 pb-12">
              <a
                href={ROOT_SITE_URL}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-3 text-base font-medium text-muted-foreground hover:text-gold hover:bg-muted/50 rounded-lg"
              >
                Hub (michaelhuang.id)
              </a>

              <div className="mb-4">
                <p className="text-xs font-bold text-gold uppercase tracking-widest px-3 py-3">
                  Layanan Hukum
                </p>
                {legalRootLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-3 py-3 text-base font-medium text-muted-foreground hover:text-gold hover:bg-muted/50 rounded-lg"
                  >
                    {item.name}
                  </a>
                ))}
              </div>

              <p className="text-xs font-bold text-gold uppercase tracking-widest px-3 py-3">
                Layanan Lainnya
              </p>
              {ecosystemRootLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-3 text-base font-medium text-muted-foreground hover:text-gold hover:bg-muted/50 rounded-lg"
                >
                  {item.name}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
