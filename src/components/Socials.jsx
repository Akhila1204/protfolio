import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { profile } from "../data/portfolio.js";
const ext = { target: "_blank", rel: "noopener noreferrer" };
export default function Socials() {
  return (
    <div className="socials">
      <a href={profile.github} {...ext} aria-label="GitHub"><Github size={20} /></a>
      <a href={profile.linkedin} {...ext} aria-label="LinkedIn"><Linkedin size={20} /></a>
      <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={20} /></a>
      <a href={`tel:${profile.phone.replace(/\s/g, "")}`} aria-label="Phone"><Phone size={20} /></a>
    </div>
  );
}
