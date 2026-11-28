import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import ContactSection from "@/components/ContactSection";
import type { ContactLink } from "@/components/ContactSection";
import CursorMaskPortrait from "@/components/CursorMaskPortrait";
import Reveal from "@/components/Reveal";
import type { RevealVariant } from "@/components/Reveal";
import ScrollEffects from "@/components/ScrollEffects";
import SiteNav from "@/components/SiteNav";
import SpotlightSection from "@/components/SpotlightSection";
import type { SiteNavItem } from "@/components/SiteNav";

/* ========================================================================== */
/*  1. SITE SETTINGS: edit these first                                        */
/* ========================================================================== */

const NAME = "Janine Luces";

/** CV file inside public/. */
const CV_URL = "/JANINE_LUCES_CV.pdf";

/**
 * Your real email. It is shown on the page, copied by the "Copy email" button
 * and used as the recipient of the contact form's email.
 */
const EMAIL = "your.email@gmail.com";

/** Your profile links. Project repo links below are built from GITHUB_URL. */
const GITHUB_URL = "https://github.com/your-username";
const LINKEDIN_URL = "https://www.linkedin.com/in/your-username";

/**
 * HERO PORTRAITS: edit them in components/CursorMaskPortrait.tsx
 *   FIRST_PORTRAIT_SRC  = "/profile.png"    (shown on load)
 *   SECOND_PORTRAIT_SRC = "/profile2.png"   (revealed under the cursor)
 * Both images need the same size and the same face/eye position.
 */

const NAV_ITEMS: ReadonlyArray<SiteNavItem> = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const CONTACT_LINKS: ReadonlyArray<ContactLink> = [
  { label: "GitHub", href: GITHUB_URL },
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "Download CV", href: CV_URL },
];

/* ========================================================================== */
/*  2. HERO TEXT                                                              */
/*  Shown as: "I’m" (italic serif) + the name lines + role, with a short      */
/*  intro bottom-left and two small captions bottom-right.                    */
/* ========================================================================== */

const HERO_NAME_LINES: ReadonlyArray<string> = ["Janine", "Luces"];

const HERO_ROLE = "Developer & Builder";

const HERO_LEAD =
  "I turn rough ideas into working software: web apps and Python tools, built in small testable steps and refined until they feel reliable. Obsessed with clean TypeScript and interfaces people enjoy using.";

const HERO_ASIDE: ReadonlyArray<string> = [
  "Developer building web apps and automation through clean, typed code.",
  "Using TypeScript and Python to make tools that are smarter, faster and easier to trust.",
];

/* ========================================================================== */
/*  3. ABOUT: story + chapter log                                             */
/* ========================================================================== */

const ABOUT_STORY: ReadonlyArray<string> = [
  "I like the moment a messy idea becomes something you can click, run and share. That’s what keeps me building: web apps, small Python tools and the interfaces that connect them.",
  "I write TypeScript with explicit types because it makes my own code easier to trust, and I keep layouts simple because readable beats clever. When something breaks, I treat it as the next chapter of learning.",
];

interface Chapter {
  /** Shown as "Chapter 01". */
  number: string;
  title: string;
  /** Short subtitle next to the chapter number. */
  tag: string;
  body: string;
  /** A phrase from `body` that gets the animated highlighter underline. */
  highlight: string;
}

const CHAPTERS: ReadonlyArray<Chapter> = [
  {
    number: "01",
    title: "Curiosity",
    tag: "The spark",
    body: "It started with taking things apart: how does this page load, why does this script fail, what changes if I edit one line? Building became the way I find out.",
    highlight: "taking things apart",
  },
  {
    number: "02",
    title: "Growth",
    tag: "Learning by building",
    body: "Every project became a lesson in typed data flow, cleaner components and layouts that hold up on a small screen. I keep what worked and rewrite what didn’t.",
    highlight: "keep what worked",
  },
  {
    number: "03",
    title: "Problem-solving",
    tag: "Small, testable steps",
    body: "I break messy ideas into small, testable steps, fix the smallest one first and keep iterating until the result feels reliable and pleasant to use.",
    highlight: "small, testable steps",
  },
];

/* ========================================================================== */
/*  4. PROJECTS                                                               */
/*  - `slug` must match your app/projects/[slug]/page.tsx data.               */
/*  - `demoUrl` is optional: leave it out and the "Live demo" link is hidden. */
/*  - Repo links are built from GITHUB_URL + `repo`.                          */
/* ========================================================================== */

interface Project {
  slug: string;
  /** Small HUD label on the screenshot. */
  code: string;
  title: string;
  /** One or two lines: what it is and why it matters. */
  summary: string;
  image: string;
  imageAlt: string;
  stack: ReadonlyArray<string>;
  repo: string;
  demoUrl?: string;
  /** "lg" = the featured card, "md" = companion card. */
  size: "lg" | "md";
}

const PROJECTS: ReadonlyArray<Project> = [
  {
    slug: "event-management",
    code: "P-01",
    title: "Event management system",
    summary:
      "One dashboard for events, guests and schedules, with validated forms so bad data never gets saved.",
    image: "/projects/event-management.png",
    imageAlt: "Dashboard of the event management system",
    stack: ["TypeScript", "Next.js", "SQL"],
    repo: "event-management",
    // demoUrl: "https://your-demo-link.vercel.app",
    size: "lg",
  },
  {
    slug: "python",
    code: "P-02",
    title: "Python automation toolkit",
    summary:
      "Command-line scripts that automate repetitive file and data chores and log every step.",
    image: "/projects/python.png",
    imageAlt: "Python toolkit running in a terminal",
    stack: ["Python", "CLI", "Automation"],
    repo: "python-toolkit",
    size: "md",
  },
  {
    slug: "vault",
    code: "P-03",
    title: "Vault",
    summary:
      "A focused app for storing and retrieving sensitive notes, with careful input handling.",
    image: "/projects/vault.png",
    imageAlt: "The Vault application interface",
    stack: ["TypeScript", "React", "Security"],
    repo: "vault",
    size: "md",
  },
];

/* ========================================================================== */
/*  5. SKILLS                                                                 */
/* ========================================================================== */

interface SkillGroup {
  code: string;
  title: string;
  note: string;
  skills: ReadonlyArray<string>;
}

const SKILL_GROUPS: ReadonlyArray<SkillGroup> = [
  {
    code: "MOD-01",
    title: "Frontend & TypeScript",
    note: "Interfaces that are typed, responsive and easy to read.",
    skills: ["TypeScript", "React", "Next.js", "HTML & CSS", "Responsive layout"],
  },
  {
    code: "MOD-02",
    title: "Backend & Scripting",
    note: "Logic and automation that do the repetitive work reliably.",
    skills: ["Python", "Node.js", "REST APIs", "SQL", "Automation scripts"],
  },
  {
    code: "MOD-03",
    title: "Tools & Platforms",
    note: "How I build, version, ship and debug.",
    skills: ["Git & GitHub", "VS Code", "Vercel", "Figma", "Command line"],
  },
];

/* ========================================================================== */
/*  Layout helpers (you rarely need to touch these)                           */
/* ========================================================================== */

interface SectionProps {
  id: string;
  /** Small mono label above the title, e.g. "Section 02 / About". */
  tag: string;
  title: string;
  intro: string;
  children: ReactNode;
}

function Section({ id, tag, title, intro, children }: SectionProps) {
  return (
    <SpotlightSection
      id={id}
      tone="default"
      className="section"
      labelledBy={`${id}-title`}
    >
      <div className="container">
        <Reveal variant="wipe">
          <header className="section__head">
            <p className="section__tag mono-tag">{tag}</p>
            <h2 id={`${id}-title`} className="section__title">{title}</h2>
            <p className="section__intro">{intro}</p>
          </header>
        </Reveal>
        {children}
      </div>
    </SpotlightSection>
  );
}

interface HighlightedProps {
  text: string;
  phrase: string;
}

/** Wraps `phrase` inside `text` with an animated highlighter underline. */
function Highlighted({ text, phrase }: HighlightedProps) {
  const index = text.indexOf(phrase);
  if (index === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <span className="hl">{phrase}</span>
      {text.slice(index + phrase.length)}
    </>
  );
}

const CARD_REVEAL: RevealVariant = "scale";

/* ========================================================================== */
/*  PAGE                                                                      */
/* ========================================================================== */

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollEffects />

      {/* Ambient HUD accents that drift gently as you scroll */}
      <div className="ambient" aria-hidden="true">
        <span className="ambient__item ambient__line ambient__line--a" />
        <span className="ambient__item ambient__line ambient__line--b" />
        <span className="ambient__item ambient__plus ambient__plus--a" />
        <span className="ambient__item ambient__plus ambient__plus--b" />
      </div>

      <SiteNav brand={NAME} items={NAV_ITEMS} cvUrl={CV_URL} />

      <main id="main">
        {/* ---------------------------- HOME / HERO ---------------------------- */}
        <SpotlightSection id="home" tone="hero" className="hero" labelledBy="hero-title">
          <div className="container hero__grid">
            {/* Left: name, role, intro, actions */}
            <div className="hero__copy">
              <div className="hero__title-block">
                <h1 id="hero-title" className="hero__title">
                  <span className="hero__im">I’m</span>
                  {HERO_NAME_LINES.map((line, index) => (
                    <span
                      key={line}
                      className="line"
                      style={{ "--i": index } as CSSProperties}
                    >
                      <span>{line}</span>
                    </span>
                  ))}
                </h1>
                <p className="hero__role">{HERO_ROLE}</p>
              </div>

              <div className="hero__intro">
                <p className="hero__lead">{HERO_LEAD}</p>
                <div className="hero__actions">
                  <a className="btn btn--primary" href="#projects">View Projects</a>
                  <a
                    className="btn"
                    href={CV_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open CV
                  </a>
                  <a className="btn btn--link" href="#contact">Contact me</a>
                </div>
              </div>
            </div>

            {/* Centre-right: frameless portrait with the cursor mask reveal */}
            <div className="hero__portrait">
              <CursorMaskPortrait />
            </div>

            {/* Bottom-right captions */}
            <div className="hero__aside">
              {HERO_ASIDE.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        </SpotlightSection>

        {/* ------------------------------- ABOUT ------------------------------- */}
        <Section
          id="about"
          tag="Section 02 / About"
          title="The developer story"
          intro="Three chapters that shaped how I build."
        >
          <div className="about">
            <Reveal variant="left" className="about__story">
              {ABOUT_STORY.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>

            <div className="chapters">
              {CHAPTERS.map((chapter, index) => (
                <Reveal
                  key={chapter.number}
                  variant="right"
                  delay={index * 140}
                  className="chapters__item"
                >
                  <article className="hud chapter">
                    <div className="chapter__meta">
                      <span className="mono-tag">Chapter {chapter.number}</span>
                      <span className="chapter__tag mono-tag">{chapter.tag}</span>
                    </div>
                    <h3>{chapter.title}</h3>
                    <p>
                      <Highlighted text={chapter.body} phrase={chapter.highlight} />
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>

        {/* ------------------------------ PROJECTS ----------------------------- */}
        <Section
          id="projects"
          tag="Section 03 / Projects"
          title="Selected builds"
          intro="Three things I’ve built. Open one for the full story, or go straight to the demo or code."
        >
          <div className="bento">
            {PROJECTS.map((project, index) => (
              <Reveal
                key={project.slug}
                variant={CARD_REVEAL}
                delay={index * 130}
                className={`bento__item bento__item--${project.size}`}
              >
                <article className={`hud card card--${project.size}`}>
                  <div className="card__media">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 92vw, (max-width: 1240px) 55vw, 640px"
                      className="card__img"
                    />
                    <span className="card__code mono-tag">{project.code}</span>
                  </div>

                  <div className="card__body">
                    <h3 className="card__title">
                      <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                    </h3>
                    <p className="card__summary">{project.summary}</p>

                    <ul className="tags" aria-label={`Tech stack for ${project.title}`}>
                      {project.stack.map((tag) => (
                        <li key={tag} className="tag">{tag}</li>
                      ))}
                    </ul>

                    <div className="card__links">
                      {project.demoUrl ? (
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                          Live demo
                        </a>
                      ) : null}
                      <a
                        href={`${GITHUB_URL}/${project.repo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Source code
                      </a>
                      <span className="card__more" aria-hidden="true">
                        Read case study <span className="card__arrow">→</span>
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ------------------------------- SKILLS ------------------------------ */}
        <Section
          id="skills"
          tag="Section 04 / Skills"
          title="Toolkit modules"
          intro="What I reach for most, grouped by the kind of work."
        >
          <div className="skills">
            {SKILL_GROUPS.map((group, index) => (
              <Reveal key={group.code} variant="wipe" delay={index * 140}>
                <article className="hud skill-group">
                  <span className="scan" aria-hidden="true" />
                  <span className="skill-group__code mono-tag">{group.code}</span>
                  <h3>{group.title}</h3>
                  <p>{group.note}</p>
                  <ul className="chips">
                    {group.skills.map((skill) => (
                      <li key={skill} className="chip">{skill}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ------------------------------- CONTACT ----------------------------- */}
        <Section
          id="contact"
          tag="Section 05 / Contact"
          title="Let’s build something"
          intro="Have a project, a team or a problem you’re stuck on? Send a note and I’ll reply within a couple of days."
        >
          <Reveal variant="up">
            <ContactSection email={EMAIL} links={CONTACT_LINKS} />
          </Reveal>
        </Section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <p>© {new Date().getFullYear()} {NAME}. Built with Next.js and TypeScript.</p>
          <a href="#home" className="footer__top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}