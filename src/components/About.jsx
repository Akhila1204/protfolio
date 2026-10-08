import { MapPin } from "lucide-react";
import Reveal from "./Reveal.jsx";
import Icon from "./Icons.jsx";
import { about, profile } from "../data/portfolio.js";
export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow"><span />About Me</p>
          <h2>My Story &amp; Background</h2>
          <div className="card about">
            <p className="about-text">{about.summary}</p>
            <p className="loc"><MapPin size={16} /> {profile.location.replace(", India", "")}</p>
            <div className="hl-grid">
              {about.highlights.map((h) => (
                <div className="hl" key={h.title}>
                  <h3><Icon name={h.icon} size={18} /> {h.title}</h3>
                  <p>{h.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
