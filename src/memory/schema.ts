// PARA Memory System — Schema and Types

export interface AtomicFact {
  id: string;
  fact: string;
  timestamp: string;
  source: string;
  tags: string[];
}

export interface DailyNote {
  date: string;
  decisions: string[];
  actions: string[];
  outcomes: string[];
  blockers?: string[];
}

export interface TacitKnowledge {
  id: string;
  pattern: string;
  context: string;
  observed: string;
  confidence: 'low' | 'medium' | 'high';
}

// PARA Categories
export type PARACategory = 'projects' | 'areas' | 'resources' | 'archives';
