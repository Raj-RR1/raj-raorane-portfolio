import React, { useEffect, useRef, useState } from "react";
import {
  builds,
  experience,
  falkram,
  gallery,
  links,
  mentorship,
  profile,
  startHere,
  tutorials,
  workshops,
} from "./content.js";

const THEME_KEY = "theme";

function readStoredTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

function systemTheme() {
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function useTheme() {
  const [theme, setTheme] = useState(() => readStoredTheme() ?? systemTheme());

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage can be blocked; the theme still applies for this visit.
    }
  };

  return [theme, toggle];
}

function ExternalLink({ href, children, className = "" }) {
  if (!href) return <span className={className}>{children}</span>;
  const isLocal = href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("/");

  return (
    <a
      className={className}
      href={href}
      target={isLocal ? undefined : "_blank"}
      rel={isLocal ? undefined : "noreferrer"}
    >
      {children}
    </a>
  );
}

function Section({ id, eyebrow, title, intro, children }) {
  return (
    <section className="section" id={id}>
      <div className="section-heading">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {intro ? <p className="section-intro">{intro}</p> : null}
      </div>
      <div className="section-body">{children}</div>
    </section>
  );
}

function Card({ item }) {
  return (
    <article className="card">
      <span className="tag">{item.format ?? item.tag}</span>
      <h3>
        <ExternalLink href={item.href}>{item.title}</ExternalLink>
      </h3>
      <p>{item.summary}</p>
      {Array.isArray(item.myRole) ? (
        <div className="my-role">
          <span>My part</span>
          <ul>
            {item.myRole.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      ) : item.myRole ? (
        <p className="my-role">
          <span>My part</span>
          {item.myRole}
        </p>
      ) : null}
      {item.extra ? (
        <ExternalLink className="card-extra" href={item.extra.href}>
          {item.extra.label} ↗
        </ExternalLink>
      ) : null}
    </article>
  );
}

function Row({ item, onPlay }) {
  const photo = item.photo ? (
    <img
      className="row-photo"
      src={item.photo.src}
      alt={item.photo.alt}
      width="480"
      height="320"
      loading="lazy"
      decoding="async"
    />
  ) : null;

  return (
    <article className={item.photo ? "row row-with-photo" : "row"}>
      <div className="row-meta">
        <span>{item.date ?? item.year}</span>
        <span className="tag">{item.format}</span>
      </div>
      <div>
        <ExternalLink href={item.href} className="row-title">
          {item.title}
        </ExternalLink>
        <p>{item.summary}</p>
      </div>
      {photo && item.video && onPlay ? (
        <button
          type="button"
          className="row-photo-button"
          onClick={() => onPlay(item)}
          aria-label={`Play recap video: ${item.title}`}
        >
          {photo}
          <span className="play-badge" aria-hidden="true">
            ▶
          </span>
        </button>
      ) : (
        photo
      )}
    </article>
  );
}

function VideoDialog({ item, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (item && dialog && !dialog.open) dialog.showModal();
  }, [item]);

  if (!item) return null;

  return (
    <dialog
      ref={dialogRef}
      className="video-dialog"
      aria-label={`${item.title} recap video`}
      onClose={onClose}
      onClick={(event) => {
        // A click on the backdrop lands on the dialog element itself.
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="video-dialog-inner">
        <video
          src={item.video.src}
          poster={item.video.poster}
          controls
          autoPlay
          playsInline
          preload="metadata"
        />
        <div className="video-dialog-bar">
          <span>{item.title}</span>
          <div>
            <a href={item.video.credit} target="_blank" rel="noreferrer">
              Watch on X ↗
            </a>
            <button type="button" onClick={() => dialogRef.current?.close()}>
              Close
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

function PhotoStrip() {
  return (
    <section className="photo-strip" aria-labelledby="in-the-room-title">
      <h2 className="subheading" id="in-the-room-title">
        In the room
      </h2>
      <ul>
        {gallery.map((photo) => (
          <li key={photo.src}>
            <a href={photo.href} target="_blank" rel="noreferrer">
              <img
                src={photo.src}
                alt={photo.alt}
                width="900"
                height="600"
                loading="lazy"
                decoding="async"
              />
              <span>{photo.caption}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function SubHeading({ children }) {
  return <h3 className="subheading">{children}</h3>;
}

function App() {
  const [theme, toggleTheme] = useTheme();
  const [playing, setPlaying] = useState(null);
  const sessionCount = workshops.length;

  return (
    <main>
      <header className="site-header" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Raj Raorane home">
          RR
        </a>
        <nav>
          <a href="#work">Work</a>
          <a href="#teaching">Teaching</a>
          <a href="#builds">Builds</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? "☀" : "☾"}
          </button>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-id">
          {profile.photo ? (
            <img
              className="headshot"
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width="96"
              height="96"
            />
          ) : null}
          <div>
            <p className="eyebrow">{profile.role}</p>
            <h1>{profile.name}</h1>
          </div>
        </div>
        <p className="hero-lede">
          I build AI products and teach developers to ship with them.
        </p>
        <p className="hero-bio">
          At <ExternalLink href={links.falkram}>Falkram</ExternalLink> I work on{" "}
          <ExternalLink href={links.skyll}>Skyll</ExternalLink>, an AI grading product
          running in schools, and run hands-on AI agent workshops through{" "}
          <ExternalLink href={links.arq}>ArQ</ExternalLink>, NEAR's city node in India.
          Before that I spent years teaching Polkadot, from university workshops to ETHIndia,
          and mentoring hackathon teams. When a workshop has friction, I build the lab
          material or the tool that removes it.
        </p>
        <p className="hero-goal">{profile.goal}</p>
        <div className="hero-actions" aria-label="Contact and profile links">
          <ExternalLink className="button button-primary" href={`mailto:${profile.email}`}>
            Email me
          </ExternalLink>
          {profile.links.map((link) => (
            <ExternalLink className="button" href={link.href} key={link.label}>
              {link.label}
            </ExternalLink>
          ))}
          {profile.resumeUrl ? (
            <ExternalLink className="button" href={profile.resumeUrl}>
              Résumé
            </ExternalLink>
          ) : null}
        </div>

        <dl className="proof-strip" aria-label="Developer relations impact">
          <div>
            <dt>{sessionCount}</dt>
            <dd>workshops, talks and meetups</dd>
          </div>
          <div>
            <dt>190</dt>
            <dd>hackers mentored</dd>
          </div>
          <div>
            <dt>40</dt>
            <dd>hackathon projects guided</dd>
          </div>
        </dl>
      </section>

      <PhotoStrip />

      <section className="start-here" aria-labelledby="start-here-title">
        <h2 className="subheading" id="start-here-title">
          Start here
        </h2>
        <div className="card-grid card-grid-3">
          {startHere.map((item) => (
            <Card item={item} key={item.title} />
          ))}
        </div>
      </section>

      <Section id="work" eyebrow="Now" title="At Falkram">
        <div className="card-grid">
          {falkram.map((item) => (
            <Card item={item} key={item.title} />
          ))}
        </div>
      </Section>

      <Section
        id="teaching"
        eyebrow="Developer relations"
        title="Teaching developers"
        intro="Workshops, the lab material behind them, and tools that make the room run smoother."
      >
        <SubHeading>Tutorials, starters and tools</SubHeading>
        <div className="card-grid">
          {tutorials.map((item) => (
            <Card item={item} key={item.title} />
          ))}
        </div>

        <SubHeading>Workshops, talks and meetups</SubHeading>
        <div className="rows">
          {workshops.map((item) => (
            <Row item={item} key={item.title} onPlay={setPlaying} />
          ))}
        </div>

        <SubHeading>Hackathon mentorship</SubHeading>
        <div className="rows">
          {mentorship.map((item) => (
            <Row item={item} key={item.title} />
          ))}
        </div>
      </Section>

      <Section id="builds" eyebrow="Side work" title="Selected builds">
        <div className="rows">
          {builds.map((item) => (
            <Row item={item} key={item.title} />
          ))}
        </div>
      </Section>

      <Section id="experience" eyebrow="Career" title="Experience">
        <ol className="experience">
          {experience.map((job) => (
            <li key={job.company}>
              <span className="experience-dates">{job.dates}</span>
              <div>
                <h3>
                  {job.role} ·{" "}
                  <ExternalLink href={job.href}>{job.company}</ExternalLink>
                </h3>
                <p>{job.summary}</p>
                <ul className="tag-list" aria-label="Technologies">
                  {job.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        {profile.resumeUrl ? (
          <ExternalLink className="text-link" href={profile.resumeUrl}>
            View full résumé ↗
          </ExternalLink>
        ) : null}
      </Section>

      <footer className="footer" id="contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>{profile.goal}</h2>
        </div>
        <div className="footer-links">
          <ExternalLink className="button button-primary" href={`mailto:${profile.email}`}>
            Email
          </ExternalLink>
          {profile.links.map((link) => (
            <ExternalLink className="button" href={link.href} key={link.label}>
              {link.label}
            </ExternalLink>
          ))}
        </div>
      </footer>
      <VideoDialog item={playing} onClose={() => setPlaying(null)} />
    </main>
  );
}

export default App;
