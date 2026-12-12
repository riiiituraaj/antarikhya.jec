import { ArrowUpRight, Mail, MapPin, Sparkles } from "lucide-react";

import ForumMark from "../ForumMark";

const footerGroups = [
  {
    title: "Explore",
    links: [
      ["About", "#about"],
      ["Journey", "#timeline"],
      ["Events", "#events"],
    ],
  },
  {
    title: "Discover",
    links: [
      ["Observatory", "/observatory"],
      ["Gallery", "#gallery"],
      ["Team", "#team"],
      ["Event horizon", "#horizon"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell">
        <div className="footer-main">
          <div className="footer-identity">
            <a className="footer-brand" href="#hero" aria-label="ANTARIKHYA, back to the top">
              <ForumMark />
              <span>
                <strong>ANTARIKHYA</strong>
                <small>SPACE FORUM · JEC</small>
              </span>
            </a>
            <p>
              A space forum for students curious about astronomy, astrophysics, exploration and the
              science that connects them.
            </p>
          </div>
          {footerGroups.map((group) => (
            <nav className="footer-links" aria-label={`${group.title} links`} key={group.title}>
              <h2>{group.title}</h2>
              {group.links.map(([label, href]) => (
                <a href={href} key={href}>
                  {label}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}
            </nav>
          ))}
          <div className="footer-contact">
            <h2>Visit & connect</h2>
            <p>
              <MapPin size={15} aria-hidden="true" />
              <span>
                Jorhat Engineering College
                <br />
                Jorhat, Assam 785007
              </span>
            </p>
            <a href="mailto:antarikhya@jec.ac.in">
              <Mail size={15} aria-hidden="true" />
              <span>antarikhya@jec.ac.in</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ANTARIKHYA · JORHAT ENGINEERING COLLEGE</span>
          <span className="footer-credit">
            <Sparkles size={13} aria-hidden="true" />
            <span>
              Designed &amp; Developed by <strong>Ritu Raj Bora</strong>
            </span>
          </span>
          <a href="#hero">Return to Earth ↑</a>
        </div>
      </div>
    </footer>
  );
}
