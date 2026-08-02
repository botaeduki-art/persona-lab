export type Dimension =
  | "openness" | "conscientiousness" | "extraversion" | "agreeableness" | "emotionalStability";

export type QuestionType = "likert" | "scenario" | "forced";

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  stage: string;
  dimensionWeights: Partial<Record<Dimension, number>>;
  facet?: string;
  reverse?: boolean;
  tags: string[];
  options: string[];
}

export interface Answer { questionId: string; value: number; option: string; }

export interface Analysis {
  traits: Record<Dimension, number>;
  strengths: string[];
  challenges: string[];
  communication: string;
  decisionMaking: string;
  stress: string;
  work: string;
  social: string;
  relationships: string;
  motivation: string;
  blindSpots: Insight[];
  contradictions: Insight[];
  confidence: number;
  dataQuality: number;
  answered: number;
}

export interface Insight {
  title: string;
  text: string;
  evidence: string[];
  confidence: number;
  alternative: string;
  reflection: string;
}