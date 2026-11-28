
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
/* SITE SETTINGS                                                              */
/* ========================================================================== */

const NAME = "Janine Luces";

const CV_URL = "/JANINE_LUCES_CV.pdf";

const EMAIL = "janineluces49@gmail.com";

const GITHUB_URL = "https://github.com/jvhluces";

const LINKEDIN_URL =
  "https://www.linkedin.com/in/janine-luces-494637423/";

// Static year to avoid the Next.js prerendering error caused by new Date().
const COPYRIGHT_YEAR = 2026;

/* ========================================================================== */
/* NAVIGATION                                                                 */
/* ========================================================================== */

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
/* HERO                                                                       */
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
/* ABOUT                                                                      */
/* ========================================================================== */

const ABOUT_STORY: ReadonlyArray<string> = [
  "My strength lies in programming fundamentals, logic, and making systems actually work rather than visual design. I started by building strong problem-solving habits in C++ and Python, explored game logic in C# (building a Flappy Bird game), and learned web fundamentals with HTML, CSS, Tailwind, JavaScript, and TypeScript to keep interfaces structured and functional. Today, I'm applying Django, PostgreSQL, MySQL, and external APIs (including YOLOv8 via Roboflow) to connect real data, models, and backend workflows."
];

interface Chapter {
  number: string;
  title: string;
  tag: string;
  body: string;
  highlight: string;
}

const CHAPTERS: ReadonlyArray<Chapter> = [
  {
    number: "01",
    title: "Strong Roots in Logic, C++, Python & C#",
    tag: "LOGIC & FUNDAMENTALS",
    body: "Coding clicked for me early on through core problem-solving in C++ and Python—tracing program flow, breaking down logic, and solving algorithmic challenges step by step. I also explored event-driven logic by building a Flappy Bird game in C#, which taught me how state, collision rules, and loops work together behind the scenes.",
    highlight: "C++ and Python",
  },
  {
    number: "02",
    title: "Clean Code & Structure with TypeScript & Tailwind",
    tag: "FUNCTIONAL WEB UI",
    body: "Visual design isn't my strongest suit, so I focus on the code mechanics that keep a web app reliable and easy to navigate. Using HTML, CSS, JavaScript, TypeScript, and Tailwind CSS, I lean on clear component structure, explicit types, and utility-based layouts so the interface stays organized while the core functionality shines.",
    highlight: "clear component structure",
  },
  {
    number: "03",
    title: "Databases, Django & Real-World APIs",
    tag: "FULL-STACK & APIS",
    body: "I enjoy working where data and real-world features meet—from managing relational data in MySQL (XAMPP) and PostgreSQL to building backend workflows in our ongoing Django + PostgreSQL project. I've also integrated external APIs and managed API keys, including working with YOLOv8 on Roboflow to bring object-detection capabilities into a practical application.",
    highlight: "YOLOv8 on Roboflow",
  },
];

/* ========================================================================== */
/* PROJECTS                                                                   */
/* ========================================================================== */

interface Project {
  slug: string;
  code: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  stack: ReadonlyArray<string>;
  repoUrl: string;
  demoUrl?: string;
  size: "lg" | "md";
}

const PROJECTS: ReadonlyArray<Project> = [
  {
    slug: "event-management",
    code: "P-01",
    title: "Event Management System",
    summary:
      "A web-based event management platform for organizing events, managing participants, and handling event activities through a centralized system.",
    image: "/projects/event-management.png",
    imageAlt: "Dashboard of the Event Management System",
    stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    repoUrl: "https://github.com/jvhluces/event_system",
    size: "lg",
  },
  {
    slug: "python",
    code: "P-02",
    title: "Python Automation Toolkit",
    summary:
      "A collection of Python scripts and automation tools designed to simplify repetitive tasks and make everyday workflows more efficient.",
    image: "/projects/python.png",
    imageAlt: "Python automation toolkit",
    stack: ["Python", "Automation", "Scripting"],
    repoUrl: "https://github.com/jvhluces/boring",
    size: "md",
  },
  {
    slug: "vault",
    code: "P-03",
    title: "Vault",
    summary:
      "A web-based media vault application designed to organize, store, and manage digital content through a clean and accessible interface.",
    image: "/projects/vault.png",
    imageAlt: "Vault application interface",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    repoUrl: "https://github.com/jvhluces/Vault-website",
    size: "md",
  },
];

/* ========================================================================== */
/* SKILLS                                                                     */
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
    skills: [
      "TypeScript",
      "React",
      "Next.js",
      "HTML & CSS",
      "Responsive layout",
    ],
  },
  {
    code: "MOD-02",
    title: "Backend & Scripting",
    note: "Logic and automation that do the repetitive work reliably.",
    skills: [
      "Python",
      "Node.js",
      "REST APIs",
      "SQL",
      "Automation scripts",
    ],
  },
  {
    code: "MOD-03",
    title: "Tools & Platforms",
    note: "How I build, version, ship and debug.",
    skills: [
      "Git & GitHub",
      "VS Code",
      "Vercel",
      "Figma",
      "Command line",
    ],
  },
];

/* ========================================================================== */
/* LAYOUT HELPERS                                                             */
/* ========================================================================== */

interface SectionProps {
  id: string;
  tag: string;
  title: string;
  intro: string;
  children: ReactNode;
}

function Section({
  id,
  tag,
  title,
  intro,
  children,
}: SectionProps) {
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
            <h2 id={`${id}-title`} className="section__title">
              {title}
            </h2>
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
/* PAGE                                                                       */
/* ========================================================================== */

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <ScrollEffects />

      {/* Ambient HUD accents */}
      <div className="ambient" aria-hidden="true">
        <span className="ambient__item ambient__line ambient__line--a" />
        <span className="ambient__item ambient__line ambient__line--b" />
        <span className="ambient__item ambient__plus ambient__plus--a" />
        <span className="ambient__item ambient__plus ambient__plus--b" />
      </div>

      <SiteNav brand={NAME} items={NAV_ITEMS} cvUrl={CV_URL} />

      <main id="main">
        {/* ============================== HERO ============================== */}

        <SpotlightSection
          id="home"
          tone="hero"
          className="hero"
          labelledBy="hero-title"
        >
          <div className="container hero__grid">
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
                  <a className="btn btn--primary" href="#projects">
                    View Projects
                  </a>

                  <a
                    className="btn"
                    href={CV_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open CV
                  </a>

                  <a className="btn btn--link" href="#contact">
                    Contact me
                  </a>
                </div>
              </div>
            </div>

            {/* Cursor mask portrait */}
            <div className="hero__portrait">
              <CursorMaskPortrait />
            </div>

            {/* Hero captions */}
            <div className="hero__aside">
              {HERO_ASIDE.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        </SpotlightSection>

        {/* ============================== ABOUT ============================= */}

        <Section
          id="about"
          tag="Section 02 / About"
          title="Builder Story"
          intro="Logic-first builder: turning problem-solving fundamentals into working systems."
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
                      <span className="mono-tag">
                        Chapter {chapter.number}
                      </span>

                      <span className="chapter__tag mono-tag">
                        {chapter.tag}
                      </span>
                    </div>

                    <h3>{chapter.title}</h3>

                    <p>
                      <Highlighted
                        text={chapter.body}
                        phrase={chapter.highlight}
                      />
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>

        {/* ============================= PROJECTS =========================== */}

        <Section
          id="projects"
          tag="Section 03 / Projects"
          title="Selected builds"
          intro="Three things I’ve built. Explore each project, visit its GitHub repository, or check out a live demo."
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

                    <span className="card__code mono-tag">
                      {project.code}
                    </span>
                  </div>

                  <div className="card__body">
                    <h3 className="card__title">
                      <Link href={`/projects/${project.slug}`}>
                        {project.title}
                      </Link>
                    </h3>

                    <p className="card__summary">
                      {project.summary}
                    </p>

                    <ul
                      className="tags"
                      aria-label={`Tech stack for ${project.title}`}
                    >
                      {project.stack.map((tag) => (
                        <li key={tag} className="tag">
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <div className="card__links">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live demo
                        </a>
                      )}

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Source code ↗
                      </a>

                      <Link href={`/projects/${project.slug}`} className="card__more">
                        Read case study{" "}
                        <span className="card__arrow">→</span>
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ============================== SKILLS ============================ */}

        <Section
          id="skills"
          tag="Section 04 / Skills"
          title="Toolkit modules"
          intro="What I reach for most, grouped by the kind of work."
        >
          <div className="skills">
            {SKILL_GROUPS.map((group, index) => (
              <Reveal
                key={group.code}
                variant="wipe"
                delay={index * 140}
              >
                <article className="hud skill-group">
                  <span className="scan" aria-hidden="true" />

                  <span className="skill-group__code mono-tag">
                    {group.code}
                  </span>

                  <h3>{group.title}</h3>

                  <p>{group.note}</p>

                  <ul className="chips">
                    {group.skills.map((skill) => (
                      <li key={skill} className="chip">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ============================== CONTACT ========================== */}

        <Section
          id="contact"
          tag="Section 05 / Contact"
          title="Let’s build something"
          intro="Have a project, a team or a problem you’re stuck on? Send a note and I’ll reply within a couple of days."
        >
          <Reveal variant="up">
            <ContactSection
              email={EMAIL}
              links={CONTACT_LINKS}
            />
          </Reveal>
        </Section>
      </main>

      {/* ============================== FOOTER ============================== */}

      <footer className="footer">
        <div className="container footer__inner">
          <p>
            © {COPYRIGHT_YEAR} {NAME}. Built with Next.js and TypeScript.
          </p>

          <a href="#home" className="footer__top">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
