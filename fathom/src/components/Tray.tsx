import { useEffect, useRef } from "react";

export default function Tray() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const start = () => {
      try { video.currentTime = 0; } catch {}
      video.play().catch(() => {});
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
        else video.pause();
      },
      { threshold: 0.4 }
    );

    io.observe(section);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white text-abyss"
    >
      <div className="mx-auto grid min-h-svh max-w-6xl items-center gap-10 px-6 py-24 md:grid-cols-2 md:gap-16 md:px-16 md:py-0">
        {/* Copy — left column */}
        <div className="order-2 text-center md:order-1 md:text-left">
          <h2 className="text-5xl md:text-7xl">The sharing tray</h2>
          <p className="mt-4 text-lg text-abyss/70">
            A bit of everything from the sea, made for the middle of the table.
          </p>
          <p className="mt-4 text-2xl text-[#c2452b]">$95 for four</p>
        </div>

        {/* Video — right column */}
        <div className="order-1 flex justify-center md:order-2 md:justify-end">
          <video
            ref={videoRef}
            src="/videos/tray.mp4"
            poster="/images/roll.jpg"
            muted
            playsInline
            preload="auto"
            className="aspect-square w-full max-w-[560px] object-fit"
            />
        </div>
      </div>
    </section>
  );
}