import { useLenis } from "lenis/react";
import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

const ribbon = ["Rock oysters", "Grilled prawns", "Salmon nigiri", "Butter lobster", "King crab", "Seared scallops"];
const stack = ["React", "TypeScript", "Tailwind CSS", "Motion", "Lenis", "Vite"];
const ease = [0.16, 1, 0.3, 1] as const;

// slides its content in when scrolled into view, and back out when it leaves (every time)
function Reveal({ children, x = 0, y = 50, delay = 0, className = "" }: { children: ReactNode; x?: number; y?: number; delay?: number; className?: string }) {
  const variants: Variants = {
    hidden: { opacity: 0, x, y, transition: { duration: 0.5 } },
    shown: { opacity: 1, x: 0, y: 0, transition: { duration: 1, delay, ease } },
  };
  return (
    <motion.div className={className} variants={variants} initial="hidden" whileInView="shown" viewport={{ amount: 0.3 }}>
      {children}
    </motion.div>
  );
}

export default function Footer() {
  const lenis = useLenis();
  return (
    <footer className="relative isolate overflow-hidden bg-black text-[#f3ead9]">
      {/* short blend from the video above into black */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-20 bg-[linear-gradient(to_bottom,#07091a,#000)]" />

      {/* endless ribbon: the list is repeated so the loop has no seam */}
      <div aria-hidden className="overflow-hidden py-3">
        <div style={{ animationDuration: "90s" }} className="wave flex w-max whitespace-nowrap font-display text-sm italic sm:text-base md:text-xl">
          {[...ribbon, ...ribbon, ...ribbon, ...ribbon].map((name, i) => (
            <span key={i} className="px-3 sm:px-6">{name}<span className="pl-6 text-orange-400 sm:pl-12">✦</span></span>
          ))}
        </div>
        {/* faint burnt-orange glow in the top right corner */}
<       div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_100%_100%,#2a1304,transparent_35%)]" />
      </div>

      <div className="relative">
        {/* still background image */}
        <img src="/images/plate.png" alt="" aria-hidden
          className="pointer-events-none absolute inset-0 m-auto h-auto max-h-[80%] w-[min(110vw,44rem)] max-w-full object-contain opacity-40 brightness-50 [mask-image:radial-gradient(closest-side,black_50%,transparent)]" />

        <div className="relative px-5 pt-16 text-center sm:px-8 md:pt-24 [@media(max-height:500px)]:!pt-8">
          <Reveal>
            <p className="mx-auto max-w-xl text-lg text-white/70 sm:text-xl md:text-2xl">
              You’ve reached the seabed. A front-end concept, built for the love of motion.
            </p>
          </Reveal>

          <div className="mx-auto mt-8 flex max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
            <Reveal x={-60} y={0} className="flex flex-col">
              <a href="https://github.com/Lloydchogari/Fathom_Foods" target="_blank" rel="noreferrer"
                className="rounded-full bg-[#f3ead9] px-7 py-3 font-semibold text-black transition hover:scale-105">View the code</a>
            </Reveal>
            <Reveal x={60} y={0} delay={0.1} className="flex flex-col">
              <button onClick={() => lenis?.scrollTo(0, { duration: 2.5 })}
                className="rounded-full border border-white/30 px-7 py-3 font-semibold transition hover:bg-white hover:text-black">Back to the surface</button>
            </Reveal>
          </div>

          <ul className="mt-10 flex flex-wrap justify-center gap-2 text-xs text-white/60 sm:text-sm md:mt-12">
            {stack.map((s, i) => (
              <li key={s}>
                <Reveal y={30} delay={i * 0.08}>
                  <span className="block rounded-full border border-white/15 px-4 py-1">{s}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        {/* script signature, written from left to right */}
        <style>{`@import url("https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap");`}</style>
        <motion.div className="relative px-5 pb-8 pt-10 text-center md:pb-10 md:pt-16 [@media(max-height:500px)]:!pt-6"
          initial="hidden" whileInView="shown" viewport={{ amount: 0.5 }}>
          <motion.p
            variants={{
              hidden: { clipPath: "inset(-20% 100% -20% 0)", transition: { duration: 0.6 } },
              shown: { clipPath: "inset(-20% 0% -20% 0)", transition: { duration: 2.2, ease: "easeInOut" } },
            }}
            className="inline-block px-4 py-2 text-[clamp(4rem,20vw,8rem)] leading-tight [font-family:'Great_Vibes',cursive] [@media(max-height:500px)]:!text-6xl">
            Fathom
          </motion.p>
        </motion.div>
      </div>

      <div className="relative border-t border-white/10 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-center text-xs text-white/50 sm:text-sm">
        <Reveal y={16}>Designed and built by Lloyd Chogari, {new Date().getFullYear()}</Reveal>
      </div>
    </footer>
  );
}