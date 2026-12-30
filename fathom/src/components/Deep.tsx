import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";

const screens = [
  { name: "Butter lobster", image: "/images/lobster.png", price: 48, bg: "#801212", light: false, lines: ["Grilled over coals.", "Bathed in butter."] },
  { name: "King crab", image: "/images/king-crab.png", price: 55, bg: "#eae3d3", light: true, lines: ["Sweet, thick legs.", "Charred lemon."] },
  { name: "Seared scallops", image: "/images/scallops.png", price: 32, bg: "#8fd6d3", light: true, lines: ["Seared till golden.", "Finished with citrus."] },
];

export default function Deep() {
  const ref = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const [[active, dir], setState] = useState([0, 1]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(2, Math.floor(v * 3));
    setState((s) => (s[0] === next ? s : [next, next > s[0] ? 1 : -1]));
  });
  const dish = screens[active];

  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    lenis?.scrollTo(top + ((i + 0.5) / 3) * (el.offsetHeight - window.innerHeight));
  };
  const fly = {
    hidden: { opacity: 0, x: 120, skewX: -12 },
    shown: { opacity: 1, x: 0, skewX: 0, transition: { type: "spring" as const, stiffness: 70, damping: 14 } },
  };
  const slide = {
    enter: (d: number) => ({ opacity: 0, x: d * 200, rotate: d * 120 }),
    center: { opacity: 1, x: 0, rotate: 0 },
    exit: (d: number) => ({ opacity: 0, x: d * -200, rotate: d * -120 }),
  };
  const swap = { variants: slide, custom: dir, initial: "enter", animate: "center", exit: "exit", transition: { duration: 0.7, ease: [0.3, 0.7, 0.2, 1] as const } };

  return (
    <section ref={ref} className="h-[220vh]">
      <div className={`sticky top-0 flex h-svh items-center overflow-hidden px-6 pt-14 transition-colors duration-500 md:pl-4 md:pr-16 ${dish.light ? "text-abyss" : "text-foam"}`}>
        {screens.map((s, i) => (
          <motion.div key={s.image} aria-hidden className="absolute inset-0" style={{ background: s.bg }}
            initial={false} animate={{ x: i <= active ? "0%" : "100%" }} transition={{ duration: 1.1, ease: [0.7, 0, 0.2, 1] }}>
            <img src={s.image} alt="" className="h-full w-full object-cover opacity-15 mix-blend-luminosity" />
          </motion.div>
        ))}
        <div className="relative grid w-full items-center gap-6 md:grid-cols-[1.7fr_1fr] md:gap-10">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.img key={dish.image} src={dish.image} alt={dish.name} {...swap}
              className="h-[45svh] w-full rounded-3xl object-contain md:h-[85svh] md:object-left" />
          </AnimatePresence>
          <div>
            <div className="flex justify-center gap-4 md:justify-start">
              {screens.map((s, i) => (
                <button key={s.image} onClick={() => jump(i)} aria-label={s.name} aria-current={i === active}
                  className={`h-14 w-14 overflow-hidden rounded-full md:h-20 md:w-20 border-2 transition duration-300 ${i === active ? "scale-105 border-current" : "border-transparent opacity-50 hover:opacity-90"}`}>
                  <img src={s.image} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.div key={dish.image} initial="hidden" animate="shown" exit={{ opacity: 0, x: dir * -80 }}
                transition={{ staggerChildren: 0.18, delayChildren: 0.15 }} className="mt-8 min-h-52 text-center md:text-left">
                <p className="text-3xl font-bold leading-tight md:text-5xl">
                  {dish.lines.map((line) => <motion.span key={line} variants={fly} className="block">{line}</motion.span>)}
                </p>
                <motion.h3 variants={fly} className="mt-5 text-2xl">{dish.name}</motion.h3>
                <motion.p variants={fly} className="mt-1 text-xl">${dish.price}</motion.p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}