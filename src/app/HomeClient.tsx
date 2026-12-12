import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { aboutCards, aboutStats } from "@/data/about";
import { events } from "@/data/events";
import { timeline } from "@/data/timeline";
import ChapterPlate from "@/components/journey/ChapterPlate";
import Navbar from "@/components/layout/Navbar/NavBar";
import Footer from "@/components/layout/Footer/Footer";
import LunarJourney from "@/components/journey/LunarJourney";
import GalleryExperience from "@/components/home/GalleryExperience";
import TeamDirectory from "@/components/home/TeamDirectory";
import ScrollReveals from "@/components/home/ScrollReveals";
import ObservatoryPreview from "@/components/home/ObservatoryPreview";
import SpaceEnvironment from "@/components/space/SpaceEnvironment";

const enquire = (subject: string) =>
  `mailto:antarikhya@jec.ac.in?subject=${encodeURIComponent(subject)}`;

export default function HomeClient() {
  return (
    <main className="site-shell">
      <SpaceEnvironment />
      <Navbar />
      <LunarJourney />
      <ScrollReveals />
      <section
        className="chapter about-section"
        id="about"
        aria-labelledby="about-title"
      >
        <div className="section-shell">
          <p className="section-kicker">
            Earth <span>/</span> The origin
          </p>
          <div className="about-layout">
            <div className="about-copy">
              <h2 className="section-title" id="about-title">
                A community that
                <br />
                <em>looks up.</em>
              </h2>
              <p className="section-intro">
                Antarikhya is the Space Forum of Jorhat Engineering College. We
                bring students together to observe the sky, learn from one
                another and build things that take our curiosity further.
              </p>
              <dl className="principles">
                {aboutCards.map((card) => (
                  <div key={card.title}>
                    <dt>{card.title}</dt>
                    <dd>{card.description}</dd>
                  </div>
                ))}
              </dl>
              <dl className="forum-figures" aria-label="Forum at a glance">
                {aboutStats.map(({ number, suffix, label }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>
                      {number}
                      <sup>{suffix}</sup>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <figure className="about-photo">
              <Image
                src="/images/about/observing-night.png"
                alt="Illustration of students gathering around a telescope under the night sky"
                fill
                sizes="(max-width: 760px) 92vw, 48vw"
              />
              <figcaption>
                Observing together <span>Illustration</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section
        className="chapter timeline-section"
        id="timeline"
        aria-labelledby="timeline-title"
      >
        <ChapterPlate body="moon" />
        <div className="section-shell">
          <p className="section-kicker">
            Moon <span>/</span> Our journey
          </p>
          <div className="section-heading">
            <h2 className="section-title" id="timeline-title">
              The Antarikhya <em>timeline.</em>
            </h2>
            <p className="section-intro">
              From campus observation nights to student-led research at Jorhat
              Engineering College.
            </p>
          </div>
          <ol className="timeline-list">
            {timeline.map((item) => (
              <li key={item.year}>
                <time dateTime={item.year}>{item.year}</time>
                <span className="timeline-line" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section
        className="chapter events-section"
        id="events"
        aria-labelledby="events-title"
      >
        <ChapterPlate body="saturn" />
        <div className="section-shell">
          <p className="section-kicker">
            Saturn <span>/</span> Forum events
          </p>
          <div className="section-heading">
            <h2 className="section-title" id="events-title">
              Under the <em>same sky.</em>
            </h2>
            <p className="section-intro">
              Observation nights, workshops and hackathons bring our community
              together.
            </p>
          </div>
          <div className="events-layout">
            <figure className="event-photo">
              <Image
                src={events[0].image}
                alt="The Milky Way arching above a dark coastline"
                fill
                sizes="(max-width: 760px) 92vw, 45vw"
              />
              <figcaption>
                Astro Night <span>Observation</span>
              </figcaption>
            </figure>
            <div className="event-list">
              {events.map((event) => (
                <article key={event.title}>
                  <span className="meta">
                    {event.date} · {event.category}
                    {new Date(event.date) < new Date() ? " · Past event" : ""}
                  </span>
                  <h3>{event.title}</h3>
                  <a href={enquire(`Event details: ${event.title}`)}>
                    Ask for details <ArrowUpRight size={14} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section
        className="chapter observatory-section"
        id="observatory"
        aria-labelledby="observatory-title"
      >
        <div className="section-shell">
          <p className="section-kicker">Digital observatory</p>
          <div className="section-heading">
            <h2 className="section-title" id="observatory-title">
              A closer look <em>at our sky.</em>
            </h2>
            <p className="section-intro">
              Turn the planets, examine their surfaces and find your next
              observing session.
            </p>
          </div>
          <ObservatoryPreview />
        </div>
      </section>
      <GalleryExperience />
      <TeamDirectory />
      <section
        className="chapter horizon-section"
        id="horizon"
        aria-labelledby="horizon-title"
      >
        <ChapterPlate body="horizon" />
        <div className="section-shell">
          <p className="section-kicker">
            Black hole <span>/</span> Event horizon
          </p>
          <h2 className="section-title" id="horizon-title">
            At the edge of
            <br />
            <em>the known.</em>
          </h2>
          <p className="section-intro">
            Light from a swirling disk bends around the darkness. Trace its arc
            from the near side to the far side in this artistic view of a black
            hole.
          </p>
          <a className="text-link" href="#join">
            Continue to the forum <ArrowRight size={16} />
          </a>
        </div>
      </section>
      <section
        className="chapter join-section"
        id="join"
        aria-labelledby="join-title"
      >
        <div className="section-shell">
          <p className="section-kicker">Join the forum</p>
          <h2 className="section-title" id="join-title">
            Be a part of
            <br />
            <em>Antarikhya.</em>
          </h2>
          <p className="section-intro">
            Explore. Understand. Build beyond. Join our community at Jorhat
            Engineering College.
          </p>
          <div className="hero-actions">
            <a
              className="action-link action-link--primary"
              href={enquire("Join Antarikhya")}
            >
              Join the forum <ArrowRight size={16} />
            </a>
            <a
              className="action-link action-link--quiet"
              href="mailto:antarikhya@jec.ac.in"
            >
              Get in touch <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
