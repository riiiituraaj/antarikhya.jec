import { ArrowDown, ArrowRight, ArrowUpRight, Orbit } from "lucide-react";

export default function LunarJourney() {
  return (
    <section
      className="hero-section story-chapter"
      id="hero"
      aria-labelledby="hero-title"
    >
      <div className="hero-shell section-shell">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span aria-hidden="true" /> Antarikhya · JEC
          </p>
          <h1 className="hero-title" id="hero-title">
            <span>Beyond the</span>
            <em>known.</em>
          </h1>
          <p className="hero-description">
            The Space Forum of Jorhat Engineering College. A student-led
            community for astronomy, space science and exploration.
          </p>
          <div className="hero-actions">
            <a className="action-link action-link--primary" href="#about">
              Begin the journey <ArrowRight size={17} />
            </a>
            <a className="action-link action-link--quiet" href="/observatory">
              <Orbit size={18} /> Open observatory
            </a>
          </div>
        </div>
        <a className="earth-annotation" href="/observatory?body=earth">
          <span className="annotation-line" aria-hidden="true" />
          <span>
            <small>Earth orbit</small>
            <strong>
              The home planet <ArrowUpRight size={13} />
            </strong>
          </span>
        </a>
        <div className="hero-foot">
          <a className="descent-link" href="#about">
            <i>
              <ArrowDown size={16} />
            </i>
            <span>Scroll to explore</span>
          </a>
          <nav className="chapter-track" aria-label="Celestial chapters">
            <a href="#about">
              <i />
              Earth
            </a>
            <a href="#timeline">
              <i />
              Moon
            </a>
            <a href="#events">
              <i />
              Saturn
            </a>
          </nav>
        </div>
      </div>
    </section>
  );
}
