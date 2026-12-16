import { useEffect, useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const lines = ["Websites that", "feel like", "somewhere."];

function HeroContent({ hidden }) {
  return (
    <div className="hero__inner" aria-hidden={hidden || undefined}>
      <h1 className="hero__title">
        {lines.map((line, i) => (
          <span className="mask" key={line}>
            <motion.span
              className="mask__line"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h1>
      <div className="hero__foot">
        <p className="hero__lede">
          Lumen is a design and development studio. We build sites and brands for small teams who want to be remembered.
        </p>
        <a className="btn" href="#work" tabIndex={hidden ? -1 : 0}>See our work</a>
      </div>
    </div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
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
    };
    const leave = () => r.set(0);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerdown", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [reduce, x, y, r]);

  return (
    <section id="top" className="hero" ref={ref}>
      <div className="hero__layer hero__layer--base">
        <HeroContent />
      </div>
      {!reduce && (
        <motion.div className="hero__layer hero__layer--lens" style={{ clipPath: clip }} aria-hidden="true">
          <HeroContent hidden />
        </motion.div>
      )}
    </section>
  );
}
