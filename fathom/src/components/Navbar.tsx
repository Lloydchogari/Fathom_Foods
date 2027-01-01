import { motion } from "motion/react";
import { NavLink } from "react-router-dom";

// liquid glass: blur and boost what's behind, with light catching the edges
const glass = "border border-white/15 bg-[linear-gradient(135deg,rgba(255,255,255,0.16),rgba(0,0,0,0.22)_35%,rgba(0,0,0,0.22)_70%,rgba(255,255,255,0.1))] shadow-[inset_2px_2px_2px_-1px_rgba(255,255,255,0.45),inset_-2px_-2px_2px_-1px_rgba(255,255,255,0.3),inset_0_0_10px_rgba(255,255,255,0.1),0_10px_30px_rgba(0,0,0,0.3)] [text-shadow:0_1px_4px_rgba(0,0,0,0.6)]";

// only Chromium browsers can bend the backdrop with an SVG filter; others get a clear blur
const bends = /Chrome\//.test(navigator.userAgent);
const blur = bends ? "blur(2px) url(#liquid) saturate(1.8)" : "blur(10px) saturate(2)";
const water = { backdropFilter: blur, WebkitBackdropFilter: blur };

const links = [["/", "Dive"], ["/menu", "Menu"], ["/story", "Story"]];

export default function Navbar() {
  return (
    <motion.header layoutRoot className="fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-3 sm:grid sm:grid-cols-[1fr_auto_1fr] px-4 py-3 text-white md:px-10">
      <svg aria-hidden className="absolute h-0 w-0">
        <filter id="liquid" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="1" seed="7" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
          <feDisplacementMap in="SourceGraphic" in2="soft" scale="45" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <NavLink to="/" style={water} className={`justify-self-start rounded-full px-4 py-1.5 [font-family:'Great_Vibes',cursive] text-2xl leading-none md:text-2xl ${glass}`}>Fathom</NavLink>

      <motion.nav style={water} whileHover={{ scale: 1.04 }} whileTap={{ scaleX: 1.08, scaleY: 0.92 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}
        className={`flex gap-1 rounded-full p-1 text-sm ${glass}`}>
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} className="relative rounded-full px-3 py-1.5 md:px-5">
            {({ isActive }) => (
              <>
                {isActive && <motion.span layoutId="pill" className="absolute inset-0 rounded-full border border-white/40 bg-white/25 shadow-[inset_0_1px_2px_rgba(255,255,255,0.8)]" transition={{ type: "spring", stiffness: 350, damping: 30 }} />}
                <span className={`relative ${isActive ? "font-semibold" : "hover:opacity-70"}`}>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </motion.nav>

      <motion.a href="https://github.com/Lloydchogari/Fathom_Foods" target="_blank" rel="noreferrer" style={water} whileHover={{ scale: 1.08 }} whileTap={{ scaleX: 1.15, scaleY: 0.85 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}
        className={`hidden justify-self-end rounded-full px-5 py-2 text-sm font-semibold sm:block ${glass}`}>
        GitHub
      </motion.a>
    </motion.header>
  );
}