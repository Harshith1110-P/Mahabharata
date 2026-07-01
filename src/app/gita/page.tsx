import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bhagavad Gita — 18 Chapters",
  description: "Explore all 18 chapters of the Bhagavad Gita with key verses, summaries, and eternal wisdom.",
};

const chapters = [
  { num: 1, title: "Arjuna Vishada Yoga", sub: "The Yoga of Arjuna's Grief", verses: 47, summary: "Arjuna sees his kinsmen arrayed for battle and is overcome with grief and moral confusion. He lays down his bow, refusing to fight.", keyVerse: "2.3 — 'Do not yield to impotence, O Arjuna. It does not become you. Shake off your faint-heartedness and arise.'" },
  { num: 2, title: "Sankhya Yoga", sub: "The Yoga of Knowledge", verses: 72, summary: "Krishna begins his teaching — explaining the immortality of the soul, the nature of duty, and the philosophy of action without attachment.", keyVerse: "2.47 — 'You have a right to perform your duties, but never to the fruits thereof. Let not the fruit of action be your motive.'" },
  { num: 3, title: "Karma Yoga", sub: "The Yoga of Action", verses: 43, summary: "Krishna teaches the path of selfless action (nishkama karma) — acting without attachment to results, as an offering to the divine.", keyVerse: "3.16 — 'He who does not follow the wheel of creation, living a sinful life, rejoicing in the senses — that man lives in vain.'" },
  { num: 4, title: "Jnana Karma Sanyasa Yoga", sub: "The Yoga of Knowledge and Action", verses: 42, summary: "Krishna reveals his divine nature and the cycle of his incarnations. He explains that true action is rooted in knowledge of the eternal.", keyVerse: "4.7 — 'Whenever there is decline in righteousness and rise of unrighteousness, O Arjuna, then I incarnate myself.'" },
  { num: 5, title: "Karma Sanyasa Yoga", sub: "The Yoga of Renunciation", verses: 29, summary: "Krishna reconciles the paths of action and renunciation — true renunciation is not abandoning work but abandoning the ego of doership.", keyVerse: "5.10 — 'One who works without attachment and surrenders the results unto the Supreme — he is not tainted, like a lotus unaffected by water.'" },
  { num: 6, title: "Atma Samyama Yoga", sub: "The Yoga of Self-Control", verses: 47, summary: "The yoga of meditation and self-mastery. Krishna describes the ideal yogi — one who is a friend to the self by controlling the mind.", keyVerse: "6.5 — 'Let a man lift himself by his own self; let him not lower himself, for he alone is the friend of himself, and he alone is his own enemy.'" },
  { num: 7, title: "Jnana Vijnana Yoga", sub: "The Yoga of Knowledge and Wisdom", verses: 30, summary: "Krishna explains his divine nature and how everything in existence is sustained by him. He describes the different categories of devotees.", keyVerse: "7.19 — 'At the end of many births, the man of wisdom seeks refuge in me, knowing that Vasudeva (Krishna) is all. Such a great soul is very rare.'" },
  { num: 8, title: "Akshara Brahma Yoga", sub: "The Yoga of the Imperishable Absolute", verses: 28, summary: "Krishna describes the nature of Brahman, the Supreme, and the cycle of creation. He reveals what happens to the soul at death.", keyVerse: "8.5 — 'Whoever, at the time of death, gives up the body while remembering me alone — reaches my state. Of this there is no doubt.'" },
  { num: 9, title: "Raja Vidya Yoga", sub: "The Yoga of Royal Knowledge", verses: 34, summary: "The most confidential knowledge — Krishna reveals his all-pervading nature and the supremacy of devotion (bhakti) over ritual worship.", keyVerse: "9.22 — 'To those who worship me with devotion, meditating on my transcendental form — I carry what they lack and preserve what they have.'" },
  { num: 10, title: "Vibhuti Yoga", sub: "The Yoga of Divine Manifestations", verses: 42, summary: "Krishna enumerates his divine manifestations — he is the best in every category of existence. This chapter culminates in Arjuna's awe.", keyVerse: "10.20 — 'I am the Self, O Gudakesha, dwelling in the heart of all beings. I am the beginning, the middle, and also the end of all beings.'" },
  { num: 11, title: "Vishwarupa Darshana Yoga", sub: "The Yoga of the Vision of the Universal Form", verses: 55, summary: "The climactic chapter — Krishna reveals his cosmic Vishwaroopa to Arjuna, who sees the entire universe within Krishna's divine form.", keyVerse: "11.32 — 'Time I am, the great destroyer of worlds, and I have come here to destroy all people. With the exception of you, all the soldiers on both sides will be slain.'" },
  { num: 12, title: "Bhakti Yoga", sub: "The Yoga of Devotion", verses: 20, summary: "Krishna declares that devotion (bhakti) is the highest and most accessible path to the divine — transcending all rituals and intellectual knowledge.", keyVerse: "12.8 — 'Fix your mind on me alone, let your intellect dwell in me. Without doubt, you shall live in me alone hereafter.'" },
  { num: 13, title: "Kshetra Kshetrajna Vibhaga Yoga", sub: "The Yoga of Field and Knower", verses: 34, summary: "Krishna distinguishes between the body (the field) and the soul (the knower of the field). Knowledge of this distinction is true wisdom.", keyVerse: "13.2 — 'Know me as the knower of the field in all fields, O Arjuna. I hold that the knowledge of the field and its knower is true knowledge.'" },
  { num: 14, title: "Gunatraya Vibhaga Yoga", sub: "The Yoga of the Three Modes of Nature", verses: 27, summary: "Krishna explains the three gunas (qualities) of material nature — Sattva, Rajas, and Tamas — and how they bind the soul.", keyVerse: "14.20 — 'When the embodied soul transcends these three modes of nature, he is freed from birth, death, old age, and suffering — and attains immortality.'" },
  { num: 15, title: "Purushottama Yoga", sub: "The Yoga of the Supreme Person", verses: 20, summary: "The metaphor of the Ashvattha (cosmic tree) with roots above and branches below. Krishna reveals himself as Purushottama — the Supreme Person.", keyVerse: "15.15 — 'I am seated in everyone's heart, and from me comes remembrance, knowledge, and forgetfulness.'" },
  { num: 16, title: "Daivasura Sampad Vibhaga Yoga", sub: "The Yoga of Divine and Demonic Qualities", verses: 24, summary: "Krishna contrasts divine virtues (fearlessness, purity, compassion) with demonic tendencies (pride, arrogance, anger) and their respective outcomes.", keyVerse: "16.21 — 'There are three gates to hell — lust, anger, and greed. Every sane man should give these up, for they lead to the degradation of the soul.'" },
  { num: 17, title: "Shraddhatraya Vibhaga Yoga", sub: "The Yoga of the Threefold Faith", verses: 28, summary: "Krishna classifies faith, food, sacrifice, and austerity according to the three gunas — sattva, rajas, and tamas.", keyVerse: "17.3 — 'The faith of each individual corresponds to his nature. The person is what his faith is.'" },
  { num: 18, title: "Moksha Sanyasa Yoga", sub: "The Yoga of Liberation and Renunciation", verses: 78, summary: "The final and most comprehensive chapter — Krishna summarizes all paths to liberation and delivers the most confidential instruction: surrender to the Divine.", keyVerse: "18.66 — 'Abandon all varieties of dharma and simply surrender unto me alone. I shall liberate you from all sins. Do not fear.'" },
];

export default function GitaPage() {
  return (
    <div className="page-wrapper">
      <div className="page-header bg-pattern">
        <div className="container">
          <div className="page-header-eyebrow">The Divine Song</div>
          <h1>Bhagavad Gita</h1>
          <p>700 verses. 18 chapters. The conversation between Krishna and Arjuna on the battlefield of Kurukshetra — the greatest philosophical text humanity has ever known.</p>
        </div>
      </div>

      <div className="container section">
        <div className="gita-grid">
          {chapters.map((ch) => (
            <div key={ch.num} className="gita-chapter-card glass-card">
              <div className="gita-chapter-card__num">
                <span>{ch.num}</span>
              </div>
              <div className="gita-chapter-card__content">
                <h2 className="gita-chapter-card__title">{ch.title}</h2>
                <p className="gita-chapter-card__sub">{ch.sub}</p>
                <div className="gita-chapter-card__verses">
                  <span className="badge badge-gold">{ch.verses} Verses</span>
                </div>
                <p className="gita-chapter-card__summary">{ch.summary}</p>
                <div className="gita-chapter-card__verse blockquote">
                  {ch.keyVerse}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
