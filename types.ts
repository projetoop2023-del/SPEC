
export enum UserRole {
  VENDEDOR = 'VENDEDOR',
  SUPERVISOR = 'SUPERVISOR'
}

export enum EvaluationStatus {
  NEW = 'NOVO',
  EDIT = 'EM_EDICAO',
  FINALIZED = 'FINALIZADO'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Question {
  id: string;
  categoryId: string;
  text: string;
  maxPoints: number;
}

export interface Category {
  id: string;
  title: string;
  description?: string;
  maxPoints: number;
}

export interface Answer {
  questionId: string;
  score: number;
}

export interface Evaluation {
  id: string;
  vendedorId: string;
  supervisorId: string;
  date: string; // ISO String
  status: EvaluationStatus;
  answers: Answer[];
  totalScore: number;
  notes?: string;
}

export interface RankingEntry {
  vendedorId: string;
  name: string;
  totalScore: number;
  evaluationCount: number;
  averageScore: number;
  category: 'Ouro' | 'Prata' | 'Bronze' | 'Latão';
}
