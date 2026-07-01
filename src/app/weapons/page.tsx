import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Weapons & Astras of the Mahabharata",
  description: "Explore the divine weapons, celestial astras, and legendary arms of the Mahabharata.",
};

const weapons = [
  { id: "gandiva", name: "Gandiva", type: "Bow", wielder: "Arjuna", icon: "🏹", origin: "Gift from Agni and Varuna", power: "Fires 100 arrows simultaneously, never misses target, never tires its wielder", color: "#3b82f6" },
  { id: "sudarshana", name: "Sudarshana Chakra", type: "Disc", wielder: "Krishna", icon: "🌀", origin: "Created by Vishwakarma from the sun's rays", power: "Returns to its wielder after striking; can destroy entire armies; never fails to kill its target", color: "#7c3aed" },
  { id: "kaumodaki", name: "Kaumodaki", type: "Mace", wielder: "Krishna / Bhima", icon: "🏏", origin: "Divine mace of Lord Vishnu", power: "Unstoppable force; strikes with divine power beyond mortal strength", color: "#7c3aed" },
  { id: "vijaya", name: "Vijaya Bow", type: "Bow", wielder: "Karna / Indra", icon: "🏹", origin: "Crafted by Vishwakarma for Indra", power: "Equal in power to Arjuna's Gandiva; ensures victory to its wielder", color: "#f59e0b" },
  { id: "sharanga", name: "Saranga", type: "Bow", wielder: "Krishna / Vishnu", icon: "🏹", origin: "Divine bow of Vishnu", power: "One of the divine bows capable of wielding celestial astras", color: "#7c3aed" },
  { id: "pashupatastra", name: "Pashupatastra", type: "Astra", wielder: "Arjuna", icon: "⚡", origin: "Personal weapon of Lord Shiva", power: "Can destroy the entire universe if used; can eliminate any being regardless of their power", color: "#3b82f6" },
  { id: "brahmastra", name: "Brahmastra", type: "Astra", wielder: "Drona, Ashwatthama, Arjuna, Karna", icon: "🌟", origin: "Created by Lord Brahma", power: "Capable of destroying entire planets; causes eternal drought where it strikes; two Brahmastras colliding can destroy creation", color: "#d4a843" },
  { id: "vasavi", name: "Vasavi Shakti", type: "Dart", wielder: "Karna (from Indra)", icon: "💫", origin: "Given by Indra in exchange for Karna's Kavacha-Kundala", power: "Infallible single-use weapon that can kill any being regardless of divine protection", color: "#f59e0b" },
  { id: "nagastra", name: "Nagastra", type: "Astra", wielder: "Karna", icon: "🐍", origin: "Serpent weapon blessed by Takshaka's son Ashwasena", power: "A serpent missile seeking Arjuna — deflected by Krishna pressing the chariot into the earth", color: "#f59e0b" },
  { id: "narayanastra", name: "Narayanastra", type: "Astra", wielder: "Ashwatthama", icon: "🌊", origin: "Personal weapon of Lord Vishnu / Narayana", power: "Launches millions of lethal missiles; the only counter is to prostrate before it — resist and it intensifies", color: "#d4a843" },
  { id: "kavacha-kundala", name: "Kavacha-Kundala", type: "Armour", wielder: "Karna (until given away)", icon: "🛡️", origin: "Born with Karna as natural armour — a gift from Surya", power: "Made Karna invulnerable to any weapon while worn; given away to Indra in an act of supreme generosity", color: "#f59e0b" },
  { id: "gadayudha", name: "Gada (Mace Fighting)", type: "Mace", wielder: "Duryodhana, Bhima", icon: "🏏", origin: "The mace was the supreme weapon of Kshatriyas", power: "Duryodhana and Bhima were both taught by Balarama — considered the greatest mace fighters of their age", color: "#dc2626" },
];

const typeColors: Record<string, string> = {
  Bow: "badge-pandava", Astra: "badge-divine", Disc: "badge-divine",
  Mace: "badge-kaurava", Dart: "badge-gold", Armour: "badge-neutral",
};

export default function WeaponsPage() {
  return (
    <div className="page-wrapper">
      <div className="page-header bg-pattern">
        <div className="container">
          <div className="page-header-eyebrow">Divine Armaments</div>
          <h1>Weapons & Astras</h1>
          <p>Celestial bows, world-destroying mantras, divine armour — the sacred arsenal of the greatest warriors who ever lived.</p>
        </div>
      </div>

      <div className="container section">
        <div className="weapons-grid">
          {weapons.map((w) => (
            <div
              key={w.id}
              className="weapon-card glass-card"
              style={{ "--accent": w.color } as React.CSSProperties}
            >
              <div className="weapon-card__top">
                <span className="weapon-card__icon" aria-hidden="true">{w.icon}</span>
                <span className={`badge ${typeColors[w.type] ?? "badge-gold"}`}>{w.type}</span>
              </div>
              <h2 className="weapon-card__name">{w.name}</h2>
              <div className="weapon-card__wielder">
                <span className="weapon-card__label">Wielded by:</span> {w.wielder}
              </div>
              <div className="weapon-card__origin">
                <span className="weapon-card__label">Origin:</span> {w.origin}
              </div>
              <div className="weapon-card__power-label">Power</div>
              <p className="weapon-card__power">{w.power}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
