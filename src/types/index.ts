export interface TimelineEvent {
  id: string;
  year?: string;
  title: string;
  description: string;
  era: 'early' | 'pre-war' | 'war' | 'post-war';
  category: 'birth' | 'marriage' | 'battle' | 'exile' | 'political' | 'divine' | 'death' | 'other';
  characters: string[];
  significance: 'low' | 'medium' | 'high' | 'critical';
}

export interface KurukshetraDay {
  day: number;
  commander: { pandava: string; kaurava: string };
  keyEvents: string[];
  deaths: string[];
  winner: 'pandava' | 'kaurava' | 'draw';
  description: string;
}

export interface Weapon {
  id: string;
  name: string;
  otherNames?: string[];
  type: 'sword' | 'bow' | 'mace' | 'spear' | 'chakra' | 'axe' | 'astra' | 'shield' | 'other';
  wielder: string[];
  origin?: string;
  powers: string[];
  description: string;
  famous_in?: string;
}

export interface Astra {
  id: string;
  name: string;
  deity: string;
  power: string;
  user: string[];
  counterAstra?: string;
  description: string;
  usedIn?: string;
  destructionLevel: 'minor' | 'moderate' | 'massive' | 'apocalyptic';
}

export interface Kingdom {
  id: string;
  name: string;
  capital: string;
  ruler: string;
  location: string;
  alliance: 'pandava' | 'kaurava' | 'neutral';
  description: string;
  notableEvents: string[];
  notableCharacters: string[];
  modernLocation?: string;
}

export interface Dynasty {
  id: string;
  name: string;
  founder: string;
  description: string;
  members: { name: string; slug: string; generation: number; role?: string }[];
  significance: string;
}

export interface Quote {
  id: string;
  text: string;
  speaker: string;
  speakerSlug: string;
  context: string;
  chapter?: string;
  source: 'mahabharata' | 'bhagavad-gita' | 'other';
}

export interface GitaChapter {
  id: number;
  title: string;
  sanskrit: string;
  verses: number;
  summary: string;
  keyVerse: { verse: string; translation: string; meaning: string };
  themes: string[];
}
