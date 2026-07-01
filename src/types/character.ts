export type Alliance = 'pandava' | 'kaurava' | 'neutral' | 'divine';
export type CharacterRole = 'warrior' | 'sage' | 'king' | 'deity' | 'minister' | 'queen' | 'prince' | 'princess';
export type Era = 'pre-war' | 'war' | 'post-war' | 'all';

export interface CharacterRelation {
  name: string;
  slug: string;
  relation: string;
}

export interface MajorEvent {
  title: string;
  description: string;
  era: Era;
}

export interface Character {
  id: string;
  slug: string;
  name: string;
  otherNames: string[];
  title?: string;
  description: string;
  longBio: string;
  alliance: Alliance;
  role: CharacterRole;
  kingdom: string;
  clan?: string;
  parents: { father?: string; mother?: string; divine?: string };
  spouse?: string[];
  children?: string[];
  teacher?: string;
  weapons: string[];
  divinePowers?: string[];
  allies: string[];
  rivals: string[];
  personality: string[];
  strengths: string[];
  weaknesses: string[];
  majorEvents: MajorEvent[];
  legacy: string;
  interestingFacts: string[];
  quotes?: string[];
  colorAccent: string;
  symbol?: string;
}
