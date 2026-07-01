import { notFound } from "next/navigation";
import Link from "next/link";
import { characters } from "@/data/characters";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return characters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const char = characters.find((c) => c.slug === slug);
  if (!char) return { title: "Character Not Found" };
  return {
    title: `${char.name} — ${char.title ?? char.role}`,
    description: char.description,
  };
}

const allianceBadge: Record<string, string> = {
  pandava: "badge-pandava",
  kaurava: "badge-kaurava",
  divine: "badge-divine",
  neutral: "badge-neutral",
};

const allianceBorder: Record<string, string> = {
  pandava: "alliance-border-pandava",
  kaurava: "alliance-border-kaurava",
  divine: "alliance-border-divine",
  neutral: "alliance-border-neutral",
};

const eraLabel: Record<string, string> = {
  "pre-war": "Pre-War",
  war: "Kurukshetra War",
  "post-war": "Post-War",
  all: "Throughout Epic",
};

export default async function CharacterDetailPage({ params }: Props) {
  const { slug } = await params;
  const char = characters.find((c) => c.slug === slug);
  if (!char) notFound();

  const others = characters
    .filter((c) => c.id !== char.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 4);

  return (
    <div className="char-detail">
      {/* ── HERO BANNER ── */}
      <div
        className="char-detail__hero"
        style={{ "--accent": char.colorAccent } as React.CSSProperties}
      >
        <div className="char-detail__hero-bg" aria-hidden="true">
          <div className="char-detail__hero-orb" />
        </div>

        <div className="container char-detail__hero-inner">
          {/* Breadcrumb */}
          <nav className="char-detail__breadcrumb" aria-label="Breadcrumb">
            <Link href="/" className="char-detail__bread-link">Home</Link>
            <span aria-hidden="true">›</span>
            <Link href="/characters" className="char-detail__bread-link">Characters</Link>
            <span aria-hidden="true">›</span>
            <span className="char-detail__bread-current">{char.name}</span>
          </nav>

          <div className="char-detail__hero-content">
            {/* Left: identity */}
            <div className="char-detail__identity">
              <div className="char-detail__symbol-wrap" aria-hidden="true">
                <span className="char-detail__symbol">{char.symbol ?? "⚔️"}</span>
              </div>

              <div className="char-detail__meta-row">
                <span className={`badge ${allianceBadge[char.alliance]}`}>
                  {char.alliance}
                </span>
                <span className="badge badge-gold">{char.role}</span>
              </div>

              <h1 className="char-detail__name">{char.name}</h1>
              {char.title && (
                <p className="char-detail__title">{char.title}</p>
              )}
              <p className="char-detail__desc">{char.description}</p>

              {/* Other names */}
              {char.otherNames.length > 0 && (
                <div className="char-detail__other-names">
                  <span className="char-detail__info-label">Also known as:</span>
                  <div className="char-detail__name-tags">
                    {char.otherNames.map((n) => (
                      <span key={n} className="char-detail__name-tag">{n}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right: quick-facts panel */}
            <div className="char-detail__quick-facts glass-card">
              <h2 className="char-detail__qf-title">Quick Facts</h2>
              <div className="char-detail__qf-grid">
                <QuickFact label="Kingdom" value={char.kingdom} />
                {char.clan && <QuickFact label="Clan" value={char.clan} />}
                {char.teacher && <QuickFact label="Teacher" value={char.teacher} />}
                {char.parents.father && <QuickFact label="Father" value={char.parents.father} />}
                {char.parents.mother && <QuickFact label="Mother" value={char.parents.mother} />}
                {char.parents.divine && <QuickFact label="Divine Parent" value={char.parents.divine} />}
                {char.spouse && char.spouse.length > 0 && (
                  <QuickFact label="Spouse(s)" value={char.spouse.join(", ")} />
                )}
                {char.children && char.children.length > 0 && (
                  <QuickFact label="Children" value={char.children.join(", ")} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── BODY ── */}
      <div className="container char-detail__body">
        <div className="char-detail__main">

          {/* Biography */}
          <section className="char-detail__section" aria-labelledby="bio-heading">
            <h2 id="bio-heading" className="char-detail__section-title">Biography</h2>
            <div className="char-detail__divider" />
            <p className="char-detail__bio">{char.longBio}</p>
          </section>

          {/* Major Events */}
          {char.majorEvents.length > 0 && (
            <section className="char-detail__section" aria-labelledby="events-heading">
              <h2 id="events-heading" className="char-detail__section-title">Major Events</h2>
              <div className="char-detail__divider" />
              <div className="char-detail__events">
                {char.majorEvents.map((ev, i) => (
                  <div
                    key={i}
                    className={`char-detail__event ${allianceBorder[char.alliance]}`}
                  >
                    <div className="char-detail__event-header">
                      <span className="char-detail__event-title">{ev.title}</span>
                      <span className="badge badge-gold char-detail__event-era">
                        {eraLabel[ev.era] ?? ev.era}
                      </span>
                    </div>
                    <p className="char-detail__event-desc">{ev.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Legacy */}
          <section className="char-detail__section" aria-labelledby="legacy-heading">
            <h2 id="legacy-heading" className="char-detail__section-title">Legacy</h2>
            <div className="char-detail__divider" />
            <p className="char-detail__bio">{char.legacy}</p>
          </section>

          {/* Interesting Facts */}
          {char.interestingFacts.length > 0 && (
            <section className="char-detail__section" aria-labelledby="facts-heading">
              <h2 id="facts-heading" className="char-detail__section-title">Interesting Facts</h2>
              <div className="char-detail__divider" />
              <ul className="char-detail__facts">
                {char.interestingFacts.map((fact, i) => (
                  <li key={i} className="char-detail__fact">
                    <span className="char-detail__fact-bullet" aria-hidden="true">☸</span>
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Quotes */}
          {char.quotes && char.quotes.length > 0 && (
            <section className="char-detail__section" aria-labelledby="quotes-heading">
              <h2 id="quotes-heading" className="char-detail__section-title">Sacred Words</h2>
              <div className="char-detail__divider" />
              <div className="char-detail__quotes">
                {char.quotes.map((q, i) => (
                  <blockquote key={i} className="blockquote char-detail__quote">
                    &ldquo;{q}&rdquo;
                    <cite className="char-detail__quote-cite">— {char.name}</cite>
                  </blockquote>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* ── SIDEBAR ── */}
        <aside className="char-detail__sidebar" aria-label="Character attributes">

          {/* Weapons */}
          {char.weapons.length > 0 && (
            <div className="char-detail__sidebar-card glass-card">
              <h3 className="char-detail__sidebar-title">⚔️ Weapons</h3>
              <ul className="char-detail__tag-list">
                {char.weapons.map((w) => (
                  <li key={w} className="char-detail__tag">{w}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Divine Powers */}
          {char.divinePowers && char.divinePowers.length > 0 && (
            <div className="char-detail__sidebar-card glass-card">
              <h3 className="char-detail__sidebar-title">✨ Divine Powers</h3>
              <ul className="char-detail__tag-list">
                {char.divinePowers.map((p) => (
                  <li key={p} className="char-detail__tag char-detail__tag--divine">{p}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Personality */}
          <div className="char-detail__sidebar-card glass-card">
            <h3 className="char-detail__sidebar-title">🧠 Personality</h3>
            <div className="char-detail__trait-list">
              {char.personality.map((t) => (
                <span key={t} className="char-detail__trait">{t}</span>
              ))}
            </div>
          </div>

          {/* Strengths */}
          <div className="char-detail__sidebar-card glass-card">
            <h3 className="char-detail__sidebar-title">💪 Strengths</h3>
            <ul className="char-detail__attr-list">
              {char.strengths.map((s) => (
                <li key={s} className="char-detail__attr char-detail__attr--strength">
                  <span aria-hidden="true">✓</span> {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="char-detail__sidebar-card glass-card">
            <h3 className="char-detail__sidebar-title">⚠️ Weaknesses</h3>
            <ul className="char-detail__attr-list">
              {char.weaknesses.map((w) => (
                <li key={w} className="char-detail__attr char-detail__attr--weakness">
                  <span aria-hidden="true">✗</span> {w}
                </li>
              ))}
            </ul>
          </div>

          {/* Allies */}
          {char.allies.length > 0 && (
            <div className="char-detail__sidebar-card glass-card">
              <h3 className="char-detail__sidebar-title">🤝 Allies</h3>
              <div className="char-detail__people-list">
                {char.allies.map((a) => (
                  <span key={a} className="char-detail__person char-detail__person--ally">{a}</span>
                ))}
              </div>
            </div>
          )}

          {/* Rivals */}
          {char.rivals.length > 0 && (
            <div className="char-detail__sidebar-card glass-card">
              <h3 className="char-detail__sidebar-title">⚔️ Rivals</h3>
              <div className="char-detail__people-list">
                {char.rivals.map((r) => (
                  <span key={r} className="char-detail__person char-detail__person--rival">{r}</span>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* ── MORE CHARACTERS ── */}
      <section className="char-detail__more section" aria-labelledby="more-heading">
        <div className="container">
          <h2 id="more-heading" className="char-detail__more-title">Explore More Characters</h2>
          <div className="char-detail__more-grid">
            {others.map((c) => (
              <Link
                key={c.id}
                href={`/characters/${c.slug}`}
                className="char-more-card"
                style={{ "--accent": c.colorAccent } as React.CSSProperties}
              >
                <span className="char-more-card__symbol" aria-hidden="true">{c.symbol ?? "⚔️"}</span>
                <div>
                  <span className={`badge ${allianceBadge[c.alliance]}`}>{c.alliance}</span>
                </div>
                <h3 className="char-more-card__name">{c.name}</h3>
                <p className="char-more-card__title">{c.title}</p>
                <p className="char-more-card__desc">{c.description}</p>
                <span className="char-more-card__cta">Read Profile →</span>
              </Link>
            ))}
          </div>
          <div className="char-detail__more-cta">
            <Link href="/characters" className="btn btn-outline">← Back to All Characters</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function QuickFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="char-detail__qf-item">
      <span className="char-detail__qf-label">{label}</span>
      <span className="char-detail__qf-value">{value}</span>
    </div>
  );
}
