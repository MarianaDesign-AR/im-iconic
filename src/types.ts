export type View =
  | 'inicio'
  | 'esencia'
  | 'organizate'
  | 'rincon'
  | 'asistente'
  | 'perfil'
  | 'config';

export interface UserProfile {
  nickname: string;
  createdAt: string;
  avatarSeed: string;
}

export interface EssenceAnswer {
  questionId: string;
  optionId: string;
  styleTags: string[];
}

export interface EssenceResult {
  completedAt: string;
  scores: Record<string, number>;
  primary: string;
  secondary: string[];
}

export type TaskCategory =
  | 'moda'
  | 'belleza'
  | 'hogar'
  | 'salud'
  | 'trabajo'
  | 'social'
  | 'otros';

export interface Task {
  id: string;
  title: string;
  notes?: string;
  category: TaskCategory;
  dueDate?: string;
  done: boolean;
  createdAt: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time?: string;
  color: string;
  notes?: string;
}

export interface Habit {
  id: string;
  name: string;
  icon: string;
  color: string;
  history: string[];
  createdAt: string;
}

export interface Goal {
  id: string;
  title: string;
  target: number;
  current: number;
  unit: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  author: string;
  avatarSeed: string;
  text: string;
  time: string;
  reported?: boolean;
  hidden?: boolean;
}

export interface ChatThread {
  id: string;
  title: string;
  messages: ChatMessage[];
}

export interface AppData {
  profile: UserProfile | null;
  essenceAnswers: EssenceAnswer[];
  essenceResult: EssenceResult | null;
  tasks: Task[];
  events: CalendarEvent[];
  habits: Habit[];
  goals: Goal[];
  threads: ChatThread[];
  moderatedWords: string[];
}
