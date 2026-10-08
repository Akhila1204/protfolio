import { useState } from "react";
import { Briefcase, Award, GraduationCap, Calendar, Building2, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { internships, certifications, education } from "../data/portfolio.js";
const tabs = [["all", "All Journey"], ["intern", "Internship Experience"], ["cert", "Certifications"], ["edu", "Education"]];
export default function Journey() {
  const [tab, setTab] = useState("all");
  const show = (k) => tab === "all" || tab === k;
  return (
    <section id="experience" className="section">
      <div className="wrap narrow">
        <Reveal>
          <div className="j-head">
            <div><p className="eyebrow"><span />Career Journey</p><h2>Experience &amp; Certifications</h2></div>
            <div className="tabs" role="tablist" aria-label="Filter journey">
              {tabs.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>)}
            </div>
          </div>
        </Reveal>
        {show("intern") && (
          <div className="block">
            <h3 className="blk-title"><Briefcase size={18} /> Internship Experience</h3>
            {internships.map((e) => (
              <div className="card intern" key={e.role}>
                <div className="row-top"><span className="tag">{e.badge}</span><span className="date"><Calendar size={13} /> {e.period}</span></div>
                <h4>{e.role}</h4>
                <p className="muted"><Building2 size={13} /> {e.org} <i>•</i> {e.mode}</p>
                <ul className="check">{e.points.map((p) => <li key={p}><CheckCircle2 size={15} />{p}</li>)}</ul>
                <ul className="chips">{e.tech.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            ))}
          </div>
        )}
        {show("cert") && (
          <div className="block">
            <h3 className="blk-title"><Award size={18} /> Professional Certifications</h3>
            <div className="grid three">
              {certifications.map((c) => (
                <div className="card cert" key={c.title}>
                  <div className="row-top"><Award size={18} className="or" /><span className="mono">{c.year}</span></div>
                  <h4>{c.title}</h4>
                  <p className="muted">{c.issuer}</p>
                  <span className="tag">{c.tag}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {show("edu") && (
          <div className="block">
            <h3 className="blk-title"><GraduationCap size={18} /> Education</h3>
            <div className="grid three">
              {education.map((e) => (
                <div className="card edu" key={e.title}>
                  <div className="row-top"><span className="mono">{e.period}</span><span className="tag">{e.score}</span></div>
                  <h4>{e.title}</h4>
                  <p className="muted">{e.school}</p>
                  <ul className="check">{e.points.map((p) => <li key={p}><CheckCircle2 size={13} />{p}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
