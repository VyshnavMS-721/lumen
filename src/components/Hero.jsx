import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const lines = ["Websites that", "feel like", "somewhere."];

function HeroContent({ hidden, moved, reduce }) {
  return (
    <div className="hero__inner" aria-hidden={hidden || undefined}>
      <h1 className="hero__title">
        {lines.map((line, i) => (
          <span className="mask" key={line}>
            <motion.span
              className="mask__line"
              initial={reduce ? false : { y: "110%" }}
              animate={{ y: 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h1>
      <motion.div
        className="hero__foot"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduce ? { duration: 0 } : { duration: 0.7, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="hero__intro">
          <p className="hero__lede">
            Lumen is a design and development studio. We build sites and brands for small teams who want to be remembered.
          </p>
          <div className="hero__actions">
            <a className="btn btn--large" href="#work" tabIndex={hidden ? -1 : 0}>See our work</a>
            <a className="link" href="#contact" tabIndex={hidden ? -1 : 0}>Start a project</a>
          </div>
        </div>
        <p className={`hero__hint${moved ? " is-hidden" : ""}`}>
          <span className="hero__hint-dot" aria-hidden="true" />
          <span className="hint--mouse">Move your cursor over the headline</span>
          <span className="hint--touch">Touch and drag over the headline</span>
        </p>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [moved, setMoved] = useState(false);
  const x = useSpring(useMotionValue(-400), { stiffness: 220, damping: 30 });
  const y = useSpring(useMotionValue(-400), { stiffness: 220, damping: 30 });
  const r = useSpring(useMotionValue(0), { stiffness: 160, damping: 22 });
  const clip = useMotionTemplate`circle(${r}px at ${x}px ${y}px)`;

  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    const move = (e) => {
      const b = el.getBoundingClientRect();
      x.set(e.clientX - b.left);
      y.set(e.clientY - b.top);
      r.set(b.width < 700 ? 110 : 170);
      setMoved(true);
    };
    const leave = () => r.set(0);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerdown", move);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointercancel", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointercancel", leave);
    };
  }, [reduce, x, y, r]);

  return (
    <section id="top" className="hero" ref={ref}>
      <div className="hero__layer hero__layer--base">
        <HeroContent moved={moved} reduce={reduce} />
      </div>
      {!reduce && (
        <motion.div className="hero__layer hero__layer--lens" style={{ clipPath: clip }} aria-hidden="true">
          <HeroContent hidden moved={moved} reduce={reduce} />
        </motion.div>
      )}
    </section>
  );
}
