import { useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import Reveal from "./Reveal.jsx";
import CoverArt from "./CoverArt.jsx";
import { projects } from "../data/portfolio.js";
const ext = { target: "_blank", rel: "noopener noreferrer" };
export default function Projects() {
  const [sel, setSel] = useState(null);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && setSel(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  useEffect(() => { document.body.style.overflow = sel ? "hidden" : ""; }, [sel]);
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <Reveal><p className="eyebrow"><span />Featured Works</p><h2 className="big">My Projects</h2></Reveal>
        <div className="grid two">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <article className="card project">
                <div className="cover">{p.image ? <img src={p.image} alt={`${p.title} screenshot`} style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined} /> : <CoverArt kind={p.cover} />}</div>
                <div className="p-body">
                  <div className="meta"><span className="tag">{p.category}</span></div>
                  <h3>{p.title}</h3>
                  <p className="sub">{p.subtitle}</p>
                  <p>{p.description}</p>
                  <ul className="chips">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                  <div className="p-foot">
                    {p.demo ? <a className="orange-link" href={p.demo} {...ext}>View Live <ArrowRight size={14} /></a>
                      : p.repo ? <a className="orange-link" href={p.repo} {...ext}>View Code <ArrowRight size={14} /></a> : <span />}
                    <button className="plain-btn" onClick={() => setSel(p)}>Overview</button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
      {sel && (
        <div className="overlay" onClick={() => setSel(null)}>
          <div className="modal" role="dialog" aria-modal="true" aria-label={sel.title} onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setSel(null)} aria-label="Close details"><X size={18} /></button>
            <span className="tag">{sel.category}</span>
            <h3>{sel.title}</h3>
            {sel.image && (
              <div className="modal-cover">
                <img src={sel.image} alt={`${sel.title} preview`} />
              </div>
            )}
            <p>{sel.description}</p>
            <h4>What I built</h4>
            <ul className="check">{sel.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <h4>Technologies</h4>
            <ul className="chips">{sel.tech.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="p-foot">
              {sel.demo && <a className="orange-link" href={sel.demo} {...ext}>View Live <ArrowRight size={14} /></a>}
              {sel.repo && <a className="orange-link" href={sel.repo} {...ext}>View Code <ArrowRight size={14} /></a>}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
