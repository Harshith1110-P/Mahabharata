"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { characters } from "@/data/characters";
import { Alliance, CharacterRole } from "@/types/character";

const ALLIANCES: { value: Alliance | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pandava", label: "Pandava" },
  { value: "kaurava", label: "Kaurava" },
  { value: "divine", label: "Divine" },
  { value: "neutral", label: "Neutral" },
];

const ROLES: { value: CharacterRole | "all"; label: string }[] = [
  { value: "all", label: "All Roles" },
  { value: "warrior", label: "Warrior" },
  { value: "deity", label: "Deity" },
  { value: "king", label: "King" },
  { value: "queen", label: "Queen" },
  { value: "sage", label: "Sage" },
  { value: "minister", label: "Minister" },
  { value: "prince", label: "Prince" },
];

const allianceBadgeClass: Record<string, string> = {
  pandava: "badge-pandava",
  kaurava: "badge-kaurava",
  divine: "badge-divine",
  neutral: "badge-neutral",
};

export default function CharactersPage() {
  const [search, setSearch] = useState("");
  const [alliance, setAlliance] = useState<Alliance | "all">("all");
  const [role, setRole] = useState<CharacterRole | "all">("all");

  const filtered = useMemo(() => {
    return characters.filter((c) => {
      const matchSearch =
        !search ||
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.otherNames.some((n) => n.toLowerCase().includes(search.toLowerCase())) ||
        c.title?.toLowerCase().includes(search.toLowerCase());
      const matchAlliance = alliance === "all" || c.alliance === alliance;
      const matchRole = role === "all" || c.role === role;
      return matchSearch && matchAlliance && matchRole;
    });
  }, [search, alliance, role]);

  return (
    <div className="chars-page">
      {/* Page Header */}
      <div className="chars-hero">
        <div className="chars-hero__bg" aria-hidden="true" />
        <div className="container">
          <span className="section-eyebrow">The Epic Cast</span>
          <h1 className="chars-hero__title">Characters of the Mahabharata</h1>
          <p className="chars-hero__sub">
            Warriors, sages, deities, and kings — explore the souls who shaped the age of dharma.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="chars-filters-bar">
        <div className="container chars-filters-inner">
          {/* Search */}
          <div className="chars-search">
            <span className="chars-search__icon" aria-hidden="true">🔍</span>
            <input
              id="character-search"
              type="text"
              placeholder="Search by name or title…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="chars-search__input"
              aria-label="Search characters"
            />
            {search && (
              <button
                className="chars-search__clear"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          {/* Alliance filter */}
          <div className="chars-filter-group" role="group" aria-label="Filter by alliance">
            {ALLIANCES.map((a) => (
              <button
                key={a.value}
                className={`chars-filter-btn${alliance === a.value ? " chars-filter-btn--active" : ""}`}
                onClick={() => setAlliance(a.value as Alliance | "all")}
              >
                {a.label}
              </button>
            ))}
          </div>

          {/* Role filter */}
          <select
            id="role-filter"
            className="chars-select"
            value={role}
            onChange={(e) => setRole(e.target.value as CharacterRole | "all")}
            aria-label="Filter by role"
          >
            {ROLES.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results count */}
      <div className="container">
        <p className="chars-count">
          Showing <strong>{filtered.length}</strong> of {characters.length} characters
        </p>
      </div>

      {/* Grid */}
      <div className="container chars-grid">
        {filtered.length === 0 ? (
          <div className="chars-empty">
            <span className="chars-empty__icon">☸</span>
            <p>No characters found. Try adjusting your filters.</p>
          </div>
        ) : (
          filtered.map((char, i) => (
            <Link
              key={char.id}
              href={`/characters/${char.slug}`}
              className="char-card"
              style={{ "--accent": char.colorAccent, animationDelay: `${i * 40}ms` } as React.CSSProperties}
            >
              {/* Top accent bar */}
              <div className="char-card__accent-bar" />

              {/* Header */}
              <div className="char-card__header">
                <span className="char-card__symbol" aria-hidden="true">
                  {char.symbol ?? "⚔️"}
                </span>
                <div>
                  <span className={`badge ${allianceBadgeClass[char.alliance] ?? "badge-neutral"}`}>
                    {char.alliance}
                  </span>
                </div>
              </div>

              {/* Name */}
              <h2 className="char-card__name">{char.name}</h2>
              {char.title && <p className="char-card__title">{char.title}</p>}

              {/* Description */}
              <p className="char-card__desc">{char.description}</p>

              {/* Tags */}
              <div className="char-card__tags">
                <span className="char-card__tag">{char.role}</span>
                <span className="char-card__tag">{char.kingdom.split("/")[0].trim()}</span>
              </div>

              {/* Weapons preview */}
              {char.weapons.length > 0 && (
                <div className="char-card__weapons">
                  <span className="char-card__weapons-label">Weapons:</span>{" "}
                  {char.weapons.slice(0, 2).join(", ")}
                  {char.weapons.length > 2 && (
                    <span className="char-card__weapons-more"> +{char.weapons.length - 2}</span>
                  )}
                </div>
              )}

              {/* CTA */}
              <div className="char-card__footer">
                <span className="char-card__cta">Read Profile →</span>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
