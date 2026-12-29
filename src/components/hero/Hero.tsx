"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import petalsStrip from "./assets/petals-dew-strip.jpg";
import portrait from "./assets/portrait.jpg";
import dot from "./assets/dot.svg";
import { usePageIntro } from "../page-intro/PageIntro";
import { HeroFlower } from "../flower/HeroFlower";
import "./hero.css";

// Social links are placeholders until the real profile URLs are provided.
const contacts = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nataliia-soichuk-474858375" },
  { label: "Facebook", href: "https://facebook.com/nataliia.soichuk" },
];

// Projects, How I think and Contact are the buttons under the headline, so the menu
// keeps only what has no button.
const navLinks = [
  { label: "Work", href: "/work" },
  { label: "About Me", href: "#about" },
];

// The first screen is laid out on three fixed artboards from Figma
// (desktop 1440, tablet 768, phone 390) and scaled to the window width.
const ARTBOARDS = [
  { query: "(max-width: 599px)", width: 390, maxZoom: 1.2 },
  { query: "(max-width: 1023px)", width: 768, maxZoom: 1.33 },
  { query: "all", width: 1440, maxZoom: 1 },
];

function useArtboardZoom() {
  useLayoutEffect(() => {
    const update = () => {
      const board = ARTBOARDS.find((b) => window.matchMedia(b.query).matches)!;
      const zoom = Math.min(board.maxZoom, document.documentElement.clientWidth / board.width);
      document.documentElement.style.setProperty("--hero-zoom", String(zoom));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
}

export default function Hero() {
  useArtboardZoom();
  const root = useRef<HTMLDivElement>(null);
  usePageIntro(root);

  return (
    <div ref={root} className="hero" data-intro-root="">
      <HeroFlower className="hero__flower" />
      <div className="hero__fade" aria-hidden />
      <Image className="hero__leaf" src={petalsStrip} alt="" priority />
      <div className="hero__leaf-shade" aria-hidden />

      <header className="hero__header">
        <div className="brand" data-intro="logo">
          <div className="brand__logo" aria-label="NS.">
            NS<span>.</span>
          </div>
          <div className="brand__text">
            <p className="brand__name">Nataliia Soichuk</p>
            <p className="brand__role">UX/UI designer</p>
          </div>
        </div>
        <nav className="nav" aria-label="Main">
          {navLinks.map((l) => (
            <Link key={l.href} className="nav__link" href={l.href}>
              {l.label}
            </Link>
          ))}
          <span className="nav__divider" aria-hidden />
          <a className="btn-resume" href="/Nataliia-Soichuk-CV.pdf" download aria-label="Download Resume">
            <span className="btn-resume__full">Download Resume</span>
            <span className="btn-resume__short" aria-hidden>Resume ↓</span>
          </a>
        </nav>
      </header>

      <div className="hero__rail" aria-hidden />
      <aside className="location">
        <div className="location__row">
          <Image className="location__dot" src={dot} alt="" width={8} height={8} />
          <p className="location__title">Open to work</p>
          <p className="location__sub">Junior or intern role</p>
        </div>
        <div className="location__row">
          <p className="location__title location__title--gap">Based in England, UK</p>
          <p className="location__sub">
            Remote<span className="sep-wide"> · </span>
            <span className="sep-narrow">, </span>UK, Europe &amp; Ukraine
          </p>
        </div>
      </aside>
      <p className="hero__scroll">Scroll ↓</p>

      <h1 className="headline" data-intro="letters">
        Junior UX/UI Designer <span className="headline__accent">with a business background</span>
      </h1>

      <section className="intro">
        <p className="intro__sub" data-intro="text">
          20+ years in export operations, now designing web and mobile products. Keen to grow in a
          startup or agency.
        </p>
        <div className="intro__buttons">
          <a className="btn btn--primary" href="#projects" data-intro="button">
            <span>View Projects</span>
            <span className="btn__arrow">→</span>
          </a>
          <a className="btn btn--secondary" href="#how-i-think" data-intro="button">How I think</a>
          <a className="btn btn--secondary" href="#contact" data-intro="button">Contact Me</a>
        </div>
      </section>

      <div className="portrait" data-intro="photo" data-parallax="">
        <div className="portrait__glass" />
        <Image className="portrait__img" src={portrait} alt="Portrait of Nataliia Soichuk" priority />
        <div className="portrait__shade" />
        <div className="portrait__sheen" />
      </div>

      <div className="hero__footer-line" data-reveal="line" aria-hidden />
      <footer className="contacts">
        <a className="contacts__email" href="mailto:nataliiasoichuk@gmail.com">
          nataliiasoichuk@gmail.com
        </a>
        {contacts.map((c) => (
          <a
            key={c.label}
            className="contacts__link"
            href={c.href}
            {...(c.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
          >
            {c.label} ↗
          </a>
        ))}
      </footer>
    </div>
  );
}
