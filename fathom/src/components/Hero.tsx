import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

// cuts away the empty transparent space around a PNG, so no hidden gap is left above the food
function useTrimmed(src: string) {
  const [result, setResult] = useState<string>();
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      const { naturalWidth: w, naturalHeight: h } = img;
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0);
      const data = ctx.getImageData(0, 0, w, h).data;
      let left = w, top = h, right = 0, bottom = 0;
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++)
          if (data[(y * w + x) * 4 + 3] > 40) {
            left = Math.min(left, x);
            right = Math.max(right, x);
            top = Math.min(top, y);
            bottom = Math.max(bottom, y);
          }
      if (right <= left || bottom <= top) return setResult(src);
      const out = document.createElement("canvas");
      out.width = right - left + 1;
      out.height = bottom - top + 1;
      out.getContext("2d")!.drawImage(canvas, -left, -top);
      setResult(out.toDataURL());
    };
    img.src = src;
  }, [src]);
  return result;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.3, once: false });
  const isVisible = reduced ? true : inView;

  const { scrollY } = useScroll();
  // slower parallax — more scroll distance for the same travel
  const textY = useTransform(scrollY, [0, 900], [0, 120]);
  const imageScale = useTransform(scrollY, [0, 900], [1, 1.10]);
  const food = useTrimmed("/images/hero.png");

  const titleHidden = { opacity: 0, scale: 0.4, filter: "blur(16px)" };
  const titleVisible = { opacity: 1, scale: 1, filter: "blur(0px)" };

  const foodHidden = { opacity: 0, y: 160 };
  const foodVisible = { opacity: 1, y: 0 };

  const cardLeftHidden = { opacity: 0, x: -60 };
  const cardLeftVisible = { opacity: 1, x: 0 };

  const cardRightHidden = { opacity: 0, x: 60 };
  const cardRightVisible = { opacity: 1, x: 0 };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_100%_0%,#3d1c06,transparent_40%),linear-gradient(#000,#000)] pb-44 pt-20 md:pb-10"
    >
      {/* side photos — centered, nudged down more on mobile */}
      {["left", "right"].map((side) => (
        <div
          key={side}
          aria-hidden
          className={`pointer-events-none absolute bottom-0 top-20 flex w-1/2 items-center ${
            side === "left" ? "left-0 justify-start" : "right-0 justify-end"
          }`}
        >
          <img
            src={`/images/hero-${side}.jpg`}
            alt=""
            className="h-auto max-h-full w-auto max-w-full translate-y-16 brightness-[.4] [mask-image:radial-gradient(closest-side,black_60%,transparent)] md:translate-y-0"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
        </div>
      ))}

      {/* warm glow behind the food */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/3 rounded-full bg-orange-600/30 blur-[100px]"
        animate={reduced ? undefined : { opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <motion.div
        initial={reduced ? false : cardLeftHidden}
        animate={isVisible ? cardLeftVisible : cardLeftHidden}
        transition={{
          duration: isVisible ? 1.2 : 0.6,
          delay: isVisible ? 1.4 : 0,
          ease: EASE,
        }}
        className="z-30 order-last mt-12 max-w-[16rem] translate-y-20 text-center text-white md:absolute md:bottom-12 md:left-8 md:mt-0 md:translate-y-0 md:text-left"
      >
        <p className="text-sm text-white/70">Flame-kissed seafood, sliced and served the moment it's ready.</p>
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] p-3 text-left backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.55),inset_0_-1px_0_rgba(255,255,255,0.08),0_4px_16px_-6px_rgba(0,0,0,0.5)]">
          {food && <img src={food} alt="" className="h-12 w-12 rounded-full bg-black/60 object-contain p-1" />}
          <div>
            <p className="font-semibold">Chef's pick</p>
            <p className="text-sm text-white/60">Torched salmon nigiri</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={reduced ? false : cardRightHidden}
        animate={isVisible ? cardRightVisible : cardRightHidden}
        transition={{
          duration: isVisible ? 1.2 : 0.6,
          delay: isVisible ? 1.7 : 0,
          ease: EASE,
        }}
        className="z-30 order-last mt-12 translate-y-20 text-center text-white md:absolute md:bottom-12 md:right-16 md:mt-0 md:translate-y-0 md:text-right"
      >
        <p className="text-sm text-white/70">Today's catch</p>
        <p className="font-display text-5xl italic text-orange-400">$18</p>
        <Link
          to="/menu"
          className="mt-3 inline-block rounded-full border border-white/30 px-6 py-2 font-semibold transition hover:bg-white hover:text-black"
        >
          View menu
        </Link>
      </motion.div>

      <motion.div style={reduced ? undefined : { y: textY }} className="relative">
        <motion.h1
          className="whitespace-nowrap font-display text-[16vw] !font-semibold leading-none text-[#f3ead9]"
          initial={reduced ? false : titleHidden}
          animate={isVisible ? titleVisible : titleHidden}
          transition={{
            duration: isVisible ? 2.4 : 0.6,
            ease: EASE,
          }}
        >
          DIVE IN
        </motion.h1>
      </motion.div>

      <motion.div
        style={reduced ? undefined : { scale: imageScale }}
        className="relative z-10 -mt-[7.5vw] flex w-full justify-center"
      >
        {food && (
          <motion.img
            src={food}
            alt="Seafood"
            className="h-auto max-h-[60svh] w-auto max-w-[86vw] md:max-w-[58vw] drop-shadow-[0_30px_40px_rgba(0,0,0,0.8)] md:min-w-[min(52vw,82svh)] md:object-contain md:object-top"
            initial={reduced ? false : foodHidden}
            animate={isVisible ? foodVisible : foodHidden}
            transition={{
              duration: isVisible ? 2 : 0.6,
              delay: isVisible ? 0.4 : 0,
              ease: EASE,
            }}
          />
        )}
      </motion.div>
    </section>
  );
}