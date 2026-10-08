import Reveal from "./Reveal.jsx";
import Icon from "./Icons.jsx";
import { services } from "../data/portfolio.js";
export default function Services() {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <Reveal><h2 className="big">I'm Specialized In</h2></Reveal>
        <div className="stack">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 70}>
              <article className="card service">
                <div className="svc-icon"><div className="ibox"><Icon name={s.icon} size={26} /></div><span className="num">{String(i + 1).padStart(2, "0")}</span></div>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <ul className="chips">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
