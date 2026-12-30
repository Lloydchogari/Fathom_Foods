import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";

// [name, image file in public/images]
const sets = [
  [["Salmon nigiri", "salmon-nigiri"], ["Tuna maki", "tuna-maki"], ["Prawn tempura roll", "tempura-roll"]],
  [["Dragon roll", "dragon-roll"], ["Sashimi trio", "sashimi"], ["California roll", "california-roll"]],
];

export default function SushiCards() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [stage, setStage] = useState(0); // 0 small, 1 big, 2 next three
  useMotionValueEvent(scrollYProgress, "change", (v) => setStage(v < 0.05 ? 0 : v < 0.55 ? 1 : 2));
  const big = stage > 0;
  const set = stage === 2 ? 1 : 0;

  return (
    <section ref={ref} className="h-[300vh] rounded-b-[2.5rem] bg-white text-abyss md:rounded-b-[4rem]">
      <motion.div layoutRoot className={`sticky top-0 flex h-svh flex-col overflow-hidden px-4 md:px-16 ${big ? "justify-center pt-14" : "justify-start pt-2"}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul key={set} className="mx-auto grid w-full max-w-6xl gap-3 md:grid-cols-3 md:gap-6">
            {sets[set].map(([name, file], i) => (
              <motion.li layout key={file}
                initial={{ opacity: 0, x: 120 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -120 }}
                transition={{ duration: 0.45, delay: i * 0.08, layout: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] } }}
                className={`flex overflow-hidden bg-neutral-100 ${big ? "h-[26svh] flex-col rounded-3xl p-3 md:h-[65svh]" : "h-16 items-center gap-3 rounded-2xl p-2 md:h-24"}`}>
                <motion.img layout src={`/images/${file}.jpg`} alt={name}
                  className={`rounded-xl object-contain mix-blend-multiply ${big ? "min-h-0 w-full flex-1" : "h-full w-20 md:w-24"}`} />
                <motion.h3 layout="position" className={`!font-semibold ${big ? "pt-2 text-center text-lg md:text-2xl" : "text-sm"}`}>{name}</motion.h3>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}