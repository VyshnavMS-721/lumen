import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const links = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const toggleRef = useRef(null);
  const firstLinkRef = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      document.body.style.overflow = "hidden";
      const frame = requestAnimationFrame(() => firstLinkRef.current?.focus());
      const onKeyDown = (e) => {
        if (e.key === "Escape") {
          setOpen(false);
        }
      };
      const media = window.matchMedia("(min-width: 900px)");
      const onMediaChange = (e) => {
        if (e.matches) setOpen(false);
      };
      window.addEventListener("keydown", onKeyDown);
      media.addEventListener("change", onMediaChange);
      return () => {
        cancelAnimationFrame(frame);
        document.body.style.overflow = "";
        window.removeEventListener("keydown", onKeyDown);
        media.removeEventListener("change", onMediaChange);
      };
    }

    document.body.style.overflow = "";
    if (wasOpen.current) {
      wasOpen.current = false;
      toggleRef.current?.focus();
    }
  }, [open]);

  return (
    <header className={`nav${open ? " nav--open" : ""}`}>
      <a href="#top" className="nav__logo" aria-label="Lumen Studio, back to top" onClick={() => setOpen(false)}>
        <span className="nav__dot" aria-hidden="true" />
        Lumen
      </a>

      <nav className="nav__links" aria-label="Main">
        {links.map((l) => (
          <a key={l.href} href={l.href}>{l.label}</a>
        ))}
        <a className="btn btn--small" href="#contact">Start a project</a>
      </nav>

      <button
        ref={toggleRef}
        type="button"
        className="nav__toggle"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "Close" : "Menu"}
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="nav__mobile"
            aria-label="Mobile"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: reduce ? 0.01 : 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            {links.map((l, i) => (
              <a
                key={l.href}
                ref={i === 0 ? firstLinkRef : undefined}
                href={l.href}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a
              className="btn btn--large btn--light nav__mobile-cta"
              href="#contact"
              onClick={() => setOpen(false)}
            >
              Start a project
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
