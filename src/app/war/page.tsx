import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kurukshetra War — 18 Days",
  description: "The complete day-by-day account of the Kurukshetra War — the 18-day battle that ended the Dvapara Yuga.",
};

const days = [
  { day: 1, pandavaCmd: "Dhrishtadyumna", kauravaCmd: "Bhishma", keyEvents: ["Bhagavad Gita delivered to Arjuna", "Yudhishthira crosses to bless Bhishma and Drona", "Bhishma kills thousands with ease"], deaths: ["Uttara (Virata's son)"], winner: "kaurava" },
  { day: 2, pandavaCmd: "Dhrishtadyumna", kauravaCmd: "Bhishma", keyEvents: ["Arjuna kills thousands of Kaurava soldiers", "Bhishma counters Arjuna throughout the day"], deaths: [], winner: "kaurava" },
  { day: 3, pandavaCmd: "Dhrishtadyumna", kauravaCmd: "Bhishma", keyEvents: ["Bhima kills Kauravas at great scale", "Arjuna breaks the Kaurava formation"], deaths: [], winner: "pandava" },
  { day: 4, pandavaCmd: "Dhrishtadyumna", kauravaCmd: "Bhishma", keyEvents: ["Bhima kills 8 of Dhritarashtra's sons", "Arjuna wounds Bhishma, who compliments him"], deaths: ["8 Kaurava princes"], winner: "pandava" },
  { day: 5, pandavaCmd: "Dhrishtadyumna", kauravaCmd: "Bhishma", keyEvents: ["Satyaki fights brilliantly for Pandavas", "Krishna almost picks up weapon to kill Bhishma — is restrained by Arjuna"], deaths: [], winner: "kaurava" },
  { day: 6, pandavaCmd: "Dhrishtadyumna", kauravaCmd: "Bhishma", keyEvents: ["Drona's formation countered", "Bhima fights Duryodhana — both survive"], deaths: [], winner: "draw" },
  { day: 7, pandavaCmd: "Dhrishtadyumna", kauravaCmd: "Bhishma", keyEvents: ["Arjuna kills many Kaurava kings", "Iravan (Arjuna's son by Ulupi) fights heroically"], deaths: ["Iravan (son of Arjuna)"], winner: "draw" },
  { day: 8, pandavaCmd: "Dhrishtadyumna", kauravaCmd: "Bhishma", keyEvents: ["Bhima's son Ghatotkacha fights for Pandavas", "8 more Kaurava sons killed by Bhima"], deaths: ["8 more Kaurava princes"], winner: "kaurava" },
  { day: 9, pandavaCmd: "Dhrishtadyumna", kauravaCmd: "Bhishma", keyEvents: ["Bhishma devastates the Pandava army", "The Pandavas despair — Krishna reveals the secret to defeating Bhishma"], deaths: [], winner: "kaurava" },
  { day: 10, pandavaCmd: "Dhrishtadyumna", kauravaCmd: "Bhishma", keyEvents: ["Arjuna places Shikhandi in front — Bhishma refuses to fight", "Bhishma is struck by hundreds of arrows and falls from his chariot", "Bhishma lies on a bed of arrows, waiting for Uttarayana to die"], deaths: ["Bhishma (falls but chooses when to die)"], winner: "pandava" },
  { day: 11, pandavaCmd: "Dhrishtadyumna", kauravaCmd: "Drona", keyEvents: ["Drona takes command for Kauravas", "Tries to capture Yudhishthira alive — fails", "Satyaki fights brilliantly"], deaths: [], winner: "draw" },
  { day: 12, pandavaCmd: "Dhrishtadyumna", kauravaCmd: "Drona", keyEvents: ["Drona forms the Garuda Vyuha", "Multiple attacks on Yudhishthira repelled", "Arjuna is diverted away from Yudhishthira"], deaths: [], winner: "kaurava" },
  { day: 13, pandavaCmd: "Dhrishtadyumna", kauravaCmd: "Drona", keyEvents: ["Drona forms the Chakravyuha", "Only Abhimanyu knows how to enter (not exit)", "Abhimanyu fights brilliantly alone against seven maharathis and is killed"], deaths: ["Abhimanyu (Arjuna's 16-year-old son)"], winner: "kaurava" },
  { day: 14, pandavaCmd: "Arjuna", kauravaCmd: "Drona", keyEvents: ["Arjuna vows to kill Jayadratha before sunset or die", "Massive fighting continues through the night (first night battle)", "Krishna creates a false eclipse; Jayadratha appears — Arjuna beheads him", "Karna kills Ghatotkacha using his Vasavi Shakti (his trump card against Arjuna is now spent)"], deaths: ["Ghatotkacha (Bhima's son)", "Jayadratha"], winner: "pandava" },
  { day: 15, pandavaCmd: "Dhrishtadyumna", kauravaCmd: "Drona", keyEvents: ["Yudhishthira says 'Ashwatthama is dead' (about an elephant)", "Drona, heartbroken, lays down his weapons and meditates", "Dhrishtadyumna beheads the meditating Drona"], deaths: ["Drona (by Dhrishtadyumna)"], winner: "pandava" },
  { day: 16, pandavaCmd: "Dhrishtadyumna", kauravaCmd: "Karna", keyEvents: ["Karna takes command for Kauravas", "Karna defeats Bhima", "Karna defeats Nakula and Sahadeva but spares them (keeping promise to Kunti)"], deaths: [], winner: "kaurava" },
  { day: 17, pandavaCmd: "Dhrishtadyumna", kauravaCmd: "Karna", keyEvents: ["The great duel of Karna and Arjuna", "Karna's chariot wheel sinks in the earth (Parashurama's curse)", "Karna forgets the Brahmastra mantra (second curse)", "Arjuna slays Karna with the Anjalikastra"], deaths: ["Karna"], winner: "pandava" },
  { day: 18, pandavaCmd: "Sahadeva", kauravaCmd: "Shalya", keyEvents: ["Shalya is killed by Yudhishthira", "Shakuni is killed by Sahadeva", "Duryodhana escapes and hides in a lake", "Bhima defeats Duryodhana in mace combat — strikes below the navel", "Ashwatthama releases Narayanastra on Pandavas — they prostrate and survive", "The 18-day war ends"], deaths: ["Shalya", "Shakuni", "Duryodhana (mortal wound)"], winner: "pandava" },
];

const winnerConfig = {
  pandava: { label: "Pandava Victory", cls: "badge-pandava" },
  kaurava: { label: "Kaurava Victory", cls: "badge-kaurava" },
  draw: { label: "Draw", cls: "badge-neutral" },
};

export default function WarPage() {
  return (
    <div className="page-wrapper">
      <div className="page-header bg-pattern">
        <div className="container">
          <div className="page-header-eyebrow">The Great Battle</div>
          <h1>Kurukshetra War</h1>
          <p>18 days that ended an age. The battle that turned brothers into enemies, heroes into casualties, and a battlefield into a classroom for the divine.</p>
        </div>
      </div>

      {/* Commander Summary */}
      <div className="container war-commanders">
        <div className="war-side glass-card war-side--pandava">
          <h2 className="war-side__title">Pandava Side</h2>
          <div className="war-side__list">
            {["Dhrishtadyumna (Overall)", "Arjuna", "Bhima", "Satyaki", "Virata", "Drupada"].map(n => (
              <span key={n} className="war-side__name">{n}</span>
            ))}
          </div>
        </div>
        <div className="war-vs">VS</div>
        <div className="war-side glass-card war-side--kaurava">
          <h2 className="war-side__title">Kaurava Side</h2>
          <div className="war-side__list">
            {["Bhishma (Days 1–10)", "Drona (Days 11–15)", "Karna (Days 16–17)", "Shalya (Day 18)", "Ashwatthama", "Shakuni"].map(n => (
              <span key={n} className="war-side__name">{n}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Day-by-day */}
      <div className="container section">
        <div className="war-days">
          {days.map((d) => {
            const wCfg = winnerConfig[d.winner as keyof typeof winnerConfig];
            return (
              <div key={d.day} className={`war-day-card glass-card war-day-card--${d.winner}`}>
                <div className="war-day-card__header">
                  <div className="war-day-card__day-badge">Day {d.day}</div>
                  <span className={`badge ${wCfg.cls}`}>{wCfg.label}</span>
                </div>
                <div className="war-day-card__commanders">
                  <span className="war-day-card__cmd war-day-card__cmd--pandava">⚡ {d.pandavaCmd}</span>
                  <span className="war-day-card__cmd-sep">vs</span>
                  <span className="war-day-card__cmd war-day-card__cmd--kaurava">🔥 {d.kauravaCmd}</span>
                </div>
                <ul className="war-day-card__events">
                  {d.keyEvents.map((e, i) => (
                    <li key={i} className="war-day-card__event">
                      <span className="war-day-card__event-dot" aria-hidden="true">•</span>
                      {e}
                    </li>
                  ))}
                </ul>
                {d.deaths.length > 0 && (
                  <div className="war-day-card__deaths">
                    <span className="war-day-card__deaths-label">⚰ Falls:</span>
                    {d.deaths.map((death) => (
                      <span key={death} className="war-day-card__death">{death}</span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
