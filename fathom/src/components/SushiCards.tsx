import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";


const sets = [
  [["Salmon nigiri", "salmon-nigiri"], ["Tuna maki", "tuna-maki"], ["Prawn tempura roll", "tempura-roll"]],
  [["Dragon roll", "dragon-roll"], ["Sashimi trio", "sashimi"], ["California roll", "california-roll"]],
];

export default function SushiCards() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const { scrollYProgress: entry } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const [stage, setStage] = useState(0); // 0 small, 1 big, 2 next three
  const update = () => {
    const v = scrollYProgress.get();
    // phones: grow while the section is still arriving, so no blank screen shows
    const grow = window.innerWidth < 768 ? entry.get() > 0.35 : v > 0.05;
    setStage(v >= 0.55 ? 2 : grow ? 1 : 0);
  };
  useMotionValueEvent(scrollYProgress, "change", update);
  useMotionValueEvent(entry, "change", update);
  const big = stage > 0;
  const set = stage === 2 ? 1 : 0;

  return (
    <section ref={ref} className="h-[300vh] bg-white text-abyss">
      <motion.div layoutRoot className={`sticky top-0 flex h-svh flex-col overflow-hidden px-4 md:px-16 ${big ? "justify-start pt-[4.5rem] md:justify-center md:pt-14" : "justify-start pt-2"}`}>
        <motion.div aria-hidden className="absolute inset-x-0 bottom-0 top-[9rem] overflow-hidden bg-[#801212] md:hidden"
          initial={false} animate={{ y: big ? "110%" : "0%" }} transition={{ duration: 1.3, ease: [0.4, 0, 0.2, 1] }}>
          <img src="/images/lobster.png" alt="" className="mx-auto mt-6 w-[90%] object-contain" />
        </motion.div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul key={set} className={`mx-auto grid w-full max-w-6xl md:grid-cols-3 md:gap-6 md:bg-transparent md:p-0 ${big ? "grid-cols-1 gap-3" : "grid-cols-3 gap-1 rounded-3xl bg-neutral-100 p-2"}`}>
            {sets[set].map(([name, file], i) => (
              <motion.li layout key={file}
                initial={{ opacity: 0, x: 120 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -120 }}
                transition={{ duration: 0.8, delay: i * 0.12, layout: { duration: 1.3, ease: [0.4, 0, 0.2, 1] } }}
                className={`flex overflow-hidden md:bg-neutral-100 ${big ? "h-[26svh] flex-col rounded-3xl bg-neutral-100 p-3 md:h-[65svh]" : "h-24 items-center justify-center rounded-2xl p-1 md:justify-start md:gap-3 md:p-2"}`}>
                <motion.img layout src={`/images/${file}.jpg`} alt={name}
                  className={`rounded-xl object-contain mix-blend-multiply ${big ? "min-h-0 w-full flex-1" : "h-full w-full md:w-24"}`} />
                <motion.h3 layout="position" className={`!font-semibold ${big ? "pt-2 text-center text-lg md:text-2xl" : "hidden text-sm md:block"}`}>{name}</motion.h3>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}