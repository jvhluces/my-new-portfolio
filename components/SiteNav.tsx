"use client";

import { useEffect, useState } from "react";

export interface SiteNavItem {
  label: string;
  /** In-page anchor such as "#about". */
  href: string;
}

interface SiteNavProps {
  brand: string;
  items: ReadonlyArray<SiteNavItem>;
  cvUrl: string;
}

const SCROLLED_THRESHOLD_PX = 24;

/**
 * Top bar: brand on the left, a pill of section links in the centre, CV action on the right.
 * It floats transparently over the hero and gains a blurred background once you scroll.
 * The active pill follows the section in view; below 820px it becomes a drawer menu.
 */
export default function SiteNav({ brand, items, cvUrl }: SiteNavProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.href.slice(1) ?? "");
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  // Active-section indicator: a section is "active" while it crosses a thin band mid-viewport.
  useEffect(() => {
    const sections: HTMLElement[] = items
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((node): node is HTMLElement => node !== null);
    if (sections.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  // Solid background after the page has been scrolled a little.
  useEffect(() => {
    const onScroll = (): void => setScrolled(window.scrollY > SCROLLED_THRESHOLD_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer with Escape, and when the viewport grows past the mobile breakpoint.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onResize = (): void => {
      if (window.innerWidth > 820) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const closeMenu = (): void => setMenuOpen(false);

  const renderLinks = (onNavigate?: () => void) =>
    items.map((item) => (
      <a
        key={item.href}
        className="nav__link"
        href={item.href}
        aria-current={item.href.slice(1) === activeId ? "true" : undefined}
        onClick={onNavigate}
      >
        {item.label}
      </a>
    ));

  return (
    <header className={`nav ${scrolled || menuOpen ? "nav--solid" : ""}`}>
      <div className="container nav__inner">
        <a className="nav__brand" href="#home" aria-label={`${brand}, back to top`}>
          <span className="nav__dot" aria-hidden="true" />
          <span className="nav__name">{brand}</span>
        </a>

        <nav aria-label="Primary" className="nav__pill nav__desktop">
          {renderLinks()}
        </nav>

        <a
          className="btn btn--small btn--primary nav__cta nav__desktop"
          href={cvUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open CV
        </a>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="nav__burger" aria-hidden="true" />
        </button>
      </div>

      {menuOpen ? (
        <nav id="mobile-menu" aria-label="Mobile" className="nav__drawer">
          {renderLinks(closeMenu)}
          <a
            className="btn btn--primary"
            href={cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Open CV
          </a>
        </nav>
      ) : null}
    </header>
  );
}