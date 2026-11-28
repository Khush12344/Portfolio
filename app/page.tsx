"use client";
import { useState } from "react";
import Ridge from "@/components/Ridge";
import Palette from "@/components/Palette";
import { Drawer, HireForm } from "@/components/Hire";
import { me, jobs, projects, stack, education, certs, live, resumeUrl, type Project } from "./data";

function Tilt({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const move = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -8}deg`);
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`);
  };
  const leave = (e: React.MouseEvent<HTMLElement>) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); };
  return <article className={`tilt ${className}`} onMouseMove={move} onMouseLeave={leave}>{children}</article>;
}

function ProjectCard({ p }: { p: Project }) {
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<"front" | "back">("front");
  const [step, setStep] = useState(0);
  return (
    <Tilt className={open ? "open" : ""}>
      <header onClick={() => setOpen(!open)} role="button" tabIndex={0} aria-expanded={open} onKeyDown={(e) => e.key === "Enter" && setOpen(!open)}>
        <span className="when">{p.when}</span>
        <h3>{p.name}</h3>
        <p className="tag">{p.tag}</p>
        <p>{p.summary}</p>
        <div className="chips">{p.stack.map((s) => <i key={s}>{s}</i>)}</div>
        <span className="hint">{open ? "Close" : "Open the project"}</span>
      </header>
      {live[p.name] && <div className="links">{live[p.name].map((l) => <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label}</a>)}</div>}
      {open && (
        <div className="detail">
          <div className="seg">
            <button className={side === "front" ? "on" : ""} onClick={() => setSide("front")}>What you see</button>
            <button className={side === "back" ? "on" : ""} onClick={() => setSide("back")}>What runs behind it</button>
          </div>
          <ul>{(side === "front" ? p.frontend : p.backend).map((x) => <li key={x}>{x}</li>)}{side === "front" && !p.frontend.length && <li>No interface: this one is all model work.</li>}</ul>
          {side === "back" && p.flow && (
            <div className="flow">
              <div className="steps">{p.flow.map((f, i) => <button key={f} className={i <= step ? "on" : ""} onClick={() => setStep(i)} aria-label={`Step ${i + 1}`}>{i + 1}</button>)}</div>
              <p><b>Step {step + 1}:</b> {p.flow[step]}</p>
            </div>
          )}
        </div>
      )}
    </Tilt>
  );
}

export default function Page() {
  const [layer, setLayer] = useState<string>("All");
  const [job, setJob] = useState(0);
  const [hire, setHire] = useState(false);
  const layers = ["All", ...Object.keys(stack)];
  return (
    <main>
      <nav><b>KTM</b>{["work", "experience", "stack", "contact"].map((s) => <a key={s} href={`#${s}`}>{s}</a>)}<button className="navhire" onClick={() => setHire(true)}>Hire me</button></nav>

      <section className="hero">
        <Ridge />
        <div className="terrain-hint" aria-hidden="true">🗺️ Move over the terrain · Click to drop patrol waypoints</div>
        <div className="heroText">
          <p className="small">Move over the terrain. Click to drop patrol waypoints.</p>
          <h1>{me.name}</h1>
          <p className="lead">{me.role}. {me.tagline}</p>
          <div className="row">
            <a className="btn" href="#work">See the projects</a>
            <button className="btn hirebtn" onClick={() => setHire(true)}>Hire me</button>
            <a className="btn ghost" href={resumeUrl} target="_blank" rel="noreferrer">Resume</a>
            <a className="btn ghost" href={me.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </section>

      <section className="about">
        {me.photo ? <img src={me.photo} alt={me.name} className="photo" /> : <div className="photo ph" aria-label="Photo placeholder">KT</div>}
        <div><h2>About</h2><p>{me.about}</p>
          <dl className="facts"><div><dt>Experience</dt><dd>2 years</dd></div><div><dt>Now at</dt><dd>Aranya Bhavan, Bangalore</dd></div><div><dt>Projects</dt><dd>5 shipped</dd></div></dl>
        </div>
      </section>

      <section id="work"><h2>Projects</h2><div className="grid">{projects.map((p) => <ProjectCard key={p.name} p={p} />)}</div></section>

      <section id="experience"><h2>Experience</h2>
        <div className="exp">
          <div className="tabs">{jobs.map((j, i) => <button key={j.org} className={i === job ? "on" : ""} onClick={() => setJob(i)}><b>{j.title}</b><span>{j.when}</span></button>)}</div>
          <div className="panel"><h3>{jobs[job].org}</h3><ul>{jobs[job].points.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      </section>

      <section id="stack"><h2>Stack</h2>
        <div className="chips big">{layers.map((l) => <button key={l} className={layer === l ? "on" : ""} onClick={() => setLayer(l)}>{l}</button>)}</div>
        <div className="skills">
          {Object.entries(stack).map(([k, v]) => (layer === "All" || layer === k) && v.map((s) => <span key={k + s} title={k}>{s}</span>))}
        </div>
      </section>

      <section className="edu"><div><h2>Education</h2>{education.map((e) => <p key={e[0]}><b>{e[0]}</b><br />{e[1]} · {e[2]} · {e[3]}</p>)}</div>
        <div><h2>Certificates</h2><ul>{certs.map((c) => <li key={c}>{c}</li>)}</ul></div></section>

      <section id="contact" className="contact"><h2>Let&apos;s talk</h2>
        <p>Open to full-stack roles and interesting field-tech problems. Send a message here and it reaches my inbox.</p>
        <HireForm />
        <div className="row"><a className="btn" href={`mailto:${me.email}`}>{me.email}</a><a className="btn ghost" href={`tel:${me.phone}`}>{me.phone}</a><a className="btn ghost" href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div>
      </section>
      <Palette onHire={() => setHire(true)} />
      <Drawer open={hire} onClose={() => setHire(false)} />
      <footer>© 2026 {me.name}. Built with Next.js.</footer>
    </main>
  );
}
