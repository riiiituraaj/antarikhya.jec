import {
  ArrowUpRight,
  ArrowUp,
  Orbit,
  Mail,
  Telescope,
  BookOpen,
  Sparkles,
} from "lucide-react";
import { aboutCards } from "@/data/about";
import { events } from "@/data/events";
import Spacecraft from "@/components/home/Spacecraft";
import GalleryExperience from "@/components/home/GalleryExperience";
import { History, Team } from "./Maps";
import { enquire, email, issues } from "./content";
import ForumMark from "@/components/layout/ForumMark";
const activities = [
  [
    "2026",
    "OpenRocket workshop",
    "An introduction to rocket design and simulation.",
  ],
  [
    "2025 & 2026",
    "Space Day quiz",
    "A test of our knowledge of space science.",
  ],
  [
    "2025",
    "Technovus",
    "A science exhibition and astronomy activities at JEC’s annual technical festival.",
  ],
  ...events.slice(0, 2).map((e) => [e.date, e.title, e.category]),
  ["2024", "Planetarium visit", "Taking astronomy beyond the classroom."],
];
export default function Story() {
  return (
    <>
      <section id="about" className="chapter left">
        <div className="reading">
          <div className="label">01 &nbsp; / &nbsp; The blue world</div>
          <h2>
            It starts with
            <br />
            looking up.
          </h2>
          <p>
            We’re Antarikhya–JEC, the Space Forum of Jorhat Engineering College.
            Since 2019, students have come together here to watch the sky, share
            discoveries and turn questions into experiments.
          </p>
          <details>
            <summary>Mission, vision &amp; research</summary>
            {aboutCards.map((c) => (
              <p key={c.title}>
                <strong>{c.title}</strong> · {c.description}
              </p>
            ))}
          </details>
          <button className="glass cta" data-open="earth">
            <Orbit />
            Explore Earth
            <ArrowUpRight />
          </button>
        </div>
      </section>
      <section id="selene" className="chapter right">
        <div className="reading">
          <div className="label">02 &nbsp; / &nbsp; Selene</div>
          <h2>
            The silent
            <br />
            world.
          </h2>
          <p>
            Look along the line between light and shadow on the Moon. A crater’s
            rim can catch the Sun while its floor is still in darkness.
          </p>
          <p>
            At our stargazing sessions, we take turns at the telescope and
            compare what we see.
          </p>
          <button className="glass cta" data-open="moon">
            <Telescope />
            Explore lunar phases
            <ArrowUpRight />
          </button>
          <details>
            <summary>Observation guide</summary>
            <p>
              Find a clear view of the sky, let your eyes adjust and use a dim
              red light. The Observatory shows models. Live sky conditions are
              unavailable.
            </p>
            <a className="inline" href={enquire("Stargazing sessions")}>
              Ask about stargazing <Mail />
            </a>
          </details>
        </div>
      </section>
      <History />
      <section id="events" className="chapter left">
        <div className="reading">
          <div className="label">04 &nbsp; / &nbsp; Events</div>
          <h2>In the field.</h2>
          <div className="activity-list">
            {activities.map(([date, name, description]) => (
              <details key={name}>
                <summary>
                  <small>{date}</small>
                  {name}
                </summary>
                <p>{description}</p>
                <a className="inline" href={enquire("Event details: " + name)}>
                  Ask about this event <ArrowUpRight />
                </a>
              </details>
            ))}
          </div>
          <button className="glass cta" data-open="saturn">
            <Orbit />
            Examine Saturn’s rings
            <ArrowUpRight />
          </button>
        </div>
      </section>
      <section className="chapter right" id="observatory">
        <div className="inspection">
          <Spacecraft />
          <div className="reading">
            <div className="label">05 &nbsp; / &nbsp; The Observatory</div>
            <h2>
              Take the <br />
              controls.
            </h2>
            <p>
              Drag the spacecraft to inspect it. Open the Observatory to explore
              eleven objects, compare worlds or set the Solar System in motion.
            </p>
            <div className="options">
              {["Sun", "Earth", "Moon", "Black hole"].map((name, i) => (
                <button
                  key={name}
                  data-open={["sun", "earth", "moon", "hole"][i]}
                >
                  {name}
                  <ArrowUpRight />
                </button>
              ))}
            </div>
            <a className="inline" href="/observatory">
              Open standalone Observatory <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>
      <Team />
      <GalleryExperience />
      <section className="chapter" id="newsletters">
        <div className="letter">
          <BookOpen strokeWidth={1} size={60} />
          <div>
            <div className="label">
              The stellar archive &nbsp; / &nbsp; Publications
            </div>
            <h2>Newsletters.</h2>
            {issues.length ? (
              issues.map((issue) => (
                <article key={issue.file}>
                  <h3>{issue.title}</h3>
                  <small>{issue.date}</small>
                  <a className="inline" href={issue.file}>
                    Read issue
                  </a>
                  <a className="inline" download href={issue.file}>
                    Download
                  </a>
                </article>
              ))
            ) : (
              <>
                <p>
                  Our early newsletters gave students a place to write about the
                  sky. The newsletter returned in 2024, and in 2026 the team
                  worked towards a new issue.
                </p>
                <p>
                  There are no digital copies here yet. Contact the forum to
                  enquire about past issues.
                </p>
              </>
            )}
            <a
              className="glass cta"
              href={enquire("Newsletter archive enquiry")}
            >
              <Mail />
              Ask about past issues
            </a>
          </div>
        </div>
      </section>
      <section className="chapter" id="nebula">
        <div className="reading">
          <div className="label">08 &nbsp; / &nbsp; The nebula</div>
          <h2>
            What do
            <br />
            you see?
          </h2>
          <p>
            Two students at the same telescope can come away with entirely
            different questions. We want to make room for both.
          </p>
        </div>
      </section>
      <section className="chapter" id="horizon">
        <div>
          <div className="label">09 &nbsp; / &nbsp; Event horizon</div>
          <h2>There is always more to discover.</h2>
          <button data-open="hole" className="inline">
            Explore the lensing model <ArrowUpRight />
          </button>
        </div>
      </section>
      <section className="chapter" id="join">
        <div className="invitation">
          <div className="label">10 &nbsp; / &nbsp; The unwritten universe</div>
          <h2>The universe is waiting.</h2>
          <p>
            We want more students to question, experiment, observe and look
            beyond the boundaries of our world.
          </p>
          <a
            className="glass cta"
            href={enquire("Getting involved with Antarikhya")}
          >
            <Mail />
            Contact Antarikhya
            <ArrowUpRight />
          </a>
          <nav>
            <a href="#team">Meet the team</a>
            <a href="#newsletters">Newsletters</a>
            <button data-open="earth">Observatory</button>
          </nav>
        </div>
        <footer>
          <div className="brand">
            <ForumMark />
            <span>
              ANTARIKHYA<small>The Infinite Odyssey</small>
            </span>
          </div>
          <address>
            Jorhat Engineering College
            <br />
            Jorhat, Assam 785007
          </address>
          <a href={"mailto:" + email}>{email}</a>
          <a href="#hero" className="glass round" aria-label="Return to Earth">
            <ArrowUp />
          </a>
          <span className="odyssey-credit">
            <Sparkles size={14} aria-hidden="true" />
            <span>
              Designed &amp; Developed by <strong>Ritu Raj Bora</strong>
            </span>
          </span>
        </footer>
      </section>
    </>
  );
}
