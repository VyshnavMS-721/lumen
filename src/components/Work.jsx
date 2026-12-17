import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { projects } from "../data/content.js";
import Cover from "./Cover.jsx";

export default function Work() {
  const [active, setActive] = useState(null);
  const reduce = useReducedMotion();
  const box = useRef(null);
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 28 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 28 });

  const canHover = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (min-width: 640px)").matches;

  const track = (e) => {
    if (e.pointerType === "touch" || !canHover()) return;
    const b = box.current.getBoundingClientRect();
    x.set(e.clientX - b.left + 24);
    y.set(e.clientY - b.top - 110);
  };

  const current = projects.find((p) => p.id === active);

  return (
    <section id="work" className="section">
      <div className="wrap">
        <h2 className="section__title">Selected work</h2>
        <div
          className="work"
          ref={box}
          onPointerMove={track}
          onPointerLeave={() => setActive(null)}
        >
          <ul className="work__list">
            {projects.map((p) => (
              <li key={p.id}>
                <a
                  href={`#${p.id}`}
                  className="work__row"
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "touch" && canHover()) setActive(p.id);
                  }}
                  onFocus={() => {
                    if (canHover()) setActive(p.id);
                  }}
                  onBlur={() => setActive(null)}
                >
                  <span className="work__name">{p.name}</span>
                  <span className="work__kind">{p.kind}</span>
                  <span className="work__year">{p.year}</span>
                  <span className="work__thumb">
                    <Cover art={p.art} colors={p.colors} label={`${p.name} project preview`} />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <AnimatePresence>
            {current && (
              <motion.div
                className="work__preview"
                style={{ x, y }}
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
                transition={{ duration: reduce ? 0.01 : 0.2 }}
                aria-hidden="true"
              >
                <Cover art={current.art} colors={current.colors} label="" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="section__foot">
          <a className="btn btn--large" href="#contact">Start a project</a>
        </div>
      </div>
    </section>
  );
}
