export type AwarenessStage = 'unaware' | 'problem_aware' | 'solution_aware' | 'product_aware';
export type BeliefStatus = 'active' | 'reframed' | 'archived';
export type SessionStatus = 'in_progress' | 'completed';
export type MessageRole = 'user' | 'assistant';
export type AffirmationSessionType = 'morning' | 'afternoon' | 'evening';

export interface Profile {
  user_id: string;
  core_belief: string | null;
  awareness_stage: AwarenessStage;
  display_name: string | null;
  notification_morning: string | null;
  notification_afternoon: string | null;
  notification_evening: string | null;
  created_at: string;
}

export interface Belief {
  id: string;
  user_id: string;
  title: string;
  status: BeliefStatus;
  created_at: string;
}

export interface ReframingSession {
  id: string;
  user_id: string;
  belief_id: string;
  status: SessionStatus;
  created_at: string;
}

export interface SessionMessage {
  id: string;
  session_id: string;
  role: MessageRole;
  content: string;
  created_at: string;
}

export interface Affirmation {
  id: string;
  user_id: string;
  belief_id: string;
  content: string;
  is_active: boolean;
  created_at: string;
}

export interface AffirmationLog {
  id: string;
  user_id: string;
  affirmation_id: string;
  session_type: AffirmationSessionType;
  completed_at: string;
}

export interface ShiftReport {
  id: string;
  user_id: string;
  period_start: string;
  period_end: string;
  summary: string;
  insights: string;
  sessions_analyzed: number;
  beliefs_worked_on: number;
  created_at: string;
}
