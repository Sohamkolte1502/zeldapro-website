import { Link } from "react-router-dom";
import HeroBackground from "./HeroBackground";
import HeroMorph from "./HeroMorph";
import s from "./HeroFlock.module.css";

const CARDS = [
  { cls: "cardA", title: "Agentic AI", text: "Assistants and workflow automation" },
  { cls: "cardB", title: "Cloud & DevOps", text: "Reliable delivery pipelines" },
];
const STRIP = [
  {
    title: "AI Solutions",
    text: "Agentic and applied AI built for production",
    href: "/ai-solutions",
    icon: <path d="M0-11 L3-3 L11 0 L3 3 L0 11 L-3 3 L-11 0 L-3-3Z" />,
  },
  {
    title: "Software Engineering",
    text: "Modern, secure, scalable platforms",
    href: "/software",
    icon: <path d="M-6-8 L-13 0 L-6 8 M6-8 L13 0 L6 8 M2-11 L-2 11" />,
  },
  {
    title: "Connected Technologies",
    text: "Cloud, data and integration that work as one",
    href: "/innovation",
    icon: (
      <>
        <circle cx="-8" cy="-6" r="3" />
        <circle cx="9" cy="-3" r="3" />
        <circle cx="0" cy="9" r="3" />
        <path d="M-6-5 L7-3 M-8-3 L-1 7 M7 0 L2 7" />
      </>
    ),
  },
];

export default function HeroFlock() {
  return (
    <section className={s.hero}>
      <HeroBackground />
      <div className={s.heroContent}>
        <div className={s.copy}>
          <span className={s.eyebrow}>
            <i /> AI &amp; SOFTWARE ENGINEERING
          </span>
          <h1 className={s.title}>Engineering intelligence for a smarter enterprise.</h1>
          <p className={s.lead}>
            We help enterprises harness AI, modern software engineering and connected technologies to transform operations,
            unlock new possibilities and build lasting advantage.
          </p>
          <div className={s.actions}>
            <Link className={s.primary} to="/contact">
              Talk to our experts ↗
            </Link>
            <Link className={s.secondary} to="/services">
              Explore our services
            </Link>
          </div>
        </div>

        <div className={s.vis}>
          <div className={s.morphWrap}>
            <HeroMorph />
          </div>
          {CARDS.map((k) => (
            <div key={k.cls} className={`${s.card} ${s[k.cls]}`} aria-hidden="true">
              <b>{k.title}</b>
              <span>{k.text}</span>
            </div>
          ))}
        </div>

        <nav className={s.strip} aria-label="Capabilities">
          {STRIP.map((it) => (
            <Link key={it.title} to={it.href}>
              <span className={s.ic}>
                <svg width="22" height="22" viewBox="-14 -14 28 28" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  {it.icon}
                </svg>
              </span>
              <span className={s.stripText}>
                <b>{it.title}</b>
                <span>{it.text}</span>
              </span>
              <em>↗</em>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}