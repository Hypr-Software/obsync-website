"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950";

export interface NavigationItem {
  label: string;
  href: string;
}

interface Navigation6Props {
  items: readonly NavigationItem[];
  logo: ReactNode;
  actions: (close: () => void) => ReactNode;
}

export function Navigation6({ items, logo, actions }: Navigation6Props) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    document.body.style.setProperty("overflow", "hidden");
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.removeProperty("overflow");
    };
  }, [isMenuOpen]);

  const close = () => setIsMenuOpen(false);

  return (
    <>
      <nav
        className="fixed inset-x-0 top-0 z-40 w-full border-b border-white/5 bg-neutral-950/60 px-4 backdrop-blur-md select-none sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <div className="mx-auto grid h-14 max-w-350 grid-cols-nav items-center sm:h-16 lg:grid-cols-nav-wide">
          {logo}

          <div className="hidden items-center gap-8 lg:flex">
            {items.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full text-sm font-medium text-neutral-400 transition-colors duration-200 hover:text-white ${focusRing}`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-end gap-2">
            <div className="hidden items-center gap-2 lg:flex">{actions(close)}</div>
            <button
              onClick={() => setIsMenuOpen(true)}
              type="button"
              className={`flex h-10 cursor-pointer items-center gap-2 rounded-full bg-white px-4 text-sm font-medium text-neutral-950 transition-colors duration-200 hover:bg-neutral-200 active:scale-98 lg:hidden ${focusRing}`}
              aria-label="Open navigation menu"
              aria-expanded={isMenuOpen}
            >
              <Menu className="h-4 w-4" strokeWidth={1.75} />
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col bg-neutral-950 select-none"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="mx-auto flex h-14 w-full max-w-350 items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
              {logo}
              <button
                onClick={close}
                type="button"
                className={`flex h-10 cursor-pointer items-center gap-2 rounded-full bg-white px-4 text-sm font-medium text-neutral-950 transition-colors duration-200 hover:bg-neutral-200 active:scale-98 ${focusRing}`}
                aria-label="Close navigation menu"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>

            <div className="mx-auto flex w-full max-w-350 flex-1 flex-col justify-between px-4 pt-4 pb-12 sm:px-6 lg:px-8">
              <nav aria-label="Main menu">
                {items.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.2 + index * 0.05,
                      ease: [0.25, 0.1, 0.25, 1],
                    }}
                    className="py-2 sm:py-3"
                  >
                    <Link
                      href={item.href}
                      onClick={close}
                      className={`block rounded-2xl text-5xl leading-menu font-medium tracking-tight text-neutral-500 transition-colors duration-300 hover:text-white sm:text-6xl ${focusRing}`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
                className="flex flex-wrap items-center gap-2"
              >
                {actions(close)}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
