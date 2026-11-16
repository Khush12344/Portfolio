"use client";
import { useEffect, useState } from "react";
import { me, web3formsKey } from "@/app/data";

export function HireForm({ onDone }: { onDone?: () => void }) {
  const [st, setSt] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (f.botcheck) return;
    if (web3formsKey === "YOUR_ACCESS_KEY") {
      const body = `Hi Khushwanth,\n\n${f.message}\n\nType: ${f.type}\nTimeline: ${f.timeline}\nFrom: ${f.name} (${f.email})`;
      location.href = `mailto:${me.email}?subject=${encodeURIComponent(`Portfolio: ${f.type} from ${f.name}`)}&body=${encodeURIComponent(body)}`;
      return;
    }
    setSt("sending");
    try {
      const r = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: web3formsKey, subject: `Portfolio: ${f.type} from ${f.name}`, from_name: f.name, name: f.name, email: f.email, type: f.type, timeline: f.timeline, message: f.message }) });
      const j = await r.json(); setSt(j.success ? "sent" : "error"); if (j.success) onDone?.();
    } catch { setSt("error"); }
  };
  if (st === "sent") return <div className="sent"><h3>Message sent</h3><p>Thanks. I will reply to your email soon.</p></div>;
  return (
    <form className="hf" onSubmit={submit}>
      <input name="botcheck" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <label>Your name<input name="name" required /></label>
      <label>Your email<input name="email" type="email" required /></label>
      <label>What is this about?
        <select name="type"><option>Full-time role</option><option>Freelance project</option><option>Collaboration</option><option>Just saying hi</option></select></label>
      <label>Timeline<input name="timeline" placeholder="e.g. starting next month" /></label>
      <label className="wide">Message<textarea name="message" rows={4} required /></label>
      <button className="btn" disabled={st === "sending"}>{st === "sending" ? "Sending..." : "Send message"}</button>
      {st === "error" && <p className="err">It did not send. Email me directly at {me.email}.</p>}
    </form>
  );
}

export function Drawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && onClose(); addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, [onClose]);
  if (!open) return null;
  return (
    <div className="scrim" onClick={onClose}>
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Hire me" onClick={(e) => e.stopPropagation()}>
        <button className="x" onClick={onClose} aria-label="Close">Close</button>
        <h2>Hire me</h2><p>Tell me what you need. This goes straight to my inbox.</p>
        <HireForm />
      </aside>
    </div>
  );
}
