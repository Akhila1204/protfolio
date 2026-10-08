import { profile } from "../data/portfolio.js";
import Socials from "./Socials.jsx";
export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap hero-in">
        <div className="hero-text">
          <span className="pill"><i className="dot" />{profile.badge}</span>
          <p className="eyebrow-wide">My name is</p>
          <h1><span>{profile.firstLine}</span> <span>{profile.secondLine}</span></h1>
          <p className="role">I am a <em>{profile.role}</em></p>
          <p className="lead">{profile.subtitle}</p>
          <div className="ulinks">
            <a href="#about">About Me</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Hire Me</a>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer">View Resume</a>
          </div>
          <Socials />
        </div>
        <div className="photo-wrap">
          <div className="glow" />
          <img className="photo" src={profile.photo} alt={`Portrait of ${profile.name}`} width="900" height="1200" />
        </div>
      </div>
    </section>
  );
}
