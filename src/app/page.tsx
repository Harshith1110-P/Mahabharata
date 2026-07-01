"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const gitaQuotes = [
  { text: "You have a right to perform your prescribed duties, but you are not entitled to the fruits of your actions.", chapter: "Chapter 3, Verse 47" },
  { text: "Whenever there is a decline in dharma and a rise of evil, I manifest myself.", chapter: "Chapter 4, Verse 7" },
  { text: "The soul is never born nor dies at any time. It has not come into being and will not come into being.", chapter: "Chapter 2, Verse 20" },
  { text: "Of all the marvels, the greatest is that men see death all around yet believe they shall never die.", chapter: "Yaksha Prashna, Vana Parva" },
  { text: "Abandon all varieties of dharma and simply surrender unto Me. I shall deliver you from all sinful reactions.", chapter: "Chapter 18, Verse 66" },
  { text: "Change is the law of the universe. You can be a millionaire or a pauper in an instant. What you know, what you experience, is your own truth.", chapter: "Bhagavad Gita" },
];

const stats = [
  { value: "18", label: "Parvas (Books)", icon: "📖" },
  { value: "100,000+", label: "Verses", icon: "🕉️" },
  { value: "18", label: "Days of War", icon: "⚔️" },
  { value: "20+", label: "Characters", icon: "👥" },
  { value: "10", label: "Kingdoms", icon: "🏛️" },
  { value: "18", label: "Gita Chapters", icon: "🪈" },
];

const features = [
  {
    href: "/characters",
    icon: "👥",
    title: "Characters",
    description: "Explore 20+ detailed profiles — warriors, sages, queens, and divine beings who shaped the epic.",
    color: "#3b82f6",
    gradient: "linear-gradient(135deg, rgba(59,130,246,0.15), rgba(59,130,246,0.05))",
  },
  {
    href: "/timeline",
    icon: "⏳",
    title: "Epic Timeline",
    description: "From the birth of the Kuru dynasty to Yudhishthira's final journey — every pivotal moment.",
    color: "#f59e0b",
    gradient: "linear-gradient(135deg, rgba(245,158,11,0.15), rgba(245,158,11,0.05))",
  },
  {
    href: "/kurukshetra",
    icon: "⚔️",
    title: "Kurukshetra War",
    description: "The 18-day war that ended an age — commanders, deaths, and turning points of every day.",
    color: "#ef4444",
    gradient: "linear-gradient(135deg, rgba(239,68,68,0.15), rgba(239,68,68,0.05))",
  },
  {
    href: "/kingdoms",
    icon: "🏛️",
    title: "Kingdoms",
    description: "The great kingdoms of ancient India — their rulers, alliances, and roles in the epic.",
    color: "#22c55e",
    gradient: "linear-gradient(135deg, rgba(34,197,94,0.15), rgba(34,197,94,0.05))",
  },
  {
    href: "/gita",
    icon: "🪈",
    title: "Bhagavad Gita",
    description: "All 18 chapters of Krishna's divine discourse — the greatest philosophical text ever spoken.",
    color: "#a855f7",
    gradient: "linear-gradient(135deg, rgba(168,85,247,0.15), rgba(168,85,247,0.05))",
  },
  {
    href: "/family-tree",
    icon: "🌳",
    title: "Family Tree",
    description: "The complete Kuru dynasty genealogy — trace every bloodline from Shantanu to Parikshit.",
    color: "#d4a843",
    gradient: "linear-gradient(135deg, rgba(212,168,67,0.15), rgba(212,168,67,0.05))",
  },
];

export default function HomePage() {
  const [currentQuote, setCurrentQuote] = useState(0);
  const [visible, setVisible] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % gitaQuotes.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="hero" ref={heroRef}>
        {/* Background particles */}
        <div className="hero__bg" aria-hidden="true">
          <div className="hero__particle hero__particle--1" />
          <div className="hero__particle hero__particle--2" />
          <div className="hero__particle hero__particle--3" />
          <div className="hero__glow hero__glow--1" />
          <div className="hero__glow hero__glow--2" />
        </div>

        <div className={`hero__content ${visible ? "hero__content--visible" : ""}`}>
          {/* Sanskrit eyebrow */}
          <div className="hero__shloka" aria-label="Sanskrit shloka">
            <span className="hero__shloka-text">
              यदा यदा हि धर्मस्य ग्लानिर्भवति भारत
            </span>
            <span className="hero__shloka-sep">✦</span>
            <span className="hero__shloka-text">
              अभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम्
            </span>
          </div>

          {/* Main title */}
          <h1 className="hero__title">
            <span className="hero__title-main">MAHABHARAT</span>
            <span className="hero__title-sub">UNIVERSE</span>
          </h1>

          <p className="hero__desc">
            The most immersive digital encyclopedia of the Mahabharata.
            <br />
            Explore characters, kingdoms, the Kurukshetra war, and the eternal wisdom of the Bhagavad Gita.
          </p>

          <div className="hero__actions">
            <Link href="/characters" className="btn btn-gold hero__btn">
              Explore Characters
            </Link>
            <Link href="/timeline" className="btn btn-outline hero__btn">
              View Timeline
            </Link>
          </div>

          {/* Rotating quote */}
          <div className="hero__quote-box" aria-live="polite">
            <span className="hero__quote-mark">"</span>
            <p className="hero__quote-text">{gitaQuotes[currentQuote].text}</p>
            <span className="hero__quote-source">— {gitaQuotes[currentQuote].chapter}</span>
          </div>
        </div>

        <div className="hero__scroll-indicator" aria-hidden="true">
          <div className="hero__scroll-line" />
          <span className="hero__scroll-label">Scroll to explore</span>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="stats-bar" aria-label="Epic statistics">
        <div className="container">
          <div className="stats-bar__grid">
            {stats.map((stat) => (
              <div key={stat.label} className="stats-bar__item">
                <span className="stats-bar__icon" aria-hidden="true">{stat.icon}</span>
                <span className="stats-bar__value">{stat.value}</span>
                <span className="stats-bar__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURES GRID ===== */}
      <section className="section features-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Explore the Epic</span>
            <h2 className="section-title">The World of Mahabharata</h2>
            <p className="section-subtitle">
              Dive into the greatest narrative ever composed — a story of dharma, war, love, betrayal, and divine wisdom.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature, i) => (
              <Link
                key={feature.href}
                href={feature.href}
                className="feature-card"
                style={{
                  "--feature-color": feature.color,
                  "--feature-gradient": feature.gradient,
                  animationDelay: `${i * 80}ms`,
                } as React.CSSProperties}
              >
                <div className="feature-card__icon" aria-hidden="true">
                  {feature.icon}
                </div>
                <h3 className="feature-card__title">{feature.title}</h3>
                <p className="feature-card__desc">{feature.description}</p>
                <span className="feature-card__arrow" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EPIC QUOTE SECTION ===== */}
      <section className="section gita-banner">
        <div className="container">
          <div className="gita-banner__inner">
            <div className="gita-banner__om" aria-hidden="true">ॐ</div>
            <h2 className="gita-banner__title">The Eternal Teaching</h2>
            <blockquote className="gita-banner__quote">
              <p>"Abandon all varieties of dharma and simply surrender unto Me.<br />
              I shall deliver you from all sinful reactions. Do not fear."</p>
              <footer className="gita-banner__attribution">
                — <cite>Lord Krishna, Bhagavad Gita 18.66</cite>
              </footer>
            </blockquote>
            <Link href="/gita" className="btn btn-outline">
              Read the Bhagavad Gita →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FEATURED CHARACTERS ===== */}
      <section className="section featured-chars-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Key Figures</span>
            <h2 className="section-title">The Great Warriors</h2>
          </div>

          <div className="char-spotlight-grid">
            {[
              { name: "Arjuna", title: "The Peerless Archer", alliance: "pandava", icon: "🏹", color: "#3b82f6", slug: "arjuna" },
              { name: "Krishna", title: "The Divine Charioteer", alliance: "divine", icon: "🪈", color: "#7c3aed", slug: "krishna" },
              { name: "Karna", title: "The Tragic Hero of the Sun", alliance: "kaurava", icon: "☀️", color: "#f59e0b", slug: "karna" },
              { name: "Bhishma", title: "The Grandsire of Kuru", alliance: "kaurava", icon: "⚔️", color: "#64748b", slug: "bhishma" },
              { name: "Draupadi", title: "The Firebrand Princess", alliance: "pandava", icon: "🔥", color: "#ec4899", slug: "draupadi" },
              { name: "Duryodhana", title: "Crown Prince of Hastinapura", alliance: "kaurava", icon: "🏛️", color: "#dc2626", slug: "duryodhana" },
            ].map((char) => (
              <Link
                key={char.slug}
                href={`/characters/${char.slug}`}
                className="char-spotlight-card"
                style={{ "--char-color": char.color } as React.CSSProperties}
              >
                <div className="char-spotlight-icon" aria-hidden="true">{char.icon}</div>
                <div className="char-spotlight-info">
                  <h3 className="char-spotlight-name">{char.name}</h3>
                  <p className="char-spotlight-title">{char.title}</p>
                  <span className={`badge badge-${char.alliance}`}>{char.alliance}</span>
                </div>
                <div className="char-spotlight-arrow" aria-hidden="true">→</div>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Link href="/characters" className="btn btn-outline">
              View All Characters →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
