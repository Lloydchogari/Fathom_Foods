import { FormEvent, useState } from "react";

const field = "w-full rounded-lg border border-foam/25 bg-white/5 px-4 py-3 [color-scheme:dark]";

export default function Reserve() {
  const [name, setName] = useState("");
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  return (
    <section id="reserve" className="relative overflow-hidden px-6 py-32">
      {Array.from({ length: 14 }, (_, i) => (
        <span key={i} aria-hidden className="bubble absolute bottom-0 rounded-full border border-glow/40"
          style={{ left: `${(i * 37) % 100}%`, width: 6 + (i % 4) * 4, height: 6 + (i % 4) * 4, animationDuration: `${8 + (i % 5) * 2}s`, animationDelay: `${-i}s` }} />
      ))}
      <div className="relative mx-auto max-w-md text-center">
        <h2 className="text-5xl">Reserve a table</h2>
        {sent ? (
          <p role="status" className="mt-8 text-glow">Thanks, {name}. This is a demo, so no booking was sent.</p>
        ) : (
          <form onSubmit={submit} className="mt-8 space-y-4 text-left">
            <label className="block">Name<input required value={name} onChange={(e) => setName(e.target.value)} className={field} /></label>
            <label className="block">Date<input required type="date" min={new Date().toLocaleDateString("en-CA")} className={field} /></label>
            <label className="block">Guests<input required type="number" min={1} max={12} defaultValue={2} className={field} /></label>
            <button className="w-full rounded-full bg-coral py-3 font-semibold text-abyss">Reserve a table</button>
          </form>
        )}
      </div>
    </section>
  );
}
