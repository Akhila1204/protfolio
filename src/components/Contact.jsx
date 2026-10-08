import { useState } from "react";
import { Mail, Phone, MapPin, Copy, Check, Send, Github, Linkedin, ArrowUpRight, Briefcase, Download, Sparkles } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { profile, hiring } from "../data/portfolio.js";
const ext = { target: "_blank", rel: "noopener noreferrer" };
function CopyBtn({ text, label }) {
  const [ok, setOk] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 1500); } catch {}
  };
  return <button className="copy" onClick={copy} aria-label={`Copy ${label}`}>{ok ? <Check size={15} /> : <Copy size={15} />}</button>;
}
export default function Contact() {
  const [status, setStatus] = useState("idle");
  const submit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const inquiry = f.get("inquiry") || "Opportunity";
    if (!profile.formspreeId) {
      const body = `Inquiry Type: ${inquiry}\n\n${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`[${inquiry}] Portfolio message from ` + f.get("name"))}&body=${encodeURIComponent(body)}`;
      return;
    }
    setStatus("sending");
    try {
      const r = await fetch(`https://formspree.io/f/${profile.formspreeId}`, { method: "POST", body: f, headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error();
      setStatus("sent"); e.currentTarget.reset();
    } catch { setStatus("error"); }
  };
  const rows = [
    [Mail, "Email", profile.email],
    [Phone, "Phone", profile.phone],
  ];
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow"><span />Open for Opportunities • Hire Me</p>
          <h2 className="big">Hire Me &amp; Let's Connect</h2>
          <p className="lede">
            Looking for a driven Software Developer or AI/ML Engineer? Here is a candidate snapshot of what I bring to your team, target roles, and how to get in touch.
          </p>
        </Reveal>

        {/* Dedicated Hire Me Candidate Banner */}
        <Reveal>
          <div className="hire-banner">
            <div className="hire-badge-row">
              <span className="live-pill"><i className="live-dot" />{hiring.status}</span>
              <div className="hire-actions">
                <a className="resume-btn" href={profile.resume} target="_blank" rel="noopener noreferrer">
                  <Download size={15} /> Download Resume
                </a>
                <a className="ghost-btn" href={`mailto:${profile.email}`}>
                  <Mail size={15} /> Email Directly
                </a>
              </div>
            </div>

            <div className="hire-intro">
              <div className="hire-title-row">
                <Sparkles size={20} className="or" />
                <h3>{hiring.headline}</h3>
              </div>
              <p>{hiring.subheadline}</p>
            </div>

            <div className="hire-grid">
              {hiring.targetRoles.map((r) => (
                <div className="hire-role-card" key={r.title}>
                  <div className="row-top">
                    <span className="tag">{r.badge}</span>
                    <Briefcase size={16} className="or" />
                  </div>
                  <h4>{r.title}</h4>
                  <p>{r.desc}</p>
                </div>
              ))}
            </div>

            <div className="hire-facts">
              {hiring.quickFacts.map((f) => (
                <div className="hire-fact" key={f.label}>
                  <span className="mono-label">{f.label}</span>
                  <strong>{f.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="contact-grid">
          <Reveal className="c-left">
            <div className="contact-card-header">
              <h3>Direct Channels</h3>
              <p className="muted">Feel free to connect or schedule a discussion directly.</p>
            </div>
            {rows.map(([I, l, v]) => (
              <div className="card c-row" key={l}>
                <div className="ibox sm"><I size={18} /></div>
                <div><span className="mono-label">{l}</span><strong>{v}</strong></div>
                <CopyBtn text={v} label={l} />
              </div>
            ))}
            <div className="card c-row">
              <div className="ibox sm"><MapPin size={18} /></div>
              <div><span className="mono-label">Location</span><strong>{profile.location}</strong></div>
            </div>
            <div className="card profiles">
              <span className="mono-label">Professional Profiles</span>
              <a href={profile.linkedin} {...ext}><Linkedin size={15} /> LinkedIn <ArrowUpRight size={14} /></a>
              <a href={profile.github} {...ext}><Github size={15} /> GitHub <ArrowUpRight size={14} /></a>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <form className="card form" onSubmit={submit}>
              <div className="form-head">
                <div>
                  <h3>Send an Inquiry</h3>
                  <p className="muted">
                    {profile.formspreeId
                      ? `Delivered straight to ${profile.name.split(" ")[0]} via Formspree.`
                      : "Directly opens your email client with structured message parameters."}
                  </p>
                </div>
              </div>

              <label>
                Opportunity / Inquiry Type
                <select name="inquiry" className="inquiry-select" defaultValue="Full-Time SDE / AI Role">
                  <option value="Full-Time SDE / AI Role">Full-Time Software Engineer / AI Role</option>
                  <option value="Internship Offer">Internship Opportunity</option>
                  <option value="Python / Web Project">Python / Full-Stack Project Collaboration</option>
                  <option value="General Inquiry">General Networking / Other</option>
                </select>
              </label>

              <div className="two-f">
                <label>Your Name *<input name="name" required placeholder="e.g. Alex Smith" /></label>
                <label>Your Email *<input name="email" type="email" required placeholder="e.g. alex@company.com" /></label>
              </div>

              <label>Message *<textarea name="message" required rows="4" placeholder={`Hello ${profile.name.split(" ")[0]}, we would love to discuss an opportunity...`} /></label>
              <button className="send" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send Message"} <Send size={15} /></button>
              {status === "sent" && <p className="ok" role="status">Thanks! Your message was sent.</p>}
              {status === "error" && <p className="err" role="alert">Something went wrong. Please email me directly instead.</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
