import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo.jsx";
const links = [
  ["Home", "home"], ["Services", "services"], ["About Me", "about"],
  ["Projects", "projects"], ["Experience", "experience"], ["Contact Me", "contact"],
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      let cur = "home";
      for (const [, id] of links) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) cur = id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="wrap nav-in">
        <a href="#home" aria-label="Home"><Logo /></a>
        <nav id="menu" className={open ? "open" : ""} aria-label="Main">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={active === id ? "active" : ""} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="hire m-only" href="#contact" onClick={() => setOpen(false)}>Hire Me</a>
        </nav>
        <a className="hire d-only" href="#contact">Hire Me</a>
        <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
