"use client";
import { useEffect, useState } from "react";
import { me, live, resumeUrl } from "@/app/data";

export default function Palette({ onHire }: { onHire: () => void }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const ext = (u: string) => () => window.open(u, "_blank");
  const items = [
    { t: "Go to projects", f: go("work") }, { t: "Go to experience", f: go("experience") }, { t: "Go to stack", f: go("stack") },
    { t: "Hire me", f: onHire }, { t: "Download resume", f: ext(resumeUrl) },
    { t: "Copy my email", f: () => navigator.clipboard?.writeText(me.email) },
    { t: "Open GitHub", f: ext(me.github) }, { t: "Open LinkedIn", f: ext(me.linkedin) },
    ...Object.entries(live).flatMap(([p, ls]) => ls.map((l) => ({ t: `${p}: ${l.label}`, f: ext(l.url) }))),
  ].filter((x) => x.t.toLowerCase().includes(q.toLowerCase()));
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); setQ(""); setI(0); }
      if (e.key === "Escape") setOpen(false);
    };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, []);
  const run = (n: number) => { items[n]?.f(); setOpen(false); };
  return (
    <>
      <button className="kbtn" onClick={() => setOpen(true)} aria-label="Open command menu">Ctrl K</button>
      {open && (
        <div className="scrim" onClick={() => setOpen(false)}>
          <div className="pal" role="dialog" aria-label="Command menu" onClick={(e) => e.stopPropagation()}>
            <input autoFocus placeholder="Type a command..." value={q} onChange={(e) => { setQ(e.target.value); setI(0); }}
              onKeyDown={(e) => { if (e.key === "ArrowDown") setI((i + 1) % items.length); if (e.key === "ArrowUp") setI((i - 1 + items.length) % items.length); if (e.key === "Enter") run(i); }} />
            <ul>{items.map((x, n) => <li key={x.t} className={n === i ? "on" : ""} onMouseEnter={() => setI(n)} onClick={() => run(n)}>{x.t}</li>)}{!items.length && <li>Nothing matches.</li>}</ul>
          </div>
        </div>
      )}
    </>
  );
}
