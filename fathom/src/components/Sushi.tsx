import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { PointerEvent, useRef, useState } from "react";

// points around the edge; each pair forms one shard with the impact point
const edge = [[0, 0], [38, 0], [72, 0], [100, 0], [100, 45], [100, 100], [64, 100], [30, 100], [0, 100], [0, 55]];
const [cx, cy] = [50, 45];

export default function Sushi() {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.3 }); // glass breaks once
  const inView = useInView(ref, { amount: 0.3 }); // content slides in and out every time
  const reduced = useReducedMotion();
  const [broken, setBroken] = useState(false);
  const rx = useSpring(useMotionValue(0), { stiffness: 120, damping: 14 });
  const ry = useSpring(useMotionValue(0), { stiffness: 120, damping: 14 });

  const tilt = (e: PointerEvent<HTMLElement>) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 24);
    rx.set((0.5 - (e.clientY - r.top) / r.height) * 24);
  };

  const show = reduced || inView;
  const wait = broken || reduced ? 0 : 1.3; // first visit: let the glass fall first
  const ease = [0.16, 1, 0.3, 1] as const;
  const side = (from: number) => ({
    initial: { opacity: 0, x: from },
    animate: show ? { opacity: 1, x: 0 } : { opacity: 0, x: from },
    transition: { duration: show ? 1.2 : 0.6, delay: show ? wait : 0, ease },
  });

  return (
    <section ref={ref} onPointerMove={tilt} onPointerLeave={() => { rx.set(0); ry.set(0); }}
      className="relative flex min-h-[78svh] items-center overflow-hidden bg-white px-6 text-abyss py-16 md:px-16">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 text-center md:grid-cols-[1fr_2fr_1fr]">
        <motion.div {...side(-60)} className="md:text-left">
          <h2 className="text-5xl md:text-6xl">The sushi counter</h2>
          <p className="mt-4 text-abyss/70">Cut to order, and served the moment it leaves the knife.</p>
        </motion.div>

        <motion.div style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }} className="mix-blend-multiply">
          <motion.img src="/images/sushi.jpg" alt="Plate of sushi" className="mx-auto h-auto max-h-[55svh] w-full object-contain"
            initial={{ opacity: 0, y: 120, scale: 0.7, rotate: -40 }}
            animate={show ? { opacity: 1, y: 0, scale: 1, rotate: 0 } : { opacity: 0, y: 120, scale: 0.7, rotate: -40 }}
            transition={{ duration: show ? 1.4 : 0.6, delay: show ? wait : 0, ease }} />
        </motion.div>

        <motion.div {...side(60)} className="md:text-right">
          <h3 className="text-3xl">Chef’s platter</h3>
          <p className="mt-3 text-abyss/70">Twelve pieces chosen from the morning’s catch.</p>
          <p className="mt-4 text-2xl text-[#c2452b]">$34</p>
        </motion.div>
      </div>

      {!reduced && !broken && (
        <div aria-hidden className="pointer-events-none absolute inset-0 z-10">
          {edge.map(([x, y], i) => {
            const [nx, ny] = edge[(i + 1) % edge.length];
            const dir = (x + nx) / 2 - cx;
            return (
              <motion.div key={i} className="absolute inset-0 bg-gradient-to-br from-[#0a1a45]/95 via-[#03060f]/95 to-black"
                style={{ clipPath: `polygon(${cx}% ${cy}%, ${x}% ${y}%, ${nx}% ${ny}%)` }}
                animate={seen ? { x: `${dir}%`, y: "115%", rotate: dir / 2 } : {}}
                transition={{ duration: 1.1, delay: 0.9 + (i % 3) * 0.12, ease: [0.5, 0, 0.9, 0.5] }}
                onAnimationComplete={() => seen && i === 2 && setBroken(true)} />
            );
          })}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full fill-none stroke-white/80">
            {edge.map(([x, y], i) => (
              <motion.path key={i} strokeWidth={0.18}
                d={`M${cx} ${cy} L${(cx + x) / 2 + (i % 2 ? 3 : -3)} ${(cy + y) / 2 + (i % 3) * 2} L${x} ${y}`}
                {...({
                  initial: { pathLength: 0, opacity: 0 },
                  animate: seen ? { pathLength: 1, opacity: [0, 1, 1, 0] } : {},
                  transition: { pathLength: { duration: 0.35, delay: 0.3 }, opacity: { duration: 1.3, delay: 0.3, times: [0, 0.1, 0.6, 1] } },
                } as object)} />
            ))}
          </svg>
        </div>
      )}
    </section>
  );
}