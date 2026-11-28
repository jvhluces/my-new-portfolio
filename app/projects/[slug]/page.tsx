
import Link from "next/link";

const projects = {
  python: {
    title: "Python Hand Tracking System",
    category: "Computer Vision",
    code: "PROJECT_01",
    description:
      "A real-time hand tracking and gesture recognition system built using Python, OpenCV, and MediaPipe. Review the repository for the implemented functionality and setup requirements.",
    tags: ["Python", "OpenCV", "MediaPipe"],
    image: "/projects/python.png",
    githubUrl: "https://github.com/jvhluces/boring",
    liveDemo: null as string | null,
    status: "In Development",
    features: [
      "Python-based computer vision project",
      "Uses OpenCV and MediaPipe",
      "Designed for camera-based hand tracking",
    ],
    requirements: [
      "Python installed on your computer",
      "A compatible webcam, if required by the code",
      "Dependencies listed in the repository",
    ],
    instructions:
      "Open the repository and read its README and dependency files. Install the listed packages and run the documented entry-point script. This project may require a local Python environment and camera access.",
  },
  vault: {
    title: "Media Vault Web App",
    category: "Web Application",
    code: "PROJECT_02",
    description:
      "A media storage and organization web application using HTML, CSS, JavaScript, PHP, and MySQL.",
    tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    image: "/projects/vault.png",
    githubUrl: "https://github.com/jvhluces/Vault-website",
    liveDemo: null as string | null,
    status: "In Development",
    features: [
      "Web-based media interface",
      "Media organization application",
      "PHP and MySQL technology stack",
    ],
    requirements: [
      "PHP-compatible local server such as XAMPP, if required",
      "MySQL, if required by the project",
      "Database setup files from the repository",
    ],
    instructions:
      "Open the repository and follow its README. If the project uses PHP and MySQL, configure the local server and database using the actual project files.",
  },
  "event-management": {
    title: "Event Management System",
    category: "Web Application",
    code: "PROJECT_03",
    description:
      "An event management platform designed to organize events, manage participants, and handle event-related activities.",
    tags: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "Bootstrap"],
    image: "/projects/event-management.png",
    githubUrl: "https://github.com/jvhluces/event_management_system",
    liveDemo: null as string | null,
    status: "In Development",
    features: [
      "Event management interface",
      "Participant and registration management",
      "PHP and MySQL database integration",
      "Bootstrap-based interface",
    ],
    requirements: [
      "PHP-compatible local server such as XAMPP",
      "MySQL database",
      "Database setup files from the repository",
    ],
    instructions:
      "Open the repository and read its README. Configure the local server and database based on the actual files in the repository, then access the application using your local server URL.",
  },
};

type ProjectSlug = keyof typeof projects;

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export default async function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects[slug as ProjectSlug];

  if (!project) {
    return (
      <main className="project-page">
        <div className="container project-not-found hud">
          <span className="mono-tag">SYSTEM / 404</span>
          <h1>Project not found.</h1>
          <p>The requested project could not be located.</p>
          <Link href="/#projects" className="btn btn--primary">
            ← Back to Projects
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="project-page">
      {/* Decorative background */}
      <div className="project-ambient" aria-hidden="true">
        <span className="project-ambient__circle" />
        <span className="project-ambient__line" />
        <span className="project-ambient__cross">+</span>
      </div>

      {/* Header navigation */}
      <header className="project-topbar">
        <div className="container project-topbar__inner">
          <Link href="/#projects" className="project-brand">
            <span className="nav__dot" />
            JANINE LUCES
          </Link>

          <span className="mono-tag">PORTFOLIO / PROJECT ARCHIVE</span>

          <Link href="/#projects" className="project-back">
            ← Back to Portfolio
          </Link>
        </div>
      </header>

      <div className="container project-content">
        {/* Project heading */}
        <section className="project-heading">
          <div className="project-heading__meta">
            <span className="mono-tag">{project.code}</span>
            <span className="project-meta-line" />
            <span className="mono-tag">{project.category}</span>
          </div>

          <h1>{project.title}</h1>

          <p className="project-heading__description">
            {project.description}
          </p>

          <div className="project-tags">
            {project.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>

          <div className="project-status">
            <span className="project-status__dot" />
            {project.status}
          </div>
        </section>

        {/* Main preview */}
        <section className="project-preview hud">
          <div className="project-preview__top">
            <div className="project-preview__lights">
              <span />
              <span />
              <span />
            </div>
            <span className="mono-tag">VISUAL_PREVIEW.png</span>
            <span className="project-preview__index">01 / 01</span>
          </div>

          <div className="project-preview__image">
            <img src={project.image} alt={`${project.title} preview`} />
            <span className="project-preview__corner">
              PROJECT SCREENSHOT
            </span>
          </div>
        </section>

        {/* Action buttons */}
        <section className="project-actions">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary project-action"
          >
            View GitHub Repository <span>↗</span>
          </a>

          {project.liveDemo ? (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn project-action"
            >
              Open Live Demo <span>↗</span>
            </a>
          ) : (
            <div className="project-demo-disabled">
              <span>◷</span> LIVE DEMO / COMING SOON
            </div>
          )}
        </section>

        {/* Information panels */}
        <section className="project-information">
          <article className="project-panel hud">
            <div className="project-panel__header">
              <span className="mono-tag">01 / OVERVIEW</span>
              <span className="project-panel__symbol">✳</span>
            </div>

            <h2>Project Highlights</h2>
            <p className="project-panel__intro">
              Key aspects and technologies used in this project.
            </p>

            <ul className="project-list">
              {project.features.map((feature, index) => (
                <li key={feature}>
                  <span className="project-list__number">
                    0{index + 1}
                  </span>
                  <span>{feature}</span>
                  <span className="project-list__check">✓</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="project-panel hud">
            <div className="project-panel__header">
              <span className="mono-tag">02 / DOCUMENTATION</span>
              <span className="project-panel__symbol">⌘</span>
            </div>

            <h2>Getting Started</h2>
            <p className="project-panel__intro">
              Requirements and instructions for exploring the project.
            </p>

            <ul className="project-requirements">
              {project.requirements.map((requirement) => (
                <li key={requirement}>
                  <span>+</span>
                  {requirement}
                </li>
              ))}
            </ul>

            <p className="project-instructions">
              {project.instructions}
            </p>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-source-link"
            >
              Explore source code and setup files <span>↗</span>
            </a>
          </article>
        </section>

        {/* Bottom navigation */}
        <section className="project-bottom">
          <div>
            <span className="mono-tag">END OF PROJECT FILE</span>
            <p>Built with curiosity. Developed with purpose.</p>
          </div>

          <Link href="/#projects" className="btn">
            ← Explore More Projects
          </Link>
        </section>
      </div>

      <footer className="project-footer">
        <div className="container project-footer__inner">
          <span>© 2026 JANINE LUCES</span>
          <span className="mono-tag">DEVELOPER PORTFOLIO / PH</span>
        </div>
      </footer>
    </main>
  );
}
