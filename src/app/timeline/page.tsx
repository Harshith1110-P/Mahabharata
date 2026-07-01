import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Timeline of the Mahabharata",
  description: "The complete chronological timeline of the Mahabharata from the birth of the key figures to the end of the Dvapara Yuga.",
};

const events = [
  { era: "pre-war", year: "~3200 BCE", title: "Birth of Bhishma", desc: "Devavrata (Bhishma) is born to King Shantanu and the goddess Ganga. Six older brothers were drowned at birth to spare them mortal life.", chars: ["Bhishma"] },
  { era: "pre-war", year: "~3180 BCE", title: "Bhishma's Terrible Vow", desc: "Devavrata takes the Bhishma Pratigya — renouncing the throne and pledging lifelong celibacy so his father Shantanu can marry Satyavati. This earns him the name Bhishma.", chars: ["Bhishma", "Shantanu"] },
  { era: "pre-war", year: "~3140 BCE", title: "Birth of Dhritarashtra, Pandu & Vidura", desc: "The three princes of Hastinapura are born through niyoga: Dhritarashtra (blind), Pandu (pale), and Vidura (to a maid). They shape the entire Kuru conflict.", chars: ["Dhritarashtra", "Pandu", "Vidura"] },
  { era: "pre-war", year: "~3102 BCE", title: "Birth of Krishna", desc: "The eighth avatar of Vishnu is born in a prison cell to Vasudeva and Devaki in Mathura. He is immediately smuggled to Gokul by his father.", chars: ["Krishna"] },
  { era: "pre-war", year: "~3095 BCE", title: "Slaying of Kamsa", desc: "Krishna, now a young man, returns to Mathura and slays the tyrant Kamsa, fulfilling the divine prophecy of his birth.", chars: ["Krishna"] },
  { era: "pre-war", year: "~3090 BCE", title: "Birth of the Five Pandavas", desc: "Yudhishthira (from Yama), Bhima (from Vayu), Arjuna (from Indra), and twins Nakula & Sahadeva (from the Ashwins) are born to Kunti and Madri.", chars: ["Yudhishthira", "Bhima", "Arjuna"] },
  { era: "pre-war", year: "~3089 BCE", title: "Birth of Karna", desc: "Kunti, as a maiden, invokes the sun god Surya and bears Karna — who is born with divine armour and earrings. Abandoned in a basket on the river.", chars: ["Karna"] },
  { era: "pre-war", year: "~3088 BCE", title: "Birth of Duryodhana", desc: "The eldest Kaurava is born to Dhritarashtra and Gandhari amid terrible omens. Wise men counsel the king to abandon the child; he cannot.", chars: ["Duryodhana"] },
  { era: "pre-war", year: "~3075 BCE", title: "Education Under Dronacharya", desc: "Drona is appointed teacher to the Kuru princes. He begins their education in warfare, showing particular favour to Arjuna.", chars: ["Drona", "Arjuna", "Karna"] },
  { era: "pre-war", year: "~3070 BCE", title: "Ekalavya's Thumb", desc: "The tribal prince Ekalavya self-teaches archery by a clay statue of Drona, surpassing even Arjuna. Drona demands his right thumb as guru-dakshina.", chars: ["Drona", "Arjuna"] },
  { era: "pre-war", year: "~3068 BCE", title: "Royal Tournament & Karna's Humiliation", desc: "At the graduation tournament, Karna bests Arjuna's feats — but is denied competition for being a charioteer's son. Duryodhana makes him King of Anga.", chars: ["Arjuna", "Karna", "Duryodhana", "Drona"] },
  { era: "pre-war", year: "~3060 BCE", title: "Swayamvara of Draupadi", desc: "Arjuna in disguise wins Draupadi's swayamvara by shooting the rotating fish target. Through Kunti's inadvertent command, Draupadi becomes wife to all five Pandavas.", chars: ["Arjuna", "Draupadi"] },
  { era: "pre-war", year: "~3058 BCE", title: "Founding of Indraprastha", desc: "The Pandavas are given the barren Khandava forest. With Krishna's help and the skills of Maya Danava, they build the magnificent city of Indraprastha.", chars: ["Yudhishthira", "Krishna"] },
  { era: "pre-war", year: "~3055 BCE", title: "Rajasuya Yagna & Shisupala's Death", desc: "Yudhishthira performs the Rajasuya sacrifice, declaring himself Emperor. Krishna slays the hundred-sin-accumulated Shisupala at the ceremony.", chars: ["Yudhishthira", "Krishna"] },
  { era: "pre-war", year: "~3052 BCE", title: "The Dice Game", desc: "Shakuni orchestrates the fraudulent dice game. Yudhishthira loses everything — kingdom, brothers, himself, and finally Draupadi. The Vastraharan follows.", chars: ["Yudhishthira", "Draupadi", "Shakuni", "Duryodhana"] },
  { era: "pre-war", year: "~3052 BCE", title: "Draupadi's Vastraharan & The Vow", desc: "Dushasana drags Draupadi into the court and attempts to disrobe her. Krishna's miracle saves her honour. Draupadi vows to leave her hair unbound until washed in Dushasana's blood.", chars: ["Draupadi", "Dushasana", "Krishna", "Bhima"] },
  { era: "pre-war", year: "~3052–3039 BCE", title: "12 Years of Forest Exile (Vanavasa)", desc: "The Pandavas spend 12 years in exile in the forest, gaining divine weapons, meeting sages, and strengthening themselves for the coming war.", chars: ["Arjuna", "Yudhishthira", "Bhima"] },
  { era: "pre-war", year: "~3039–3038 BCE", title: "Incognito Year (Ajnatavasa) in Virata", desc: "The Pandavas spend their 13th year in disguise at King Virata's court. Bhima kills Kichaka; Arjuna fights the Kauravas to rescue Virata's cattle.", chars: ["Bhima", "Arjuna", "Draupadi"] },
  { era: "pre-war", year: "~3038 BCE", title: "Krishna's Peace Mission", desc: "Krishna travels to Hastinapura as peace ambassador, offering the Pandavas five villages. Duryodhana refuses: 'I will not give enough land to pierce a needle.'", chars: ["Krishna", "Duryodhana"] },
  { era: "war", year: "~3067 BCE (traditional)", title: "Day 1 — Bhishma Takes Command", desc: "The Kurukshetra war begins. Bhishma is Commander of the Kauravas. The Bhagavad Gita is delivered to Arjuna before the first arrow is fired.", chars: ["Bhishma", "Arjuna", "Krishna"] },
  { era: "war", year: "Day 10", title: "Fall of Bhishma", desc: "Arjuna uses Shikhandi as a shield — Bhishma lays down his arms, refusing to fight the former woman. He falls on a bed of arrows, choosing to await the auspicious moment to die.", chars: ["Bhishma", "Arjuna", "Shikhandi"] },
  { era: "war", year: "Day 13", title: "Death of Abhimanyu", desc: "The 16-year-old Abhimanyu enters the Chakravyuha alone and fights brilliantly, but is killed by seven maharathis simultaneously in a violation of dharma.", chars: ["Abhimanyu"] },
  { era: "war", year: "Day 14", title: "Death of Jayadratha", desc: "Arjuna vows to kill Jayadratha before sunset or burn himself alive. Krishna creates a false eclipse, Jayadratha reveals himself — Arjuna beheads him at the last moment.", chars: ["Arjuna", "Krishna"] },
  { era: "war", year: "Day 15", title: "Death of Drona", desc: "Yudhishthira says 'Ashwatthama is dead' (meaning an elephant). Drona, broken, lays down his weapons and is beheaded by Dhrishtadyumna while meditating.", chars: ["Yudhishthira", "Drona", "Dhrishtadyumna"] },
  { era: "war", year: "Day 16–17", title: "Fall of Karna", desc: "Karna faces Arjuna as Kaurava commander. His chariot wheel sinks, he is cursed to forget his mantra — and is slain by Arjuna with the Anjalikastra.", chars: ["Karna", "Arjuna", "Krishna"] },
  { era: "war", year: "Day 18", title: "Death of Duryodhana", desc: "Bhima defeats Duryodhana in final mace combat, striking him below the navel in violation of rules — fulfilling his vow. The war ends.", chars: ["Bhima", "Duryodhana"] },
  { era: "post-war", year: "After Day 18", title: "Night Massacre by Ashwatthama", desc: "Ashwatthama enters the Pandava camp at night and kills the five sons of the Pandavas (Upapandavas) and Dhrishtadyumna — a horrific act of revenge.", chars: ["Ashwatthama"] },
  { era: "post-war", year: "36 years later", title: "End of the Yadava Clan", desc: "The Yadava clan destroys itself in a drunken brawl — fulfilling Gandhari's curse on Krishna for allowing the war.", chars: ["Krishna"] },
  { era: "post-war", year: "36 years later", title: "Krishna's Departure", desc: "Krishna, struck by a hunter's arrow in his foot, attains moksha. The Dvapara Yuga ends. The Kali Yuga begins.", chars: ["Krishna"] },
  { era: "post-war", year: "36 years later", title: "Mahaprasthan — The Great Journey", desc: "The Pandavas and Draupadi renounce their kingdom and begin the great final journey toward the Himalayas. One by one they fall — only Yudhishthira reaches heaven in bodily form.", chars: ["Yudhishthira", "Draupadi", "Bhima", "Arjuna"] },
];

const eraConfig = {
  "pre-war": { label: "Pre-War", color: "#2980b9", badgeClass: "badge-pandava" },
  war: { label: "Kurukshetra War", color: "#c0392b", badgeClass: "badge-kaurava" },
  "post-war": { label: "Post-War", color: "#7c3aed", badgeClass: "badge-divine" },
};

export default function TimelinePage() {
  return (
    <div className="page-wrapper">
      <div className="page-header bg-pattern">
        <div className="container">
          <div className="page-header-eyebrow">The Arc of Dharma</div>
          <h1>Epic Timeline</h1>
          <p>From the birth of Bhishma to the departure of Krishna — the complete chronological arc of the world's greatest epic.</p>
        </div>
      </div>

      {/* Era legend */}
      <div className="container timeline-legend">
        {Object.entries(eraConfig).map(([key, val]) => (
          <span key={key} className={`badge ${val.badgeClass}`}>{val.label}</span>
        ))}
      </div>

      <div className="container section">
        <div className="timeline-list">
          {events.map((ev, i) => {
            const cfg = eraConfig[ev.era as keyof typeof eraConfig];
            return (
              <div key={i} className="timeline-item" style={{ "--accent": cfg.color } as React.CSSProperties}>
                <div className="timeline-item__connector">
                  <div className="timeline-item__dot" />
                  {i < events.length - 1 && <div className="timeline-item__line" />}
                </div>
                <div className="timeline-item__card glass-card">
                  <div className="timeline-item__header">
                    <div>
                      <span className={`badge ${cfg.badgeClass} timeline-item__era`}>{cfg.label}</span>
                      {ev.year && <span className="timeline-item__year">{ev.year}</span>}
                    </div>
                  </div>
                  <h2 className="timeline-item__title">{ev.title}</h2>
                  <p className="timeline-item__desc">{ev.desc}</p>
                  {ev.chars.length > 0 && (
                    <div className="timeline-item__chars">
                      {ev.chars.map((c) => (
                        <span key={c} className="timeline-item__char">{c}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
