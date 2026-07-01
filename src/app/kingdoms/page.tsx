import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kingdoms of the Mahabharata",
  description: "Explore the great kingdoms of the Mahabharata — Hastinapura, Panchala, Dwarka, Anga, Gandhara, and more.",
};

const kingdoms = [
  {
    id: "hastinapura", name: "Hastinapura", capital: "Hastinapura", ruler: "Dhritarashtra",
    alliance: "kaurava", icon: "🏛️",
    description: "The ancestral capital of the Kuru dynasty and seat of Dhritarashtra's reign. The epicentre of the political conflict that led to the Kurukshetra war.",
    location: "Upper Doab (modern Uttar Pradesh)",
    notableChars: ["Bhishma", "Dhritarashtra", "Duryodhana", "Karna"],
    color: "#c0392b",
  },
  {
    id: "indraprastha", name: "Indraprastha", capital: "Indraprastha", ruler: "Yudhishthira",
    alliance: "pandava", icon: "✨",
    description: "The legendary city built by the Pandavas with Krishna's help on the barren Khandava forest. Its splendour rivalled Hastinapura and was the seat of Yudhishthira's empire.",
    location: "Near modern Delhi",
    notableChars: ["Yudhishthira", "Arjuna", "Bhima", "Draupadi"],
    color: "#2980b9",
  },
  {
    id: "panchala", name: "Panchala", capital: "Kampilya", ruler: "Drupada",
    alliance: "pandava", icon: "🔥",
    description: "Kingdom of King Drupada and birthplace of Draupadi and Dhrishtadyumna. Became the strongest Pandava ally after the enmity with Drona.",
    location: "Northern India (modern Uttar Pradesh)",
    notableChars: ["Drupada", "Draupadi", "Dhrishtadyumna"],
    color: "#2980b9",
  },
  {
    id: "dwarka", name: "Dwarka", capital: "Dwarka", ruler: "Krishna",
    alliance: "pandava", icon: "🌊",
    description: "The golden city built by Krishna and the Yadavas on the western sea after the fall of Mathura. Said to have been submerged into the ocean after Krishna's departure.",
    location: "Western coast (modern Gujarat)",
    notableChars: ["Krishna", "Balarama", "Satyaki"],
    color: "#7c3aed",
  },
  {
    id: "anga", name: "Anga", capital: "Champa", ruler: "Karna",
    alliance: "kaurava", icon: "☀️",
    description: "The kingdom gifted to Karna by Duryodhana so he could compete with Arjuna as an equal. Karna ruled Anga with justice and generosity.",
    location: "Eastern India (modern Bihar/Bengal)",
    notableChars: ["Karna", "Duryodhana"],
    color: "#f59e0b",
  },
  {
    id: "gandhara", name: "Gandhara", capital: "Taxila", ruler: "Subala / Shakuni",
    alliance: "kaurava", icon: "🎲",
    description: "Kingdom of Shakuni and his father Subala. Gandhari, wife of Dhritarashtra, was the princess of Gandhara. Shakuni's cunning was the kingdom's most dangerous export.",
    location: "Northwest (modern Pakistan/Afghanistan)",
    notableChars: ["Shakuni", "Gandhari"],
    color: "#6b7280",
  },
  {
    id: "virata", name: "Virata", capital: "Viratanagara", ruler: "Virata",
    alliance: "pandava", icon: "🐄",
    description: "The kingdom where the Pandavas spent their incognito 13th year of exile. King Virata later became a key Pandava ally.",
    location: "Rajasthan region",
    notableChars: ["Virata", "Keechaka", "Uttara"],
    color: "#27ae60",
  },
  {
    id: "mathura", name: "Mathura", capital: "Mathura", ruler: "Kamsa (then Krishna)",
    alliance: "pandava", icon: "🪈",
    description: "Birthplace of Krishna and seat of the tyrannical Kamsa. Krishna's slaying of Kamsa here fulfilled his divine birth-purpose.",
    location: "Uttar Pradesh (Braj region)",
    notableChars: ["Krishna", "Kamsa", "Vasudeva", "Devaki"],
    color: "#7c3aed",
  },
];

const allianceBadge: Record<string, string> = {
  pandava: "badge-pandava",
  kaurava: "badge-kaurava",
  neutral: "badge-neutral",
};

export default function KingdomsPage() {
  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="page-header bg-pattern">
        <div className="container">
          <div className="page-header-eyebrow">The Realms of the Epic</div>
          <h1>Kingdoms of the Mahabharata</h1>
          <p>From the gleaming spires of Hastinapura to the submerged city of Dwarka — explore the realms that shaped the age of dharma.</p>
        </div>
      </div>

      {/* Grid */}
      <div className="container section">
        <div className="kingdoms-grid">
          {kingdoms.map((k) => (
            <div
              key={k.id}
              className="kingdom-card glass-card"
              style={{ "--accent": k.color } as React.CSSProperties}
            >
              <div className="kingdom-card__top">
                <span className="kingdom-card__icon" aria-hidden="true">{k.icon}</span>
                <span className={`badge ${allianceBadge[k.alliance] ?? "badge-neutral"}`}>{k.alliance}</span>
              </div>
              <h2 className="kingdom-card__name">{k.name}</h2>
              <div className="kingdom-card__meta">
                <span className="kingdom-card__meta-item">
                  <span className="kingdom-card__meta-label">Capital:</span> {k.capital}
                </span>
                <span className="kingdom-card__meta-item">
                  <span className="kingdom-card__meta-label">Ruler:</span> {k.ruler}
                </span>
                <span className="kingdom-card__meta-item">
                  <span className="kingdom-card__meta-label">Location:</span> {k.location}
                </span>
              </div>
              <p className="kingdom-card__desc">{k.description}</p>
              <div className="kingdom-card__chars">
                <span className="kingdom-card__chars-label">Notable Figures:</span>
                <div className="kingdom-card__chars-list">
                  {k.notableChars.map((c) => (
                    <Link key={c} href={`/characters/${c.toLowerCase()}`} className="kingdom-card__char-link">
                      {c}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
