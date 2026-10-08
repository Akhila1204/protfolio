import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import Logo from "./Logo.jsx";
import { profile } from "../data/portfolio.js";
const ext = { target: "_blank", rel: "noopener noreferrer" };
export default function Footer() {
  return (
    <footer className="footer">
      <div className="foot-brand">
        <Logo />
        <div><strong>{profile.name.toUpperCase()}</strong><span>{profile.role} · AI/ML Enthusiast · Andhra Pradesh, India</span></div>
      </div>
      <div className="socials center">
        <a href={profile.github} {...ext} aria-label="GitHub"><Github size={18} /></a>
        <a href={profile.linkedin} {...ext} aria-label="LinkedIn"><Linkedin size={18} /></a>
        <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
      </div>
      <a className="totop" href="#home">Back to top <ArrowUp size={13} /></a>
    </footer>
  );
}
