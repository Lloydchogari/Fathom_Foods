import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { dishes } from "../data";

const filters = ["All", "Shallows", "Reef", "Deep"] as const;

export default function Menu() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  return (
    <section className="mx-auto min-h-svh max-w-3xl px-6 py-32">
      <h1 className="text-6xl md:text-8xl">Menu</h1>
      <div className="mt-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button key={f} aria-pressed={f === filter} onClick={() => setFilter(f)}
            className={`rounded-full border border-foam/30 px-5 py-2 ${f === filter ? "bg-foam text-abyss" : ""}`}>{f}</button>
        ))}
      </div>
      <ul className="mt-10">
        <AnimatePresence mode="popLayout">
          {dishes.filter((d) => filter === "All" || d.zone === filter).map((d) => (
            <motion.li layout key={d.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex justify-between gap-4 border-b border-foam/15 py-6">
              <div><h2 className="text-2xl">{d.name}</h2><p className="text-foam/70">{d.note}</p></div>
              <span className="text-coral">${d.price}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}
