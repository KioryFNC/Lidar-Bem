export interface UserData {
  plan: {
    type: 'free' | 'pro';
    expiresAt?: Date;
  };
  medications: Medication[];
  chatHistory: ChatMessage[];
  completedGames: string[];
  quizCompleted: boolean;
  recommendedPlan: 'free' | 'pro';
  quizAnswers?: QuizAnswer[];
  medicationDetails?: {
    name: string;
    time: string;
    dosage: string;
  };
  isLoggedIn?: boolean;
  userEmail?: string;
  userName?: string;
  userPhone?: string;
  emailConfirmed?: boolean;
  profilePhoto?: string;
  communityPosts: CommunityPost[];
  customDisorders: CustomDisorder[];
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  time: string;
  notes: string;
  completed: boolean;
  notificationEnabled?: boolean;
}

export interface ChatMessage {
  id: string;
  message: string;
  response: string;
  timestamp: Date;
}

export interface MentalDisorder {
  id: string;
  name: string;
  description: string;
  symptoms: string[];
  tips: string[];
  resources: string[];
  icon?: string; // Para os SVGs dos transtornos
}

export interface Game {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
}

export interface QuizAnswer {
  questionId: number;
  answer: number;
}

export interface CommunityPost {
  id: string;
  content: string;
  author: string;
  authorPhoto?: string;
  timestamp: Date;
  likes: number;
  comments: CommunityComment[];
}

export interface CommunityComment {
  id: string;
  content: string;
  author: string;
  timestamp: Date;
}

export interface CustomDisorder {
  id: string;
  name: string;
  description: string;
  isForSelf: boolean;
  relationName?: string;
  symptoms: string[];
  personalTips: string[];
  supportGuidance?: string[];
  disorderInfo?: string;
  resources?: string[];
  createdAt: Date;
  aiGenerated?: boolean;
}
