import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { inZone } from "../data";

type Dish = ReturnType<typeof inZone>[number];
const colors = ["#04364a", "#3d1745", "#050b14"]; 
const imgSrc = (name: string) => `/images/${name.toLowerCase().replaceAll(" ", "-")}.jpg`;

export default function Shallows() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const dishes = inZone("Shallows");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const { scrollYProgress: arrive } = useScroll({ target: ref, offset: ["start end", "start start"] });

  if (reduced) {
    return (
      <section ref={ref} className="space-y-20 bg-[#04364a] px-6 py-24 text-center">
        <h2 className="text-5xl">The shallows</h2>
        {dishes.map((d) => (
          <div key={d.name} className="mx-auto max-w-md">
            <img src={imgSrc(d.name)} alt={d.name} className="w-full rounded-3xl" />
            <h3 className="mt-4 text-3xl">{d.name}</h3>
            <p>{d.note}, ${d.price}</p>
          </div>
        ))}
      </section>
    );
  }

  return (
    <section ref={ref} style={{ height: `${dishes.length * 110}svh` }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        {dishes.map((d, i) => (
          <Wave key={d.name} dish={d} i={i} n={dishes.length} progress={scrollYProgress} arrive={arrive} />
        ))}
      </div>
    </section>
  );
}

function Wave({ dish, i, n, progress, arrive }: { dish: Dish; i: number; n: number; progress: MotionValue<number>; arrive: MotionValue<number> }) {
  const start = i / n - 0.12;
  const later = useTransform(progress, [start, start + 0.22], [0, 1]);
  const t = i === 0 ? arrive : later; // 0 = hidden, 1 = fully in
  const flip = i % 2 === 1;

  const clipPath = useTransform(t, (v) => (i === 0 ? "none" : `circle(${v * 150}% at ${flip ? 0 : 100}% 100%)`));
  const spin = useTransform(t, [0, 1], [flip ? 200 : -200, 0]);
  const turn = useTransform(progress, [0, 1], [0, 120]);
  const scale = useTransform(t, [0, 1], [0.3, 1]);
  const textX = useTransform(t, [0.35, 1], [flip ? -160 : 160, 0]);
  const textOpacity = useTransform(t, [0.35, 1], [0, 1]);
  const nameX = useTransform(progress, [start, start + 1 / n + 0.2], ["20%", "-60%"]);

  return (
    <motion.div style={{ clipPath, background: colors[i % colors.length] }} className="absolute inset-0 overflow-hidden">
      <img src="/images/underwater.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity" />
      <motion.p aria-hidden style={{ x: nameX }}
        className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-display text-[28vw] leading-none text-white/10">
        {dish.name}
      </motion.p>
      {Array.from({ length: 10 }, (_, b) => (
        <span key={b} aria-hidden className="bubble absolute bottom-0 rounded-full border border-white/40"
          style={{ left: `${(b * 41) % 100}%`, width: 8 + (b % 4) * 6, height: 8 + (b % 4) * 6, animationDuration: `${7 + (b % 4) * 2}s`, animationDelay: `${-b}s` }} />
      ))}
      <div className="relative mx-auto flex h-full max-w-6xl flex-col items-center justify-center gap-8 px-6 pt-14 md:flex-row md:gap-20">
        <motion.div style={{ rotate: spin, scale }} className={`w-[min(75vw,45svh)] shrink-0 md:w-[min(45vw,70svh)] ${flip ? "md:order-2" : ""}`}>
          <motion.img src={imgSrc(dish.name)} alt={dish.name} style={{ rotate: turn }}
            className="aspect-square w-full rounded-full object-cover shadow-[0_40px_90px_rgba(0,0,0,0.6)] ring-8 ring-white/15" />
        </motion.div>
        <motion.div style={{ x: textX, opacity: textOpacity }} className="text-center md:text-left">
          <p className="text-glow">The shallows</p>
          <h3 className="mt-2 font-display text-5xl md:text-7xl">{dish.name}</h3>
          <p className="mt-4 text-lg text-foam/80">{dish.note}</p>
          <p className="mt-4 text-3xl text-coral">${dish.price}</p>
        </motion.div>
      </div>
    </motion.div>
  );
}