import { motion } from "motion/react";
import { useEffect, useRef } from "react";

export default function Tray() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.currentTime = 0;
          video.play().catch(() => {});
        } else video.pause();
      },
      { threshold: 0.4 }
    );

    io.observe(section);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative flex min-h-svh items-center overflow-hidden bg-[#0a1a45] text-white">
      <video
        ref={videoRef}
        src="/videos/tray.mp4"
        poster="/images/roll.jpg"
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-[#0a1a45]/80 via-[#081536]/60 to-[#03060f]/80" />

      {/* soft fade from the aqua screen above */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-[#8fd6d3] via-[#2f6f8f]/60 to-transparent" />

      {/* floating text */}
      <motion.div
        className="relative mx-auto w-full max-w-6xl px-6 py-24 text-center md:px-16 md:text-left"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.4 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mx-auto max-w-md [text-shadow:0_2px_20px_rgba(0,0,0,0.8)] md:mx-0">
          <h2 className="text-5xl md:text-7xl">The Best sharing tray</h2>
          <p className="mt-4 text-lg text-white/80">
            A bit of everything from the sea, made for the middle of the table.
          </p>
          <p className="mt-4 text-2xl text-orange-400">$95 for four</p>
        </div>
      </motion.div>
    </section>
  );
}