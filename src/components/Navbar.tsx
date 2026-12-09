import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import ThemeToggle from "./ThemeToggle";
import LogoMark from "./LogoMark";
import LogoWordmark from "./LogoWordmark";

/** The logo links home, so "Home" only appears in the mobile menu. */
const navLinks = [
  { to: "/about", label: "About" },
  { to: "/research", label: "Research" },
  { to: "/publications", label: "Publications" },
  { to: "/people", label: "People" },
  { to: "/news", label: "News" },
  { to: "/join", label: "Join Us" },
];

const mobileLinks = [{ to: "/", label: "Home" }, ...navLinks, { to: "/contact", label: "Contact" }];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  // The bar is borderless at the top of the page and gets a hairline once scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const contactActive = pathname === "/contact";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300",
        scrolled || open ? "border-border bg-background/90 backdrop-blur-md" : "border-transparent bg-background",
      )}
    >
      <div className="shell flex h-16 items-center justify-between">
        <Link to="/" aria-label="NIMISHES Lab, home" className="flex items-center gap-2.5">
          <LogoMark className="h-8 shrink-0" />
          <LogoWordmark className="h-[26px] shrink-0" />
        </Link>

        {/* Desktop */}
        <nav aria-label="Main" className="hidden items-center lg:flex">
          {navLinks.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative px-3 py-2 text-sm transition-colors",
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {l.label}
                {active && <span className="absolute inset-x-3 -bottom-[15px] h-px bg-foreground" aria-hidden />}
              </Link>
            );
          })}
          <span className="mx-3 h-5 w-px bg-border" aria-hidden />
          <Link
            to="/contact"
            aria-current={contactActive ? "page" : undefined}
            className={cn(
              "rounded-md border border-foreground px-3.5 py-1.5 text-sm font-medium transition-colors",
              contactActive ? "bg-foreground text-background" : "hover:bg-foreground hover:text-background",
            )}
          >
            Contact
          </Link>
          <ThemeToggle className="ml-2" />
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-md text-foreground hover:bg-secondary"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t bg-background lg:hidden"
          >
            <ul className="shell pb-6 pt-2">
              {mobileLinks.map((l) => {
                const active = pathname === l.to;
                return (
                  <li key={l.to} className="border-b last:border-b-0">
                    <Link
                      to={l.to}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between py-3.5 font-display text-2xl transition-colors",
                        active ? "text-foreground" : "text-foreground/75 hover:text-foreground",
                      )}
                    >
                      {l.label}
                      {active && <span className="h-1.5 w-1.5 bg-primary" aria-hidden />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
