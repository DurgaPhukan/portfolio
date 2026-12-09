import Navbar from "./components/Navbar";
import Reveal from "./components/Reveal";
import {
  ArrowUpRight,
  Check,
  Database,
  Download,
  GitHub,
  Instagram,
  Layers,
  LinkedIn,
  Mail,
  Server,
  Wrench,
} from "./components/Icons";
import {
  certifications,
  education,
  experience,
  flagshipProject as fp,
  highlights,
  otherProjects,
  profile,
  skillGroups,
  strengths,
} from "./data/profile";
import "./App.css";

const groupIcons = [Layers, Server, Database, Wrench];

function SectionHead({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <Reveal className="section__head">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </Reveal>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden />
      <div className="container hero__grid">
        <Reveal>
          <span className="badge">
            <span className="dot" /> Open to new opportunities
          </span>
          <h1>
            {profile.name}
            <span className="hero__role">
              {profile.role} <i>·</i> {profile.specialty}
            </span>
          </h1>
          <p className="hero__lead">{profile.headline}</p>
          <p className="hero__current">
            Currently <strong>{profile.current}</strong> · {profile.location}
          </p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#contact">
              <Mail /> Let's talk
            </a>
            <a
              className="btn btn--ghost"
              href={fp.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              View live project <ArrowUpRight />
            </a>
            {profile.resumeUrl && (
              <a className="btn btn--ghost" href={profile.resumeUrl} download>
                <Download /> Resume
              </a>
            )}
          </div>

          <ul className="hero__social" aria-label="Social links">
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <LinkedIn />
              </a>
            </li>
            <li>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <GitHub />
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.15} className="hero__card-wrap">
          <div className="hero__card" aria-label="Experience summary">
            <div className="hero__years">
              <strong>{profile.yearsOfExperience}</strong>
              <span>years building production web software</span>
            </div>
            <ul>
              <li><Layers /> Frontend architecture design &amp; build</li>
              <li><Server /> Backend APIs &amp; services</li>
              <li><Database /> Database &amp; data modelling</li>
            </ul>
            <a className="hero__card-link" href="#project">
              Live marketplace: {fp.name} <ArrowUpRight />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Highlights() {
  return (
    <section className="container highlights" aria-label="Highlights">
      {highlights.map((h, i) => (
        <Reveal key={h.label} delay={i * 0.07} className="highlight">
          <strong>{h.value}</strong>
          <span>{h.label}</span>
        </Reveal>
      ))}
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="container about">
        <SectionHead eyebrow="About" title="Engineer first, with a product mindset" />
        <Reveal className="about__body">
          <p>{profile.summary}</p>
          <p>
            I lead with frontend architecture — deciding how an application is structured so it
            stays fast, accessible and easy to extend — and back it with Node.js, GraphQL and
            PostgreSQL expertise to ship complete features on my own. Outside my day job I'm
            building Kaziranga Flavours, a live e-commerce marketplace, from scratch.
          </p>
          <h3>Education</h3>
          <ul className="edu">
            {education.map((e) => (
              <li key={e.title}>
                <div>
                  <strong>{e.title}</strong>
                  <span>{e.institution} · {e.detail}</span>
                </div>
                <time>{e.period}</time>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section section--alt" id="experience">
      <div className="container">
        <SectionHead
          eyebrow="Experience"
          title="5+ years shipping production software"
          lead="From enterprise platforms to healthcare products — frontend depth with full-stack reach."
        />
        <ol className="timeline">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.06} className="timeline__item">
              <div className="timeline__head">
                <div>
                  <h3>{job.role}</h3>
                  <span className="timeline__co">{job.company}</span>
                </div>
                <div className="timeline__meta">
                  <time>{job.period}</time>
                  <span>{job.location}</span>
                </div>
              </div>
              <ul className="checks">
                {job.points.map((pt) => (
                  <li key={pt}>
                    <Check /> {pt}
                  </li>
                ))}
              </ul>
              <div className="tags">
                {job.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ProjectMockup() {
  return (
    <div className="mock" aria-hidden>
      <div className="mock__bar">
        <i /><i /><i />
        <span>{fp.displayUrl}</span>
      </div>
      <div className="mock__body">
        <div className="mock__side">
          <b />
          <u /><u /><u /><u />
        </div>
        <div className="mock__main">
          <div className="mock__hero" />
          <div className="mock__grid">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="mock__item">
                <span />
                <em />
                <em className="short" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FeaturedProject() {
  return (
    <section className="section" id="project">
      <div className="container">
        <SectionHead
          eyebrow="Featured project"
          title={fp.name}
          lead={fp.tagline}
        />

        <Reveal className="project">
          <div className="project__visual">
            <ProjectMockup />
            <div className="project__status">
              <span className="dot" /> {fp.status}
            </div>
          </div>

          <div className="project__info">
            <p>{fp.description}</p>
            <p className="project__role">
              <strong>My role:</strong> {fp.role}
            </p>
            <div className="tags">
              {fp.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="hero__actions">
              <a className="btn btn--primary" href={fp.url} target="_blank" rel="noopener noreferrer">
                Visit {fp.displayUrl} <ArrowUpRight />
              </a>
            </div>
          </div>
        </Reveal>

        <div className="cols">
          {fp.columns.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08} className="panel">
              <h3>{c.title}</h3>
              <ul className="checks">
                {c.items.map((it) => (
                  <li key={it}>
                    <Check /> {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="more__title">
          <h3>More projects</h3>
        </Reveal>
        <div className="cols">
          {otherProjects.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className="panel">
              <div className="more__head">
                <h3>{p.name}</h3>
                <time>{p.year}</time>
              </div>
              <p>{p.description}</p>
              <div className="tags">
                {p.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHead
          eyebrow="Skills"
          title="Full-stack range, frontend depth"
          lead="Technologies I use to take products from architecture to production."
        />
        <div className="skills">
          {skillGroups.map((g, i) => {
            const Icon = groupIcons[i] ?? Layers;
            return (
              <Reveal key={g.title} delay={i * 0.07} className={`panel skill skill--${g.accent}`}>
                <div className="skill__icon"><Icon /></div>
                <h3>{g.title}</h3>
                <p>{g.blurb}</p>
                <div className="tags">
                  {g.skills.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="certs">
          <h3>Certifications</h3>
          <div className="tags">
            {certifications.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Strengths() {
  return (
    <section className="section section--alt" id="strengths">
      <div className="container">
        <SectionHead eyebrow="Why work with me" title="What I bring to your team" />
        <div className="strengths">
          {strengths.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07} className="strength">
              <span className="strength__n">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <Reveal className="cta">
          <span className="eyebrow">Contact</span>
          <h2>Let's build something great together</h2>
          <p>
            I'm open to Full-Stack and Frontend Architecture roles. Reach out on LinkedIn
            {profile.email ? " or by email" : ""} and I'll get back to you quickly.
          </p>
          <div className="hero__actions hero__actions--center">
            <a className="btn btn--primary" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedIn /> Message on LinkedIn
            </a>
            {profile.email && (
              <a className="btn btn--ghost" href={`mailto:${profile.email}`}>
                <Mail /> {profile.email}
              </a>
            )}
            {profile.resumeUrl && (
              <a className="btn btn--ghost" href={profile.resumeUrl} download>
                <Download /> Download resume
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <ul>
          <li><a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedIn /></a></li>
          <li><a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHub /></a></li>
          <li><a href={profile.links.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram /></a></li>
        </ul>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <About />
        <Experience />
        <FeaturedProject />
        <Skills />
        <Strengths />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
