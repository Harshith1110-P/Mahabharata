import Link from "next/link";

const footerColumns = [
  {
    heading: "Characters",
    links: [
      { href: "/characters?filter=pandava", label: "Pandavas" },
      { href: "/characters?filter=kaurava", label: "Kauravas" },
      { href: "/characters?filter=divine", label: "Divine Beings" },
      { href: "/characters?filter=sage", label: "Sages & Rishis" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { href: "/kingdoms", label: "Kingdoms" },
      { href: "/weapons", label: "Weapons & Astras" },
      { href: "/timeline", label: "Epic Timeline" },
      { href: "/war", label: "Kurukshetra War" },
    ],
  },
  {
    heading: "Wisdom",
    links: [
      { href: "/gita", label: "Bhagavad Gita" },
      { href: "/gita/chapters", label: "All 18 Chapters" },
      { href: "/quotes", label: "Sacred Quotes" },
      { href: "/dynasties", label: "Kuru Dynasty Tree" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer" aria-label="Site footer">
      {/* Top divider chakra */}
      <div className="footer__divider" aria-hidden="true">
        <span className="footer__chakra">☸</span>
      </div>

      <div className="footer__inner">
        {/* Brand column */}
        <div className="footer__brand">
          <Link href="/" className="footer__logo" aria-label="Mahabharat Universe Home">
            <span className="footer__logo-icon" aria-hidden="true">☸</span>
            <span>
              <span className="footer__logo-main">Mahabharat</span>{" "}
              <span className="footer__logo-sub">Universe</span>
            </span>
          </Link>
          <p className="footer__tagline">
            Dharma, Karma &amp; the eternal wisdom of the Mahabharata — brought
            to life for the modern seeker.
          </p>
        </div>

        {/* Nav columns */}
        {footerColumns.map((col) => (
          <div key={col.heading} className="footer__col">
            <h3 className="footer__col-heading">{col.heading}</h3>
            <ul className="footer__col-list">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="footer__col-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <p className="footer__copy">
          © {new Date().getFullYear()} Mahabharat Universe. Crafted with devotion.
        </p>
        <p className="footer__shloka">
          &ldquo;यदा यदा हि धर्मस्य ग्लानिर्भवति भारत।&rdquo;
        </p>
      </div>
    </footer>
  );
}
